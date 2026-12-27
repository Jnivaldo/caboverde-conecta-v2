import test from "node:test";
import assert from "node:assert/strict";
import {
  fetchIngtLayer,
  validateIngtGeography,
  INGT_LAYERS,
} from "../scripts/ingt-geography-import.mjs";

const response = (payload) => ({ ok: true, json: async () => payload });

test("consulta IDs e descarrega a camada INGT em lotes", async () => {
  const calls = [];
  const fetchImpl = async (url) => {
    const parsed = new URL(url);
    calls.push(parsed);
    if (parsed.searchParams.get("returnIdsOnly") === "true") return response({ objectIds: [1, 2, 3] });
    const ids = parsed.searchParams.get("objectIds").split(",").map(Number);
    return response({ features: ids.map((id) => ({ attributes: { OBJECTID: id } })) });
  };
  const features = await fetchIngtLayer(INGT_LAYERS.places, { fetchImpl, batchSize: 2 });
  assert.deepEqual(features.map((item) => item.attributes.OBJECTID), [1, 2, 3]);
  assert.equal(calls.length, 3);
  assert.equal(calls[1].searchParams.get("objectIds"), "1,2");
  assert.equal(calls[2].searchParams.get("objectIds"), "3");
});

test("normaliza zonas, lugares e bairros mantendo a hierarquia administrativa", () => {
  const feature = (attributes) => ({ attributes });
  const layers = {
    municipalities: [feature({ Nom_Ilha: "Boavista", Nom_Conc: "Boa Vista" })],
    parishes: [feature({ Nom_Ilha: "Boavista", Nom_Conc: "Boa Vista", Nom_Freg: "Santa Isabel" })],
    places: [feature({
      Nom_Ilha: "Boavista", Nom_Conc: "Boa Vista", Nom_Freg: "Santa Isabel",
      Nom_ZVC: "Sal Rei", Nom_LugBA: "Rabil", Cod_Conc: 51, Cod_Freg: 511,
    })],
    cityNeighborhoods: [],
    villageNeighborhoods: [],
  };
  const dataset = validateIngtGeography(layers, { requireCompleteCoverage: false });
  assert.equal(dataset.referenceYear, 2010);
  assert.equal(dataset.coverage.islands[0], "Boa Vista");
  assert.deepEqual(dataset.layers.places.features.map((item) => [item.kind, item.name]), [
    ["zona", "Sal Rei"],
    ["lugar-ou-bairro", "Rabil"],
  ]);
  assert.equal(dataset.layers.places.features[0].parish, "Santa Isabel");
});

test("rejeita camada de lugares vazia", () => {
  assert.throws(() => validateIngtGeography({
    municipalities: [{ attributes: { Nom_Ilha: "Brava", Nom_Conc: "Brava" } }],
    parishes: [{ attributes: { Nom_Freg: "São João Baptista" } }],
    places: [],
  }, { requireCompleteCoverage: false }), /Camada INGT vazia ou ausente: places/);
});

test("rejeita cobertura incompleta quando é exigida", () => {
  const feature = (attributes) => ({ attributes });
  assert.throws(() => validateIngtGeography({
    municipalities: [feature({ Nom_Ilha: "Brava", Nom_Conc: "Brava" })],
    parishes: [feature({ Nom_Freg: "São João Baptista" })],
    places: [feature({ Nom_Ilha: "Brava", Nom_Conc: "Brava", Nom_LugBA: "Furna" })],
  }), /Cobertura INGT incompleta/);
});
