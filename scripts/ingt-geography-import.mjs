import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

export const INGT_GEOGRAPHY_SERVICE =
  "https://ingtgeo.gov.cv/arcgisingt/rest/services/SDI/Divisao_Administrativa_CaboVerde/FeatureServer";

export const INGT_LAYERS = {
  municipalities: {
    id: 1,
    name: "concelho",
    fields: "OBJECTID,Nom_Ilha,Nom_Conc,Cod_Ilha,Cod_Conc,NT_Ilha,NT_Conc",
  },
  parishes: {
    id: 2,
    name: "freguesia",
    fields: "OBJECTID,Nom_Ilha,Nom_Conc,Nom_Freg,Cod_Ilha,Cod_Conc,Cod_Freg,NT_Ilha,NT_Conc,NT_Freg",
  },
  places: {
    id: 6,
    name: "lugar",
    fields: "OBJECTID,Nom_Ilha,Nom_Conc,Nom_Freg,Cod_Ilha,Cod_Conc,Cod_Freg,NT_Ilha,NT_Conc,NT_Freg,NT_ZCV,NT_LugBA,Categoria,Nom_ZVC,Nom_LugBA",
  },
  cityNeighborhoods: {
    id: 7,
    name: "bairro_cidade",
    fields: "OBJECTID,Nom_Ilha,Nom_Conc,Nom_Freg,Cod_Ilha,Cod_Conc,Cod_Freg,NT_Ilha,NT_Conc,NT_Freg,NT_ZCV,NT_LugBA,Categoria,Nom_ZVC,Nom_LugBA",
  },
  villageNeighborhoods: {
    id: 8,
    name: "bairro_vila",
    fields: "OBJECTID,Nom_Ilha,Nom_Conc,Nom_Freg,Cod_Ilha,Cod_Conc,Cod_Freg,NT_Ilha,NT_Conc,NT_Freg,NT_ZCV,NT_LugBA,Categoria,Nom_ZVC,Nom_LugBA",
  },
};

const EXPECTED_ISLANDS = [
  "Santo Antão", "São Vicente", "São Nicolau", "Sal", "Boa Vista",
  "Maio", "Santiago", "Fogo", "Brava",
];

function normalizeIsland(value) {
  const key = String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\./g, "").replace(/\s+/g, " ").trim();
  const aliases = {
    "santo antao": "Santo Antão",
    "sao vicente": "São Vicente",
    "s vicente": "São Vicente",
    "sao nicolau": "São Nicolau",
    "s nicolau": "São Nicolau",
    sal: "Sal",
    "boa vista": "Boa Vista",
    boavista: "Boa Vista",
    maio: "Maio",
    santiago: "Santiago",
    fogo: "Fogo",
    brava: "Brava",
  };
  return aliases[key] || String(value ?? "").trim();
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchJson(url, { fetchImpl, attempts = 3, timeoutMs = 20000 } = {}) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const response = await fetchImpl(url, {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(timeoutMs),
      });
      if (!response.ok) throw new Error(`INGT ArcGIS HTTP ${response.status}`);
      const payload = await response.json();
      if (payload?.error) throw new Error(payload.error.message || "Erro ArcGIS desconhecido");
      return payload;
    } catch (error) {
      lastError = error;
      console.error(`Falha INGT, tentativa ${attempt}/${attempts}: ${error.message}`);
      if (attempt < attempts) await sleep(attempt * 1500);
    }
  }
  throw new Error(`Não foi possível obter dados do INGT: ${lastError?.message || "erro desconhecido"}`);
}

export async function fetchIngtLayer(layer, { fetchImpl = fetch, batchSize = 400 } = {}) {
  if (!Number.isInteger(layer?.id) || !layer?.fields) throw new TypeError("Camada INGT inválida.");
  if (!Number.isInteger(batchSize) || batchSize < 1 || batchSize > 500) throw new RangeError("batchSize deve estar entre 1 e 500.");

  const base = `${INGT_GEOGRAPHY_SERVICE}/${layer.id}/query`;
  const idUrl = new URL(base);
  idUrl.search = new URLSearchParams({ where: "1=1", returnIdsOnly: "true", returnGeometry: "false", f: "json" }).toString();
  const idPayload = await fetchJson(idUrl, { fetchImpl });
  const objectIds = idPayload.objectIds;

  if (Array.isArray(objectIds)) {
    const features = [];
    for (let offset = 0; offset < objectIds.length; offset += batchSize) {
      const url = new URL(base);
      url.search = new URLSearchParams({
        objectIds: objectIds.slice(offset, offset + batchSize).join(","),
        outFields: layer.fields,
        returnGeometry: "false",
        f: "json",
      }).toString();
      const payload = await fetchJson(url, { fetchImpl });
      if (!Array.isArray(payload.features)) throw new Error(`Resposta INGT inválida na camada ${layer.name}.`);
      features.push(...payload.features);
    }
    return features;
  }

  const directUrl = new URL(base);
  directUrl.search = new URLSearchParams({
    where: "1=1",
    outFields: layer.fields,
    returnGeometry: "false",
    resultRecordCount: "1000",
    f: "json",
  }).toString();
  const payload = await fetchJson(directUrl, { fetchImpl });
  if (!Array.isArray(payload.features)) throw new Error(`Resposta INGT inválida na camada ${layer.name}.`);
  if (payload.exceededTransferLimit) throw new Error(`A camada ${layer.name} excede 1000 registos e não disponibilizou IDs para paginação.`);
  return payload.features;
}

