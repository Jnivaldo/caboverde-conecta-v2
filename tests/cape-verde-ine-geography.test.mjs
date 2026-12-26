import test from "node:test";
import assert from "node:assert/strict";
import {
  INE_RGPH2021_GEOGRAPHY_SOURCES,
  normalizeIneZoneRecord,
  normalizeInePlaceRecord,
  buildIneGeographyIndex,
} from "../src/data/cape-verde-ine-geography.mjs";

test("a fonte geográfica oficial identifica as camadas de zonas e lugares do RGPH 2021", () => {
  assert.equal(INE_RGPH2021_GEOGRAPHY_SOURCES.censusYear, 2021);
  assert.ok(INE_RGPH2021_GEOGRAPHY_SOURCES.zones.layerUrl.endsWith("MapServer/0"));
  assert.ok(INE_RGPH2021_GEOGRAPHY_SOURCES.places.layerUrl.endsWith("MapServer/1"));
  assert.ok(INE_RGPH2021_GEOGRAPHY_SOURCES.places.fields.includes("NOME_LUGAR"));
});

test("normaliza registos ArcGIS sem aceitar hierarquias incompletas", () => {
  const zone = normalizeIneZoneRecord({ attributes: {
    COD_ZONA: 101, NOME_ZONA: "  Centro  ", ILHA: "Santiago",
    CONCELHO: "Praia", FREGUESIA: "Nossa Senhora da Graça",
  } });
  assert.deepEqual(zone, {
    zoneCode: 101, name: "Centro", island: "Santiago", municipality: "Praia",
    parish: "Nossa Senhora da Graça", source: "INE RGPH 2021",
  });
  assert.equal(normalizeIneZoneRecord({ COD_ZONA: 0, NOME_ZONA: "Sem código" }), null);
  assert.equal(normalizeInePlaceRecord({ COD_LUGAR: 1, NOME_LUGAR: "Sem hierarquia" }), null);
});

test("constrói índice hierárquico, elimina duplicados e preserva a freguesia", () => {
  const index = buildIneGeographyIndex({
    zones: [
      { COD_ZONA: 101, NOME_ZONA: "Centro", ILHA: "Santiago", CONCELHO: "Praia", FREGUESIA: "Nossa Senhora da Graça" },
      { COD_ZONA: 102, NOME_ZONA: "Achada", ILHA: "Santiago", CONCELHO: "Praia", FREGUESIA: "Nossa Senhora da Graça" },
    ],
    places: [
      { COD_ZONA: 101, NOME_ZONA: "Centro", COD_LUGAR: 501, NOME_LUGAR: "Plateau", ILHA: "Santiago", CONCELHO: "Praia", FREGUESIA: "Nossa Senhora da Graça" },
      { COD_ZONA: 101, NOME_ZONA: "Centro", COD_LUGAR: 501, NOME_LUGAR: "Plateau", ILHA: "Santiago", CONCELHO: "Praia", FREGUESIA: "Nossa Senhora da Graça" },
      { COD_ZONA: 102, NOME_ZONA: "Achada", COD_LUGAR: 502, NOME_LUGAR: "Achada Santo António", ILHA: "Santiago", CONCELHO: "Praia", FREGUESIA: "Nossa Senhora da Graça" },
    ],
  });
  assert.deepEqual(index.islands, ["Santiago"]);
  assert.deepEqual(index.municipalitiesByIsland.Santiago, ["Praia"]);
  assert.deepEqual(index.parishesByMunicipality["Santiago|Praia"], ["Nossa Senhora da Graça"]);
  assert.deepEqual(index.zonesByParish["Santiago|Praia|Nossa Senhora da Graça"], ["Achada", "Centro"]);
  assert.deepEqual(index.placesByParish["Santiago|Praia|Nossa Senhora da Graça"], ["Achada Santo António", "Plateau"]);
  assert.equal(index.places.length, 2);
});
