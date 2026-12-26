import test from "node:test";
import assert from "node:assert/strict";
import { fetchArcGisLayer, fetchIneGeography, INE_ARCGIS_LAYERS, INE_ARCGIS_SOURCES } from "../scripts/ine-geography-import.mjs";

const response = (features, extra = {}) => ({
  ok: true,
  json: async () => ({ features, ...extra }),
});

test("descarrega todas as páginas ArcGIS sem exceder o limite de 1000", async () => {
  const calls = [];
  const fetchImpl = async (url) => {
    const parsed = new URL(url);
    calls.push(parsed);
    const offset = Number(parsed.searchParams.get("resultOffset"));
    return response(offset === 0 ? [{ attributes: { OBJECTID: 1 } }, { attributes: { OBJECTID: 2 } }] : []);
  };
  const features = await fetchArcGisLayer(INE_ARCGIS_LAYERS.places, { fetchImpl, pageSize: 2 });
  assert.equal(features.length, 2);
  assert.equal(calls.length, 2);
  assert.equal(calls[0].searchParams.get("where"), "1=1");
  assert.equal(calls[0].searchParams.get("returnGeometry"), "false");
  assert.equal(calls[1].searchParams.get("resultOffset"), "2");
});

test("continua a paginação quando o serviço indica exceededTransferLimit", async () => {
  const offsets = [];
  const fetchImpl = async (url) => {
    const offset = Number(new URL(url).searchParams.get("resultOffset"));
    offsets.push(offset);
    if (offset === 0) return response([{ attributes: { OBJECTID: 1 } }, { attributes: { OBJECTID: 2 } }], { exceededTransferLimit: true });
    return response([{ attributes: { OBJECTID: 3 } }]);
  };
  const features = await fetchArcGisLayer(INE_ARCGIS_LAYERS.zones, { fetchImpl, pageSize: 2 });
  assert.deepEqual(offsets, [0, 2]);
  assert.equal(features.length, 3);
});

test("interrompe com erro claro quando o INE devolve erro ArcGIS", async () => {
  const fetchImpl = async () => ({ ok: true, json: async () => ({ error: { message: "Serviço temporariamente indisponível" } }) });
  await assert.rejects(
    fetchArcGisLayer(INE_ARCGIS_LAYERS.zones, { fetchImpl }),
    /Serviço temporariamente indisponível/,
  );
});

test("reúne as camadas ZONAS e LUGARES num único pacote com metadados", async () => {
  const fetchImpl = async (url) => {
    const layerUrl = new URL(url).pathname;
    const objectId = layerUrl.includes("/MapServer/0/query") ? 10 : 20;
    return response([{ attributes: {
      OBJECTID: objectId, ILHA: "Brava", COD_ILHA: 9, CONCELHO: "Brava",
      COD_CONCELHO: 91, FREGUESIA: "Brava", COD_FREGUESIA: 911,
    } }]);
  };
  const dataset = await fetchIneGeography({ fetchImpl, pageSize: 10 });
  assert.equal(dataset.censusYear, 2021);
  assert.equal(dataset.layers.zones.count, 1);
  assert.equal(dataset.layers.places.count, 1);
  assert.equal(dataset.layers.zones.features[0].attributes.OBJECTID, 10);
  assert.equal(dataset.layers.places.features[0].attributes.OBJECTID, 20);
});


test("usa a segunda fonte oficial quando a primeira não responde e valida a hierarquia administrativa", async () => {
  const fields = {
    OBJECTID: 1, ILHA: "Brava", COD_ILHA: 9, CONCELHO: "Brava",
    COD_CONCELHO: 91, FREGUESIA: "Nossa Senhora do Monte", COD_FREGUESIA: 911,
  };
  const used = new Set();
  const fetchImpl = async (url) => {
    const parsed = new URL(url);
    const isFallback = parsed.pathname.includes("BASE_LAYERS_RGPH2021");
    if (!isFallback) return { ok: false, status: 503 };
    used.add(isFallback ? "fallback" : "primary");
    return response([{ attributes: { ...fields, ...(parsed.pathname.endsWith("/0/query") ? { COD_ZONA: 1, NOME_ZONA: "Vila Nova" } : { COD_ZONA: 1, NOME_ZONA: "Vila Nova", COD_LUGAR: 2, NOME_LUGAR: "Furna" }) } }]);
  };
  const dataset = await fetchIneGeography({ fetchImpl, pageSize: 10 });
  assert.equal(dataset.layers.zones.count, 1);
  assert.equal(dataset.layers.places.count, 1);
  assert.match(dataset.source, /BASE_LAYERS_RGPH2021/);
  assert.deepEqual([...used], ["fallback"]);
  assert.equal(dataset.layers.places.features[0].attributes.FREGUESIA, "Nossa Senhora do Monte");
});

test("rejeita fonte alternativa sem códigos de freguesia", async () => {
  const fetchImpl = async (url) => {
    const parsed = new URL(url);
    const isPlaces = parsed.pathname.endsWith("/1/query");
    const attributes = { OBJECTID: 1, ILHA: "Brava", COD_ILHA: 9, CONCELHO: "Brava", COD_CONCELHO: 91 };
    return response([{ attributes: isPlaces ? { ...attributes, COD_ZONA: 1, NOME_ZONA: "Centro", COD_LUGAR: 2, NOME_LUGAR: "Furna" } : { ...attributes, FREGUESIA: "Brava", COD_FREGUESIA: 911, COD_ZONA: 1, NOME_ZONA: "Centro" } }]);
  };
  await assert.rejects(fetchIneGeography({ fetchImpl, pageSize: 10 }), /Nenhuma fonte oficial INE RGPH 2021 passou a validação/);
});
