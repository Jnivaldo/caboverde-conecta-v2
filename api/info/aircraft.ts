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

const REGIONAL_SCANS = [
  { name: "Noroeste", lat: 17.08, lon: -25.17 },
  { name: "Centro", lat: 15.08, lon: -23.62 },
  { name: "Nordeste", lat: 16.73, lon: -22.93 },
] as const;

function normalizeAircraft(sourceAircraft: UpstreamAircraft[]) {
  return sourceAircraft
    .filter((item) => typeof item.lat === "number" && typeof item.lon === "number")
    .map((item) => ({
      hex: typeof item.hex === "string" ? item.hex.toLowerCase() : "",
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
    }));
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  // Three regional scans, cached for ten minutes: at most 432 upstream calls/day.
  res.setHeader("Cache-Control", "s-maxage=600, stale-while-revalidate=1800");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Método não permitido." });
  }

  try {
    const scans = await Promise.all(REGIONAL_SCANS.map(async (region) => {
      const response = await fetch(`https://api.adsb.lol/v2/point/${region.lat}/${region.lon}/250`, {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(10000),
      });
      if (!response.ok) {
        return { region: region.name, ok: false as const, status: response.status, aircraft: [] as ReturnType<typeof normalizeAircraft>, now: null };
      }
      const payload = await response.json() as UpstreamPayload;
      const raw = Array.isArray(payload.ac)
        ? payload.ac
        : Array.isArray(payload.aircraft)
          ? payload.aircraft
          : [];
      return {
        region: region.name,
        ok: true as const,
        status: response.status,
        aircraft: normalizeAircraft(raw),
        rawCount: raw.length,
        now: typeof payload.now === "number" ? payload.now : null,
      };
    }));

    const successfulScans = scans.filter((scan) => scan.ok);
    if (successfulScans.length === 0) {
      const rateLimited = scans.some((scan) => scan.status === 429);
      return res.status(rateLimited ? 503 : 502).json({
        error: rateLimited
          ? "Limite temporário da fonte gratuita de aviação atingido. Aguardar a reposição da quota."
          : "A fonte de aviação não está disponível neste momento.",
        source: "ADS-B.lol",
        regions: scans.map(({ region, status }) => ({ region, status })),
      });
    }

    const unique = new Map<string, ReturnType<typeof normalizeAircraft>[number]>();
    for (const scan of successfulScans) {
      for (const aircraft of scan.aircraft) {
        const key = aircraft.hex || `${aircraft.latitude.toFixed(4)},${aircraft.longitude.toFixed(4)}`;
        const existing = unique.get(key);
        if (!existing || (aircraft.secondsSincePosition ?? 9999) < (existing.secondsSincePosition ?? 9999)) {
          unique.set(key, aircraft);
        }
      }
    }

    const aircraft = [...unique.values()]
      .sort((a, b) => (a.secondsSincePosition ?? 9999) - (b.secondsSincePosition ?? 9999));
    const sourceNow = successfulScans.find((scan) => scan.now !== null)?.now ?? null;
    const sourceTime = sourceNow === null
      ? null
      : new Date(sourceNow > 1_000_000_000_000 ? sourceNow : sourceNow * 1000).toISOString();

    return res.status(200).json({
      aircraft,
      count: aircraft.length,
      sourceAircraftCount: successfulScans.reduce((total, scan) => total + (scan.rawCount ?? 0), 0),
      source: "ADS-B.lol",
      sourceLicense: "ODbL 1.0",
      fetchedAt: new Date().toISOString(),
      sourceTimestamp: sourceTime,
      queriedRegions: successfulScans.map((scan) => scan.region),
      unavailableRegions: scans.filter((scan) => !scan.ok).map((scan) => scan.region),
      coverageNote: "Foram consultadas três zonas de Cabo Verde, com sobreposição. A cobertura ADS-B sobre o Atlântico continua variável; ausência de posição não confirma ausência de voos.",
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
