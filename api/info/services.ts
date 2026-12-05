declare const process: { env: Record<string, string | undefined> };

type ApiRequest = { method?: string };
type ApiResponse = { status: (code: number) => ApiResponse; setHeader: (name: string, value: string) => void; json: (body: unknown) => void };
type OsmElement = { type: string; id: number; lat?: number; lon?: number; center?: { lat: number; lon: number }; tags?: Record<string, string> };
type OsmPayload = { elements?: OsmElement[]; remark?: string };

const CATEGORY_LABELS: Record<string, string> = {
  pharmacy: "Farmácia",
  hospital: "Hospital",
  clinic: "Clínica / centro de saúde",
  doctors: "Consultório médico",
  police: "Polícia",
  fire_station: "Bombeiros",
};

const EMERGENCY_CONTACTS: Record<string, { phone: string; label: string }> = {
  hospital: { phone: "130", label: "Emergência médica nacional" },
  clinic: { phone: "130", label: "Emergência médica nacional" },
  doctors: { phone: "130", label: "Emergência médica nacional" },
  police: { phone: "132", label: "Emergência — Polícia Nacional" },
  fire_station: { phone: "131", label: "Emergência — Bombeiros" },
};

const PUBLIC_ENDPOINTS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter",
  "https://overpass.private.coffee/api/interpreter",
  "https://overpass.nchc.org.tw/api/interpreter",
];

function mapElements(elements: OsmElement[]) {
  return elements.flatMap((item) => {
    const tags = item.tags || {};
    const amenity = tags.amenity || "";
    const point = item.center || (typeof item.lat === "number" && typeof item.lon === "number" ? { lat: item.lat, lon: item.lon } : null);
    if (!point || !CATEGORY_LABELS[amenity]) return [];
    const address = [tags["addr:street"], tags["addr:housenumber"], tags["addr:suburb"], tags["addr:city"]].filter(Boolean).join(", ");
    const directPhone = tags.phone || tags["contact:phone"] || null;
    const emergency = EMERGENCY_CONTACTS[amenity] || null;
    return [{
      id: item.type + "-" + item.id,
      name: tags.name || tags["name:pt"] || CATEGORY_LABELS[amenity],
      category: amenity,
      categoryLabel: CATEGORY_LABELS[amenity],
      address: address || null,
      phone: directPhone,
      phoneType: directPhone ? "direct" : null,
      emergencyPhone: emergency?.phone || null,
      emergencyLabel: emergency?.label || null,
      openingHours: tags.opening_hours || null,
      website: tags.website || tags["contact:website"] || null,
      sourceUpdated: tags["check_date"] || tags["survey:date"] || null,
    }];
  }).sort((a, b) => a.categoryLabel.localeCompare(b.categoryLabel, "pt"));
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "s-maxage=21600, stale-while-revalidate=43200");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Método não permitido." });
  }

  const query = '[out:json][timeout:25];area["ISO3166-1"="CV"][admin_level=2]->.cv;(node["amenity"~"^(pharmacy|hospital|clinic|doctors|police|fire_station)$"](area.cv);way["amenity"~"^(pharmacy|hospital|clinic|doctors|police|fire_station)$"](area.cv);relation["amenity"~"^(pharmacy|hospital|clinic|doctors|police|fire_station)$"](area.cv););out center tags;';
  const failures: string[] = [];
  const nextgisUrl = process.env.NEXTGIS_OVERPASS_URL?.trim();
  const endpoints = [
    ...(nextgisUrl && nextgisUrl.startsWith("https://") ? [{ url: nextgisUrl, source: "NextGIS" }] : []),
    ...PUBLIC_ENDPOINTS.map((url) => ({ url, source: "OpenStreetMap público" })),
  ];

  if (!nextgisUrl) failures.push("NEXTGIS_OVERPASS_URL não está configurada no ambiente deste deployment.");
  else if (!nextgisUrl.startsWith("https://")) failures.push("O endereço NextGIS configurado não usa HTTPS.");

  for (const endpoint of endpoints) {
    try {
      const upstream = await fetch(endpoint.url, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
          Accept: "application/json",
          "User-Agent": "CaboVerdeConecta-Info/1.2 (https://www.caboverdeconecta.com)",
        },
        body: new URLSearchParams({ data: query }).toString(),
        signal: AbortSignal.timeout(22000),
      });
      const body = await upstream.text();
      const hostname = new URL(endpoint.url).hostname;
      if (!upstream.ok) {
        failures.push(endpoint.source + " (" + hostname + ") HTTP " + upstream.status);
        continue;
      }
      let payload: OsmPayload;
      try {
        payload = JSON.parse(body) as OsmPayload;
      } catch {
        const contentType = upstream.headers.get("content-type") || "desconhecido";
        failures.push(endpoint.source + " (" + hostname + ") respondeu formato não JSON (" + contentType + ")");
        continue;
      }
      if (!Array.isArray(payload.elements)) {
        failures.push(endpoint.source + " (" + hostname + ") não devolveu a lista de elementos");
        continue;
      }
      if (payload.remark) {
        failures.push(endpoint.source + " (" + hostname + ") informou: " + payload.remark.slice(0, 180));
        continue;
      }

      const services = mapElements(payload.elements);
      return res.status(200).json({
        services,
        count: services.length,
        source: endpoint.source === "NextGIS" ? "OpenStreetMap contributors via NextGIS" : "OpenStreetMap contributors",
        provider: endpoint.source,
        license: "ODbL 1.0",
        fetchedAt: new Date().toISOString(),
        note: "Os contactos diretos só aparecem quando estão registados na fonte. Quando não existe telefone direto, o portal apresenta separadamente o número nacional de emergência aplicável; não é um contacto direto do estabelecimento. Farmácias sem telefone publicado ficam sem número até haver confirmação.",
      });
    } catch (error) {
      const hostname = (() => { try { return new URL(endpoint.url).hostname; } catch { return "endpoint configurado"; } })();
      failures.push(endpoint.source + " (" + hostname + "): " + (error instanceof Error ? error.message : "falha de ligação"));
    }
  }

  return res.status(503).json({
    error: "A consulta ao OpenStreetMap está temporariamente indisponível. Foram tentados o serviço NextGIS e servidores alternativos; tente novamente mais tarde.",
    services: [],
    source: "OpenStreetMap contributors",
    license: "ODbL 1.0",
    diagnostics: failures,
    fetchedAt: new Date().toISOString(),
  });
}