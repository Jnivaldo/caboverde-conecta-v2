type ApiRequest = { method?: string; headers?: Record<string, string | string[] | undefined> };
type ApiResponse = {
  status: (code: number) => ApiResponse;
  setHeader: (name: string, value: string) => void;
  json: (body: unknown) => void;
};

export default async function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=120");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Método não permitido." });
  }

  try {
    const upstream = await fetch("https://api.adsb.lol/v2/lat/15.1/lon/-23.6/dist/250", {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(10000),
    });

    if (!upstream.ok) {
      return res.status(upstream.status === 429 ? 503 : 502).json({
        error: upstream.status === 429
          ? "Limite temporário da fonte de aviação atingido."
          : "A fonte de aviação não está disponível neste momento.",
      });
    }

    const payload = await upstream.json() as { aircraft?: Array<Record<string, unknown>>; now?: number };
    const aircraft = (Array.isArray(payload.aircraft) ? payload.aircraft : [])
      .filter((item) => typeof item.lat === "number" && typeof item.lon === "number")
      .map((item) => ({
        hex: typeof item.hex === "string" ? item.hex : "",
        callsign: typeof item.flight === "string" ? item.flight.trim() : "",
        registration: typeof item.r === "string" ? item.r : "",
        aircraftType: typeof item.t === "string" ? item.t : "",
        description: typeof item.desc === "string" ? item.desc : "",
        latitude: item.lat as number,
        longitude: item.lon as number,
        altitudeFeet: typeof item.alt_baro === "number" ? item.alt_baro : null,
        speedKnots: typeof item.gs === "number" ? item.gs : null,
        trackDegrees: typeof item.track === "number" ? item.track : null,
        secondsSincePosition: typeof item.seen_pos === "number" ? item.seen_pos : null,
      }))
      .sort((a, b) => (a.secondsSincePosition ?? 9999) - (b.secondsSincePosition ?? 9999));

    return res.status(200).json({
      aircraft,
      count: aircraft.length,
      source: "ADS-B.lol",
      sourceLicense: "ODbL 1.0",
      fetchedAt: new Date().toISOString(),
      sourceTimestamp: typeof payload.now === "number" ? new Date(payload.now * 1000).toISOString() : null,
      coverageNote: "A cobertura ADS-B sobre o Atlântico é variável. A presença ou ausência de uma aeronave nesta lista não confirma o estado comercial de um voo.",
    });
  } catch {
    return res.status(503).json({
      error: "Não foi possível obter dados de aviação neste momento.",
      aircraft: [],
      count: 0,
      source: "ADS-B.lol",
      fetchedAt: new Date().toISOString(),
    });
  }
}
