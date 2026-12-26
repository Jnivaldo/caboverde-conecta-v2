import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const GEO_FIELDS = {
  zones: "OBJECTID,COD_ZONA,NOME_ZONA,ILHA,COD_ILHA,CONCELHO,COD_CONCELHO,FREGUESIA,COD_FREGUESIA",
  places: "OBJECTID,COD_ZONA,NOME_ZONA,COD_LUGAR,NOME_LUGAR,ILHA,COD_ILHA,CONCELHO,COD_CONCELHO,FREGUESIA,COD_FREGUESIA",
};

export const INE_ARCGIS_SOURCES = [
  {
    name: "INECV_GEODATA por concelho",
    zones: "https://webgis10.ine.cv/arcgisinecv/rest/services/INECV_GEODATA/RGPH2021_INDICADORES_GERAIS_CONCELHO/MapServer/0",
    places: "https://webgis10.ine.cv/arcgisinecv/rest/services/INECV_GEODATA/RGPH2021_INDICADORES_GERAIS_CONCELHO/MapServer/1",
  },
  {
    name: "BASE_LAYERS_RGPH2021 FeatureServer",
    zones: "https://webgis10.ine.cv/arcgisinecv/rest/services/BASE_LAYERS_RGPH2021/INDICADORES_2010_2021_CONCELHO_RGPH2021/FeatureServer/0",
    places: "https://webgis10.ine.cv/arcgisinecv/rest/services/BASE_LAYERS_RGPH2021/INDICADORES_2010_2021_CONCELHO_RGPH2021/FeatureServer/1",
  },
];

export const INE_ARCGIS_LAYERS = {
  zones: { name: "ZONAS", url: INE_ARCGIS_SOURCES[0].zones, fields: GEO_FIELDS.zones },
  places: { name: "LUGARES", url: INE_ARCGIS_SOURCES[0].places, fields: GEO_FIELDS.places },
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function describeFetchError(error) {
  const details = [];
  let current = error;
  while (current && details.length < 4) {
    const message = current.message || String(current);
    const code = current.code ? ` [${current.code}]` : "";
    details.push(message + code);
    current = current.cause;
  }
  return details.join(" <- ");
}

async function fetchWithRetry(url, { fetchImpl, layerName, attempts = 3, timeoutMs = 25000 }) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      return await fetchImpl(url, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(timeoutMs) });
    } catch (error) {
      lastError = error;
      console.error(`Falha de ligação ao INE (${layerName}), tentativa ${attempt}/${attempts}: ${describeFetchError(error)}`);
      if (attempt < attempts) await sleep(attempt * 2000);
    }
  }
  throw new Error(`Não foi possível ligar ao serviço ArcGIS do INE para ${layerName} após ${attempts} tentativas: ${describeFetchError(lastError)}`);
}

export async function fetchArcGisLayer(layer, { fetchImpl = fetch, pageSize = 1000 } = {}) {
  if (!layer?.url || !layer?.fields) throw new TypeError("A camada ArcGIS precisa de url e fields.");
  if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > 1000) {
    throw new RangeError("pageSize deve ser um inteiro entre 1 e 1000.");
  }

  const features = [];
  let offset = 0;
  while (true) {
    const url = new URL(`${layer.url.replace(/\/$/, "")}/query`);
    url.search = new URLSearchParams({
      where: "1=1",
      outFields: layer.fields,
      returnGeometry: "false",
      orderByFields: "OBJECTID ASC",
      resultOffset: String(offset),
      resultRecordCount: String(pageSize),
      f: "json",
    }).toString();

    const response = await fetchWithRetry(url, { fetchImpl, layerName: layer.name });
    if (!response.ok) throw new Error(`INE ArcGIS HTTP ${response.status} na camada ${layer.name} (offset ${offset}).`);
    const payload = await response.json();
    if (payload?.error) {
      throw new Error(`INE ArcGIS ${layer.name}: ${payload.error.message || "erro desconhecido"}`);
    }
    if (!Array.isArray(payload?.features)) {
      throw new Error(`Resposta inválida do INE na camada ${layer.name}: falta a lista features.`);
    }

    features.push(...payload.features);
    const received = payload.features.length;
    if (received === 0 || (!payload.exceededTransferLimit && received < pageSize)) break;
    offset += received;
  }
  return features;
}

export async function fetchIneGeography({ fetchImpl = fetch, pageSize = 1000 } = {}) {
  const failures = [];
  for (const source of INE_ARCGIS_SOURCES) {
    const zonesLayer = { name: "ZONAS", url: source.zones, fields: GEO_FIELDS.zones };
    const placesLayer = { name: "LUGARES", url: source.places, fields: GEO_FIELDS.places };
    try {
      const [zones, places] = await Promise.all([
        fetchArcGisLayer(zonesLayer, { fetchImpl, pageSize }),
        fetchArcGisLayer(placesLayer, { fetchImpl, pageSize }),
      ]);
      if (zones.length === 0 || places.length === 0) {
        throw new Error("A fonte devolveu uma camada vazia; não será aceite como conjunto geográfico completo.");
      }
      const required = ["ILHA", "COD_ILHA", "CONCELHO", "COD_CONCELHO", "FREGUESIA", "COD_FREGUESIA"];
      for (const [layerName, features] of [["ZONAS", zones], ["LUGARES", places]]) {
        const sample = features[0]?.attributes || {};
        const missing = required.filter((field) => !(field in sample));
        if (missing.length) throw new Error(`A camada ${layerName} não contém os campos administrativos: ${missing.join(", ")}`);
      }
      return {
        institution: "Instituto Nacional de Estatística de Cabo Verde",
        censusYear: 2021,
        retrievedAt: new Date().toISOString(),
        source: `INE RGPH 2021 ArcGIS REST — ${source.name}`,
        layers: {
          zones: { name: "ZONAS", sourceUrl: source.zones, count: zones.length, features: zones },
          places: { name: "LUGARES", sourceUrl: source.places, count: places.length, features: places },
        },
      };
    } catch (error) {
      failures.push(`${source.name}: ${error.message}`);
      console.error(`Fonte INE indisponível ou incompleta: ${source.name}: ${error.message}`);
    }
  }
  throw new Error(`Nenhuma fonte oficial INE RGPH 2021 passou a validação. ${failures.join(" | ")}`);
}

async function main() {
  const outputPath = path.resolve(process.cwd(), process.argv[2] || "data/ine-rgph-2021-geography.json");
  const dataset = await fetchIneGeography();
  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  await fs.writeFile(outputPath, `${JSON.stringify(dataset, null, 2)}\n`, "utf8");
  console.log(`INE RGPH 2021: ${dataset.layers.zones.count} zonas e ${dataset.layers.places.count} lugares.`);
  console.log(`Ficheiro criado: ${outputPath}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