function attributesOf(features) {
  return features.map((feature) => feature?.attributes || {});
}

export function validateIngtGeography(layers, { requireCompleteCoverage = true } = {}) {
  for (const key of ["municipalities", "parishes", "places"]) {
    if (!Array.isArray(layers?.[key]) || layers[key].length === 0) {
      throw new Error(`Camada INGT vazia ou ausente: ${key}`);
    }
  }
  const municipalities = attributesOf(layers.municipalities);
  const islands = [...new Set(municipalities.map((item) => normalizeIsland(item.Nom_Ilha)).filter(Boolean))].sort();
  const municipalityNames = [...new Set(municipalities.map((item) => String(item.Nom_Conc || "").trim()).filter(Boolean))];
  if (requireCompleteCoverage) {
    const missing = EXPECTED_ISLANDS.filter((island) => !islands.includes(island));
    if (missing.length) throw new Error(`Cobertura INGT incompleta; faltam ilhas: ${missing.join(", ")}`);
    if (municipalityNames.length < 22) throw new Error(`Cobertura INGT incompleta: apenas ${municipalityNames.length} concelhos encontrados.`);
  }
  const localityRecords = ["places", "cityNeighborhoods", "villageNeighborhoods"].flatMap((key) =>
    attributesOf(layers[key] || []).flatMap((item) => {
      const common = {
        island: normalizeIsland(item.Nom_Ilha),
        municipality: String(item.Nom_Conc || "").trim(),
        parish: String(item.Nom_Freg || "").trim(),
        municipalityCode: item.Cod_Conc ?? null,
        parishCode: item.Cod_Freg ?? null,
        sourceLayer: key,
        category: String(item.Categoria || "").trim() || null,
      };
      const records = [];
      const zoneName = String(item.Nom_ZVC || "").trim();
      const placeName = String(item.Nom_LugBA || "").trim();
      if (zoneName) records.push({ ...common, kind: "zona", name: zoneName, code: item.NT_ZCV ?? null });
      if (placeName) records.push({ ...common, kind: "lugar-ou-bairro", name: placeName, code: item.NT_LugBA ?? null });
      return records;
    }),
  );
  if (localityRecords.length === 0) throw new Error("A cartografia INGT não devolveu zonas, lugares ou bairros.");
  return {
    institution: "Instituto Nacional de Gestão do Território e Geografia (INGT)",
    referenceYear: 2010,
    dataVintage: "Cartografia 2010, escala 1:5000",
    retrievedAt: new Date().toISOString(),
    sourceUrl: INGT_GEOGRAPHY_SERVICE,
    attribution: "Dados cartográficos do INGT. Não são uma edição RGPH 2021.",
    coverage: { islands, municipalities: municipalityNames.length, parishes: attributesOf(layers.parishes).length },
    layers: {
      municipalities: { name: "concelho", count: layers.municipalities.length, features: layers.municipalities },
      parishes: { name: "freguesia", count: layers.parishes.length, features: layers.parishes },
      places: { name: "lugares, zonas e bairros", count: localityRecords.length, features: localityRecords },
      raw: {
        places: layers.places.length,
        cityNeighborhoods: layers.cityNeighborhoods?.length || 0,
        villageNeighborhoods: layers.villageNeighborhoods?.length || 0,
      },
    },
  };
}

export async function fetchIngtGeography({ fetchImpl = fetch, batchSize = 400, requireCompleteCoverage = true } = {}) {
  const entries = Object.entries(INGT_LAYERS);
  const result = await Promise.all(entries.map(async ([key, layer]) => [key, await fetchIngtLayer(layer, { fetchImpl, batchSize })]));
  return validateIngtGeography(Object.fromEntries(result), { requireCompleteCoverage });
}

async function main() {
  const outputPath = path.resolve(process.cwd(), process.argv[2] || "data/ingt-cartografia-2010-geography.json");
  const dataset = await fetchIngtGeography();
  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  await fs.writeFile(outputPath, `${JSON.stringify(dataset, null, 2)}\n`, "utf8");
  console.log(`INGT: ${dataset.coverage.islands.length} ilhas, ${dataset.coverage.municipalities} concelhos, ${dataset.coverage.parishes} freguesias e ${dataset.layers.places.count} nomes de zonas/lugares/bairros.`);
  console.log(`Ficheiro criado: ${outputPath}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
