export const config = { runtime: "edge" };

type TargetLanguage = "en" | "fr" | "es";
type TranslationRequest = {
  title?: string;
  description?: string;
  language?: TargetLanguage;
};

const recentRequests = new Map<string, { count: number; resetAt: number }>();

function json(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

function rateLimited(key: string): boolean {
  const now = Date.now();
  const entry = recentRequests.get(key);
  if (!entry || entry.resetAt <= now) {
    recentRequests.set(key, { count: 1, resetAt: now + 60_000 });
    return false;
  }
  entry.count += 1;
  return entry.count > 10;
}

function extractJson(raw: string): { title?: string; description?: string } | null {
  const cleaned = raw.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  try {
    const parsed = JSON.parse(cleaned) as Record<string, unknown>;
    if (typeof parsed.title !== "string" || typeof parsed.description !== "string") return null;
    return { title: parsed.title.trim(), description: parsed.description.trim() };
  } catch {
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (!match) return null;
    try {
      const parsed = JSON.parse(match[0]) as Record<string, unknown>;
      if (typeof parsed.title !== "string" || typeof parsed.description !== "string") return null;
      return { title: parsed.title.trim(), description: parsed.description.trim() };
    } catch {
      return null;
    }
  }
}

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== "POST") return json({ error: "Método não permitido." }, 405);
  const env = (globalThis as typeof globalThis & {
    process?: { env?: Record<string, string | undefined> };
  }).process?.env ?? {};
  const accountId = env.CLOUDFLARE_ACCOUNT_ID;
  const apiToken = env.CLOUDFLARE_API_TOKEN;

  const ip = request.headers.get("x-real-ip")?.trim() || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return json({ error: "Limite temporário de traduções atingido. Tente novamente dentro de um minuto." }, 429);

  let body: TranslationRequest;
  try {
    body = await request.json() as TranslationRequest;
  } catch {
    return json({ error: "Pedido de tradução inválido." }, 400);
  }

  const language = body.language;
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const description = typeof body.description === "string" ? body.description.trim() : "";
  if (!["en", "fr", "es"].includes(language || "")) return json({ error: "Idioma de destino não suportado." }, 400);
  if (!title || title.length > 180 || description.length > 4000 || (!description && !title)) {
    return json({ error: "O título ou a descrição do anúncio não respeitam os limites permitidos." }, 400);
  }
  if (!accountId || !apiToken) return json({ error: "O serviço de tradução está a ser configurado." }, 503);
  if (title.length + description.length > 4200) return json({ error: "O anúncio é demasiado longo para tradução automática." }, 413);

  const languageName = language === "en" ? "English" : language === "fr" ? "French" : "Spanish";
  const system = `You are a professional marketplace listing translator. Translate the supplied listing title and description into ${languageName}. Return ONLY a valid JSON object with string properties "title" and "description". Preserve the exact meaning and all factual details. Do not add, remove, infer, or improve factual claims. Preserve all numbers, prices, measurements, phone numbers, URLs, email addresses, model names, brand names, addresses, dates, and contact details exactly. Keep proper names unchanged. Correct ordinary spelling and grammar naturally in the target language without changing meaning. If a phrase is unclear, translate conservatively rather than guessing. Keep line breaks and bullet structure where practical. Do not translate or alter any contact information.`;

  try {
    const upstream = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/@cf/meta/llama-3.1-8b-instruct`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${apiToken}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            { role: "system", content: system },
            { role: "user", content: JSON.stringify({ title, description }) },
          ],
          max_tokens: 1800,
          temperature: 0.1,
        }),
        signal: AbortSignal.timeout(25_000),
      }
    );
    const result = await upstream.json() as {
      success?: boolean;
      result?: { response?: string };
      errors?: unknown;
    };
    if (!upstream.ok || !result.success || typeof result.result?.response !== "string") {
      console.error("Listing translation provider failed", upstream.status, result.errors);
      return json({ error: "A tradução automática está temporariamente indisponível." }, 502);
    }
    const translated = extractJson(result.result.response);
    if (!translated || !translated.title || (description && !translated.description)) {
      console.error("Listing translation returned an invalid structure");
      return json({ error: "Não foi possível validar a tradução deste anúncio." }, 502);
    }
    return json({ title: translated.title, description: translated.description, language });
  } catch (error) {
    console.error("Listing translation upstream error", error);
    return json({ error: "O serviço de tradução está temporariamente indisponível." }, 502);
  }
}
