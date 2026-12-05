type ApiRequest = { method?: string };
type ApiResponse = { status: (code: number) => ApiResponse; setHeader: (name: string, value: string) => void; json: (body: unknown) => void };
type OsmElement = { type: string; id: number; lat?: number; lon?: number; center?: { lat: number; lon: number }; tags?: Record<string, string> };

const CATEGORY_LABELS: Record<string, string> = {
  pharmacy: "Farmácia",
  hospital: "Hospital",
  clinic: "Clínica / centro de saúde",
  doctors: "Consultório médico",
  police: "Polícia",
  fire_station: "Bombeiros",
};

export default async function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "s-maxage=21600, stale-while-revalidate=43200");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Método não permitido." });
  }

  const query = '[out:json][timeout:25];area["ISO3166-1"="CV"][admin_level=2]->.cv;(node["amenity"~"^(pharmacy|hospital|clinic|doctors|police|fire_station)$"](area.cv);way["amenity"~"^(pharmacy|hospital|clinic|doctors|police|fire_station)$"](area.cv);relation["amenity"~"^(pharmacy|hospital|clinic|doctors|police|fire_station)$"](area.cv););out center tags;';
  const endpoints = ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter"];
  let lastError = "Serviço de consulta cartográfica indisponível.";
  for (const endpoint of endpoints) {
    try {
      const upstream = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8", Accept: "application/json", "User-Agent": "CaboVerdeConecta-Info/1.0 (public information directory)" },
        body: new URLSearchParams({ data: query }).toString(),
        signal: AbortSignal.timeout(30000),
      });
      if (!upstream.ok) { lastError = "A fonte cartográfica respondeu com estado " + upstream.status + "."; continue; }
      const payload = await upstream.json() as { elements?: OsmElement[]; remark?: string };
      const services = (payload.elements || []).flatMap((item) => {
        const tags = item.tags || {};
        const amenity = tags.amenity || "";
        const point = item.center || (typeof item.lat === "number" && typeof item.lon === "number" ? { lat: item.lat, lon: item.lon } : null);
        if (!point || !CATEGORY_LABELS[amenity]) return [];
        const address = [tags["addr:street"], tags["addr:housenumber"], tags["addr:suburb"], tags["addr:city"]].filter(Boolean).join(", ");
        return [{
          id: item.type + "-" + item.id,
          name: tags.name || tags["name:pt"] || CATEGORY_LABELS[amenity],
          category: amenity,
          categoryLabel: CATEGORY_LABELS[amenity],
          latitude: point.lat,
          longitude: point.lon,
          address: address || null,
          phone: tags.phone || tags["contact:phone"] || null,
          openingHours: tags.opening_hours || null,
          website: tags.website || tags["contact:website"] || null,
          sourceUpdated: tags["check_date"] || tags["survey:date"] || null,
        }];
      }).sort((a, b) => a.categoryLabel.localeCompare(b.categoryLabel, "pt"));
      return res.status(200).json({
        services,
        count: services.length,
        source: "OpenStreetMap contributors",
        license: "ODbL 1.0",
        fetchedAt: new Date().toISOString(),
        note: "O diretório reflete os registos existentes no OpenStreetMap. A ausência de um local não prova que o serviço não exista. Horários e contactos só aparecem quando estão registados e não equivalem a confirmação em tempo real.",
        ...(payload.remark ? { sourceNotice: payload.remark } : {}),
      });
    } catch (error) {
      lastError = error instanceof Error ? error.message : lastError;
    }
  }
  return res.status(503).json({ error: lastError, services: [] });
}
