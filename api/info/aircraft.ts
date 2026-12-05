type ApiRequest = { method?: string; headers?: Record<string, string | string[] | undefined> };
type ApiResponse = {
  status: (code: number) => ApiResponse;
  setHeader: (name: string, value: string) => void;
  json: (body: unknown) => void;
};

type UpstreamAircraft = Record<string, unknown>;
type UpstreamPayload = {
  ac?: UpstreamAircraft[];
  aircraft?: UpstreamAircraft[];
  now?: number;
};

export default async function handler(req: ApiRequest, res: ApiResponse) {
  // Cache for five minutes to respect the free public API quota.
  res.setHeader("Cache-Control", "s-maxage=600, stale-while-revalidate=1800");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Método não permitido." });
  }

  try {
    const upstream = await fetch("https://api.adsb.lol/v2/point/15.1/-23.6/250", {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(10000),
    });

    if (!upstream.ok) {
      const retryAfter = upstream.headers.get("Retry-After");
      if (retryAfter) res.setHeader("Retry-After", retryAfter);
      return res.status(upstream.status === 429 ? 503 : 502).json({
        error: upstream.status === 429
          ? "Limite temporário da fonte gratuita de aviação atingido. Aguardar a reposição da quota."
          : "A fonte de aviação não está disponível neste momento.",
        retryAfter,
        source: "ADS-B.lol",
      });
    }

    const payload = await upstream.json() as UpstreamPayload;
    const sourceAircraft = Array.isArray(payload.ac)
      ? payload.ac
      : Array.isArray(payload.aircraft)
        ? payload.aircraft
        : [];

    const aircraft = sourceAircraft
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

    const sourceTime = typeof payload.now === "number"
      ? new Date(payload.now > 1_000_000_000_000 ? payload.now : payload.now * 1000).toISOString()
      : null;

    return res.status(200).json({
      aircraft,
      count: aircraft.length,
      sourceAircraftCount: sourceAircraft.length,
      source: "ADS-B.lol",
      sourceLicense: "ODbL 1.0",
      fetchedAt: new Date().toISOString(),
      sourceTimestamp: sourceTime,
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
