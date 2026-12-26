export const INE_RGPH2021_GEOGRAPHY_SOURCES = {
  censusYear: 2021,
  institution: "Instituto Nacional de Estatística de Cabo Verde",
  zones: {
    name: "ZONAS",
    description: "Zonas, cidades ou vilas identificadas durante o RGPH 2021.",
    layerUrl: "https://webgis10.ine.cv/arcgisinecv/rest/services/INECV_GEODATA/RGPH2021_INDICADORES_GERAIS_CONCELHO/MapServer/0",
    fields: ["COD_ZONA", "NOME_ZONA", "ILHA", "COD_ILHA", "CONCELHO", "COD_CONCELHO", "FREGUESIA", "COD_FREGUESIA"],
  },
  places: {
    name: "LUGARES",
    description: "Lugares, bairros ou povoados identificados durante o RGPH 2021.",
    layerUrl: "https://webgis10.ine.cv/arcgisinecv/rest/services/INECV_GEODATA/RGPH2021_INDICADORES_GERAIS_CONCELHO/MapServer/1",
    fields: ["COD_ZONA", "NOME_ZONA", "COD_LUGAR", "NOME_LUGAR", "ILHA", "COD_ILHA", "CONCELHO", "COD_CONCELHO", "FREGUESIA", "COD_FREGUESIA"],
  },
  copyright: "Divisão de Geoinformação / DMSI - INECV",
};

const clean = (value) => typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
const code = (value) => value !== null && value !== undefined && value !== "" && Number.isInteger(Number(value)) && Number(value) > 0
  ? Number(value)
  : null;
const attributesOf = (record) => record && typeof record === "object" && record.attributes && typeof record.attributes === "object"
  ? record.attributes
  : record;

export function normalizeIneZoneRecord(record) {
  const attributes = attributesOf(record);
  if (!attributes || typeof attributes !== "object") return null;
  const zoneCode = code(attributes.COD_ZONA);
  const name = clean(attributes.NOME_ZONA);
  const island = clean(attributes.ILHA);
  const municipality = clean(attributes.CONCELHO);
  const parish = clean(attributes.FREGUESIA);
  if (!zoneCode || !name || !island || !municipality || !parish) return null;
  return {
    zoneCode,
    name,
    island,
    islandCode: code(attributes.COD_ILHA),
    municipality,
    municipalityCode: code(attributes.COD_CONCELHO),
    parish,
    parishCode: code(attributes.COD_FREGUESIA),
    source: "INE RGPH 2021",
  };
}

export function normalizeInePlaceRecord(record) {
  const attributes = attributesOf(record);
  if (!attributes || typeof attributes !== "object") return null;
  const placeCode = code(attributes.COD_LUGAR);
  const zoneCode = code(attributes.COD_ZONA);
  const name = clean(attributes.NOME_LUGAR);
  const zoneName = clean(attributes.NOME_ZONA);
  const island = clean(attributes.ILHA);
  const municipality = clean(attributes.CONCELHO);
  const parish = clean(attributes.FREGUESIA);
  if (!placeCode || !zoneCode || !name || !zoneName || !island || !municipality || !parish) return null;
  return {
    placeCode,
    zoneCode,
    name,
    zoneName,
    island,
    islandCode: code(attributes.COD_ILHA),
    municipality,
    municipalityCode: code(attributes.COD_CONCELHO),
    parish,
    parishCode: code(attributes.COD_FREGUESIA),
    source: "INE RGPH 2021",
  };
}

export function buildIneGeographyIndex({ zones = [], places = [] } = {}) {
  const normalizedZones = zones.map(normalizeIneZoneRecord).filter(Boolean);
  const normalizedPlaces = places.map(normalizeInePlaceRecord).filter(Boolean);
  const zoneByCode = new Map(normalizedZones.map((zone) => [zone.zoneCode, zone]));
  const uniquePlaces = new Map();
  for (const place of normalizedPlaces) {
    const key = [place.island, place.municipality, place.parish, place.placeCode].join("|");
    if (!uniquePlaces.has(key)) uniquePlaces.set(key, place);
  }
  const sorted = (items) => items.sort((a, b) => a.localeCompare(b, "pt"));
  const islands = sorted([...new Set([...normalizedZones, ...uniquePlaces.values()].map((item) => item.island))]);
  const municipalitiesByIsland = {};
  const parishesByMunicipality = {};
  const zonesByParish = {};
  const placesByParish = {};
  const addHierarchy = (item) => {
    municipalitiesByIsland[item.island] ??= new Set();
    municipalitiesByIsland[item.island].add(item.municipality);
    const municipalityKey = [item.island, item.municipality].join("|");
    parishesByMunicipality[municipalityKey] ??= new Set();
    parishesByMunicipality[municipalityKey].add(item.parish);
  };
  for (const zone of normalizedZones) {
    addHierarchy(zone);
    const key = [zone.island, zone.municipality, zone.parish].join("|");
    zonesByParish[key] ??= new Set();
    zonesByParish[key].add(zone.name);
  }
  for (const place of uniquePlaces.values()) {
    addHierarchy(place);
    const parishKey = [place.island, place.municipality, place.parish].join("|");
    placesByParish[parishKey] ??= new Set();
    placesByParish[parishKey].add(place.name);
    zonesByParish[parishKey] ??= new Set();
    zonesByParish[parishKey].add(place.zoneName);
  }
  const toSortedArrays = (source) => Object.fromEntries(
    Object.entries(source).map(([key, values]) => [key, sorted([...values])]),
  );
  return {
    islands,
    municipalitiesByIsland: toSortedArrays(municipalitiesByIsland),
    parishesByMunicipality: toSortedArrays(parishesByMunicipality),
    zonesByParish: toSortedArrays(zonesByParish),
    placesByParish: toSortedArrays(placesByParish),
    zones: normalizedZones,
    places: [...uniquePlaces.values()],
    zonesByCode: Object.fromEntries(zoneByCode),
    source: INE_RGPH2021_GEOGRAPHY_SOURCES,
  };
}
