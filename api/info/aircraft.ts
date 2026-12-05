type ApiRequest = { method?: string; headers?: Record<string, string | string[] | undefined> };
type ApiResponse = {
  status: (code: number) => ApiResponse;
  setHeader: (name: string, value: string) => void;
  json: (body: unknown) => void;
};

type OpenSkyState = unknown[];
type OpenSkyPayload = { time?: number; states?: OpenSkyState[] };
type UpstreamAircraft = Record<string, unknown>;
type AdsbPayload = { ac?: UpstreamAircraft[]; aircraft?: UpstreamAircraft[]; now?: number };

const REGIONAL_SCANS = [
  { name: "Noroeste", lat: 17.08, lon: -25.17 },
  { name: "Centro", lat: 15.08, lon: -23.62 },
  { name: "Nordeste", lat: 16.73, lon: -22.93 },
] as const;

function normalizeAdsb(sourceAircraft: UpstreamAircraft[]) {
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

function normalizeOpenSky(states: OpenSkyState[], sourceTime: number) {
  return states
    .filter((s) => typeof s[5] === "number" && typeof s[6] === "number" && typeof s[3] === "number")
    .map((s) => ({
      hex: typeof s[0] === "string" ? s[0].toLowerCase() : "",
      callsign: typeof s[1] === "string" ? s[1].trim() : "",
      registration: "",
      aircraftType: typeof s[17] === "number" && s[17] > 0 ? "Categoria " + s[17] : "",
      description: typeof s[2] === "string" ? s[2] : "",
      latitude: s[6] as number,
      longitude: s[5] as number,
      altitudeFeet: typeof s[7] === "number" ? Math.round((s[7] as number) * 3.28084) : null,
      speedKnots: typeof s[9] === "number" ? Math.round((s[9] as number) * 1.94384) : null,
      trackDegrees: typeof s[10] === "number" ? s[10] as number : null,
      secondsSincePosition: Math.max(0, sourceTime - (s[3] as number)),
    }));
}

function isoTime(seconds: number | null) {
  return seconds === null ? null : new Date(seconds * 1000).toISOString();
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  // One OpenSky bounding-box request per ten minutes (about 144 anonymous credits/day).
  res.setHeader("Cache-Control", "s-maxage=600, stale-while-revalidate=1800");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Método não permitido." });
  }

  const fetchedAt = new Date().toISOString();
  const nowSeconds = Math.floor(Date.now() / 1000);

  // One compact box covers the Cabo Verde archipelago; no credentials are required.
  try {
    const query = new URLSearchParams({
      lamin: "14.5", lomin: "-26.0", lamax: "17.8", lomax: "-22.0",
    });
    const response = await fetch("https://opensky-network.org/api/states/all?" + query.toString(), {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(12000),
    });
    if (response.ok) {
      const payload = await response.json() as OpenSkyPayload;
      const sourceTime = typeof payload.time === "number" ? payload.time : nowSeconds;
      const aircraft = normalizeOpenSky(Array.isArray(payload.states) ? payload.states : [], sourceTime);
      if (aircraft.length > 0) {
        return res.status(200).json({
          aircraft,
          count: aircraft.length,
          sourceAircraftCount: aircraft.length,
          source: "OpenSky Network",
          sourceLicense: "OpenSky terms of use",
          fetchedAt,
          sourceTimestamp: isoTime(sourceTime),
          queriedRegions: ["Arquipélago de Cabo Verde"],
          unavailableRegions: [],
          coverageNote: "Posições atuais fornecidas pela OpenSky Network. A cobertura ADS-B no Atlântico pode variar; ausência de posição não confirma ausência de voos.",
        });
      }
    }
  } catch {
    // Continue to the existing independent source below.
  }

  // Fallback: ADS-B.lol regional scans, only used when OpenSky returns no positions.
  try {
    const scans = await Promise.all(REGIONAL_SCANS.map(async (region) => {
      const response = await fetch(`https://api.adsb.lol/v2/point/${region.lat}/${region.lon}/250`, {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(10000),
      });
      if (!response.ok) {
        return { region: region.name, ok: false as const, status: response.status, aircraft: [] as ReturnType<typeof normalizeAdsb>, now: null };
      }
      const payload = await response.json() as AdsbPayload;
      const raw = Array.isArray(payload.ac) ? payload.ac : Array.isArray(payload.aircraft) ? payload.aircraft : [];
      return {
        region: region.name, ok: true as const, status: response.status,
        aircraft: normalizeAdsb(raw), rawCount: raw.length,
        now: typeof payload.now === "number" ? payload.now : null,
      };
    }));

    const successfulScans = scans.filter((scan) => scan.ok);
    if (successfulScans.length === 0) {
      const rateLimited = scans.some((scan) => scan.status === 429);
      return res.status(rateLimited ? 503 : 502).json({
        error: rateLimited ? "Limite temporário das fontes gratuitas de aviação atingido. Aguardar a reposição da quota." : "As fontes de aviação não estão disponíveis neste momento.",
        source: "OpenSky Network + ADS-B.lol",
        regions: scans.map(({ region, status }) => ({ region, status })),
      });
    }

    const unique = new Map<string, ReturnType<typeof normalizeAdsb>[number]>();
    for (const scan of successfulScans) {
      for (const plane of scan.aircraft) {
        const key = plane.hex || `${plane.latitude.toFixed(4)},${plane.longitude.toFixed(4)}`;
        const previous = unique.get(key);
        if (!previous || (plane.secondsSincePosition ?? 9999) < (previous.secondsSincePosition ?? 9999)) unique.set(key, plane);
      }
    }
    const aircraft = [...unique.values()].sort((a, b) => (a.secondsSincePosition ?? 9999) - (b.secondsSincePosition ?? 9999));
    const sourceNow = successfulScans.find((scan) => scan.now !== null)?.now ?? null;
    const sourceSeconds = sourceNow === null ? null : sourceNow > 1_000_000_000_000 ? sourceNow / 1000 : sourceNow;

    return res.status(200).json({
      aircraft,
      count: aircraft.length,
      sourceAircraftCount: successfulScans.reduce((total, scan) => total + (scan.rawCount ?? 0), 0),
      source: "ADS-B.lol (alternativa: OpenSky sem posições)",
      sourceLicense: "ODbL 1.0",
      fetchedAt,
      sourceTimestamp: isoTime(sourceSeconds === null ? null : Math.floor(sourceSeconds)),
      queriedRegions: successfulScans.map((scan) => scan.region),
      unavailableRegions: scans.filter((scan) => !scan.ok).map((scan) => scan.region),
      coverageNote: "OpenSky foi consultada primeiro, mas não devolveu posições atuais. ADS-B.lol foi consultada como alternativa. A cobertura no Atlântico é variável.",
    });
  } catch {
    return res.status(503).json({
      error: "Não foi possível obter dados de aviação neste momento.",
      aircraft: [], count: 0, source: "OpenSky Network + ADS-B.lol", fetchedAt,
    });
  }
}
