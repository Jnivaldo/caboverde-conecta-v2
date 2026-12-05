type ApiRequest = { method?: string };
type ApiResponse = { status: (code: number) => ApiResponse; setHeader: (name: string, value: string) => void; json: (body: unknown) => void };

export default async function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader("Cache-Control", "s-maxage=1800, stale-while-revalidate=3600");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Método não permitido." });
  }
  try {
    const upstream = await fetch("https://api.frankfurter.dev/v2/rates?base=EUR&quotes=USD&providers=ECB", {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(10000),
    });
    if (!upstream.ok) {
      return res.status(503).json({ error: "A fonte cambial está temporariamente indisponível." });
    }
    const payload: unknown = await upstream.json();
    let date = "";
    let usdPerEur: number | null = null;
    if (Array.isArray(payload)) {
      const row = payload.find((item) => item && typeof item === "object" && (item as Record<string, unknown>).quote === "USD") as Record<string, unknown> | undefined;
      if (row) {
        date = typeof row.date === "string" ? row.date : "";
        usdPerEur = typeof row.rate === "number" ? row.rate : null;
      }
    } else if (payload && typeof payload === "object") {
      const record = payload as Record<string, unknown>;
      const rates = record.rates as Record<string, unknown> | undefined;
      date = typeof record.date === "string" ? record.date : "";
      usdPerEur = rates && typeof rates.USD === "number" ? rates.USD : null;
    }
    if (!usdPerEur || usdPerEur <= 0 || !date) {
      return res.status(502).json({ error: "A fonte não devolveu uma taxa EUR/USD válida." });
    }
    const cvePerEur = 110.265;
    const cvePerUsd = cvePerEur / usdPerEur;
    return res.status(200).json({
      pair: "USD/CVE",
      usdPerEur,
      cvePerEur,
      cvePerUsd,
      date,
      source: "Banco Central Europeu (via Frankfurter)",
      method: "Taxa indicativa calculada a partir da referência EUR/USD e da paridade fixa EUR/CVE.",
      fetchedAt: new Date().toISOString(),
      refreshNote: "A consulta é verificada periodicamente; a taxa de referência do BCE é normalmente publicada em dias úteis, não a cada 30 minutos.",
    });
  } catch {
    return res.status(503).json({ error: "Não foi possível obter a taxa de câmbio neste momento." });
  }
}
