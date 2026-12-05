type ApiRequest = { method?: string; headers?: Record<string, string | string[] | undefined> };
type ApiResponse = { status: (code: number) => ApiResponse; setHeader: (name: string, value: string) => void; json: (body: unknown) => void };

const ISLANDS = [
  { name: "Santo Antão", town: "Porto Novo", lat: 17.0205, lon: -25.0656, altitude: 9 },
  { name: "São Vicente", town: "Mindelo", lat: 16.8873, lon: -24.9864, altitude: 44 },
  { name: "São Nicolau", town: "Ribeira Brava", lat: 16.6158, lon: -24.2983, altitude: 108 },
  { name: "Sal", town: "Espargos", lat: 16.7578, lon: -22.9432, altitude: 53 },
  { name: "Boa Vista", town: "Sal Rei", lat: 16.1780, lon: -22.9240, altitude: 5 },
  { name: "Maio", town: "Porto Inglês", lat: 15.1419, lon: -23.2192, altitude: 10 },
  { name: "Santiago", town: "Praia", lat: 14.9107, lon: -23.4988, altitude: 10 },
  { name: "Fogo", town: "São Filipe", lat: 14.8954, lon: -24.4991, altitude: 70 },
  { name: "Brava", town: "Nova Sintra", lat: 14.8710, lon: -24.6950, altitude: 496 },
] as const;

type ForecastPoint = {
  time: string;
  data?: {
    instant?: { details?: Record<string, number> };
    next_1_hours?: { summary?: { symbol_code?: string }; details?: { precipitation_amount?: number } };
    next_6_hours?: { summary?: { symbol_code?: string }; details?: { precipitation_amount?: number } };
  };
};
type ForecastPayload = { properties?: { meta?: { updated_at?: string }; timeseries?: ForecastPoint[] } };

function dayKey(value: string) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Atlantic/Cape_Verde", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(value));
}

async function loadIsland(island: typeof ISLANDS[number]) {
  const url = "https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=" + island.lat.toFixed(4) + "&lon=" + island.lon.toFixed(4) + "&altitude=" + island.altitude;
  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
      "User-Agent": "CaboVerdeConecta/2.0 https://www.caboverdeconecta.com",
    },
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error("MET Norway HTTP " + response.status);
  const payload = await response.json() as ForecastPayload;
  const points = Array.isArray(payload.properties?.timeseries) ? payload.properties!.timeseries! : [];
  if (!points.length) throw new Error("A fonte não devolveu previsão.");
  const first = points[0];
  const details = first.data?.instant?.details ?? {};
  const current = {
    temperature: typeof details.air_temperature === "number" ? details.air_temperature : null,
    humidity: typeof details.relative_humidity === "number" ? Math.round(details.relative_humidity) : null,
    windSpeed: typeof details.wind_speed === "number" ? details.wind_speed : null,
    windDirection: typeof details.wind_from_direction === "number" ? Math.round(details.wind_from_direction) : null,
    cloudCover: typeof details.cloud_area_fraction === "number" ? Math.round(details.cloud_area_fraction) : null,
    symbol: first.data?.next_1_hours?.summary?.symbol_code ?? first.data?.next_6_hours?.summary?.symbol_code ?? "cloudy",
    precipitation: first.data?.next_1_hours?.details?.precipitation_amount ?? first.data?.next_6_hours?.details?.precipitation_amount ?? null,
    observedAt: first.time,
  };
  const groups = new Map<string, { date: string; min: number; max: number; symbol: string }>();
  for (const point of points) {
    const temperature = point.data?.instant?.details?.air_temperature;
    if (typeof temperature !== "number") continue;
    const key = dayKey(point.time);
    const existing = groups.get(key);
    if (existing) {
      existing.min = Math.min(existing.min, temperature);
      existing.max = Math.max(existing.max, temperature);
    } else {
      groups.set(key, { date: point.time, min: temperature, max: temperature, symbol: point.data?.next_1_hours?.summary?.symbol_code ?? point.data?.next_6_hours?.summary?.symbol_code ?? current.symbol });
    }
  }
  return {
    name: island.name,
    town: island.town,
    current,
    days: [...groups.values()].slice(0, 3).map(day => ({ ...day, min: Math.round(day.min), max: Math.round(day.max) })),
    modelUpdatedAt: payload.properties?.meta?.updated_at ?? null,
  };
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader("Cache-Control", "s-maxage=10800, stale-while-revalidate=3600");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Método não permitido." });
  }
  const fetchedAt = new Date().toISOString();
  const results = await Promise.all(ISLANDS.map(async island => {
    try { return await loadIsland(island); }
    catch (error) {
      return { name: island.name, town: island.town, error: error instanceof Error ? error.message : "Fonte temporariamente indisponível." };
    }
  }));
  const available = results.filter(item => !("error" in item));
  return res.status(available.length ? 200 : 503).json({
    source: "MET Norway — Norwegian Meteorological Institute",
    sourceUrl: "https://api.met.no/weatherapi/locationforecast/2.0/documentation",
    license: "Creative Commons Attribution 4.0 (CC BY 4.0)",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    attribution: "Dados meteorológicos: MET Norway. Dados adaptados e apresentados em unidades locais.",
    fetchedAt,
    updateNote: "A previsão para Cabo Verde é atualizada pelo modelo global; a fonte recomenda não repetir a mesma consulta antes de 3 horas.",
    islands: results,
  });
}
