import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const jsonHeaders = { "Content-Type": "application/json", "Cache-Control": "no-store" };

function allowedOrigin(origin: string): boolean {
  try {
    const url = new URL(origin);
    const host = url.hostname.toLowerCase();
    return host === "caboverdeconecta.com"
      || host === "www.caboverdeconecta.com"
      || host === "localhost"
      || host === "127.0.0.1"
      || (host.startsWith("caboverde-conecta-v2-") && host.endsWith(".vercel.app"));
  } catch {
    return false;
  }
}

function cors(origin: string | null): Record<string, string> {
  const headers: Record<string, string> = {
    ...jsonHeaders,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "authorization, apikey, x-client-info, content-type",
    "Vary": "Origin",
  };
  if (origin && allowedOrigin(origin)) headers["Access-Control-Allow-Origin"] = origin;
  return headers;
}

function jsonResponse(body: unknown, status: number, origin: string | null, extra: Record<string, string> = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors(origin), ...extra },
  });
}

function getClientIp(req: Request): string | null {
  const candidate = req.headers.get("cf-connecting-ip")
    || req.headers.get("x-real-ip")
    || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || "";
  const ip = candidate.trim();
  if (ip.length < 3 || ip.length > 64 || !/^[0-9a-fA-F:.]+$/.test(ip)) return null;
  return ip.toLowerCase();
}

async function sha256(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest)).map(byte => byte.toString(16).padStart(2, "0")).join("");
}

function getServerApiKey(): { key: string; isSecretKey: boolean } | null {
  const secretKeysRaw = Deno.env.get("SUPABASE_SECRET_KEYS");
  if (secretKeysRaw) {
    try {
      const secretKeys = JSON.parse(secretKeysRaw);
      if (typeof secretKeys.default === "string" && secretKeys.default) {
        return { key: secretKeys.default, isSecretKey: true };
      }
    } catch {
      console.error("SUPABASE_SECRET_KEYS is not valid JSON.");
      return null;
    }
  }
  const legacy = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  return legacy ? { key: legacy, isSecretKey: false } : null;
}

async function callRpc<T>(name: string, args: Record<string, unknown>): Promise<T> {
  const url = Deno.env.get("SUPABASE_URL");
  const apiKey = getServerApiKey();
  if (!url || !apiKey) throw new Error("Configuração segura do serviço indisponível.");

  const headers: Record<string, string> = {
    "apikey": apiKey.key,
    "Content-Type": "application/json",
  };
  // Legacy service_role keys are JWTs. New secret keys must only be sent as apikey.
  if (!apiKey.isSecretKey) headers["Authorization"] = "Bearer " + apiKey.key;

  const response = await fetch(url + "/rest/v1/rpc/" + name, {
    method: "POST",
    headers,
    body: JSON.stringify(args),
  });
  const responseText = await response.text();
  let payload: unknown = null;
  try { payload = responseText ? JSON.parse(responseText) : null; } catch { payload = responseText; }
  if (!response.ok) {
    console.error("Loja Conecta RPC failed:", name, response.status, payload);
    const error = new Error("Não foi possível concluir o pedido.");
    (error as Error & { status?: number }).status = response.status;
    throw error;
  }
  return payload as T;
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin");
  if (origin && !allowedOrigin(origin)) {
    return jsonResponse({ error: "Origem não autorizada." }, 403, null);
  }
  if (req.method === "OPTIONS") return new Response("ok", { status: 200, headers: cors(origin) });
  if (req.method !== "POST") return jsonResponse({ error: "Método não permitido." }, 405, origin);

  const contentLength = Number(req.headers.get("content-length") || "0");
  if (contentLength > 32000) return jsonResponse({ error: "Pedido demasiado grande." }, 413, origin);

  let body: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > 32000) return jsonResponse({ error: "Pedido demasiado grande." }, 413, origin);
    body = JSON.parse(raw);
  } catch {
    return jsonResponse({ error: "Dados do pedido inválidos." }, 400, origin);
  }

  const storeId = body.p_store_id;
  const customerName = body.p_customer_name;
  const customerPhone = body.p_customer_phone;
  const customerNote = body.p_customer_note;
  const items = body.p_items;
  if (typeof storeId !== "string" || typeof customerName !== "string"
    || typeof customerPhone !== "string" || !Array.isArray(items)
    || items.length < 1 || items.length > 30
    || (customerNote !== undefined && customerNote !== null && typeof customerNote !== "string")) {
    return jsonResponse({ error: "Preencha os dados do pedido corretamente." }, 400, origin);
  }

  const ip = getClientIp(req);
  if (!ip) return jsonResponse({ error: "Não foi possível validar a origem do pedido. Tente novamente." }, 503, origin);

  try {
    const ipHash = await sha256(ip);
    const limits = await callRpc<Array<{ allowed: boolean; retry_after_seconds: number }>>(
      "consume_conecta_store_order_rate_limit",
      { p_ip_hash: ipHash },
    );
    const limit = Array.isArray(limits) ? limits[0] : null;
    if (!limit?.allowed) {
      const retryAfter = Math.max(1, Number(limit?.retry_after_seconds) || 900);
      return jsonResponse(
        { error: "Foram enviados demasiados pedidos a partir desta ligação. Aguarde alguns minutos e tente novamente." },
        429,
        origin,
        { "Retry-After": String(retryAfter) },
      );
    }

    const orders = await callRpc<Array<{ order_id: string; order_code: string; subtotal_cve: number }>>(
      "create_conecta_store_order",
      {
        p_store_id: storeId,
        p_customer_name: customerName,
        p_customer_phone: customerPhone,
        p_customer_note: typeof customerNote === "string" ? customerNote : "",
        p_items: items,
      },
    );
    const order = Array.isArray(orders) ? orders[0] : null;
    if (!order?.order_code) return jsonResponse({ error: "Não foi possível confirmar o pedido. Tente novamente." }, 502, origin);
    return jsonResponse({ order }, 200, origin);
  } catch (error) {
    const status = (error as Error & { status?: number }).status;
    if (status === 400) {
      return jsonResponse({ error: "Os dados do pedido não foram aceites. Verifique a loja e os produtos." }, 400, origin);
    }
    console.error("Loja Conecta order endpoint failed:", error);
    return jsonResponse({ error: "O serviço de encomendas está temporariamente indisponível. Tente novamente." }, 503, origin);
  }
});
