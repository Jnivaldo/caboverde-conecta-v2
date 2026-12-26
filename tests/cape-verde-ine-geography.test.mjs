import test from "node:test";
import assert from "node:assert/strict";
import {
  INE_RGPH2021_GEOGRAPHY_SOURCES,
  normalizeIneZoneRecord,
  normalizeInePlaceRecord,
  buildIneGeographyIndex,
} from "../src/data/cape-verde-ine-geography.mjs";

test("a fonte geográfica oficial identifica as camadas e os códigos administrativos do RGPH 2021", () => {
  assert.equal(INE_RGPH2021_GEOGRAPHY_SOURCES.censusYear, 2021);
  assert.ok(INE_RGPH2021_GEOGRAPHY_SOURCES.zones.layerUrl.endsWith("MapServer/0"));
  assert.ok(INE_RGPH2021_GEOGRAPHY_SOURCES.places.layerUrl.endsWith("MapServer/1"));
  assert.ok(INE_RGPH2021_GEOGRAPHY_SOURCES.places.fields.includes("NOME_LUGAR"));
  assert.ok(INE_RGPH2021_GEOGRAPHY_SOURCES.places.fields.includes("COD_FREGUESIA"));
});

test("normaliza registos ArcGIS, espaços e códigos sem aceitar hierarquias incompletas", () => {
  const zone = normalizeIneZoneRecord({ attributes: {
    COD_ZONA: 101, NOME_ZONA: "  Centro   da   Praia  ", ILHA: "Santiago",
    COD_ILHA: 8, CONCELHO: "Praia", COD_CONCELHO: 81,
    FREGUESIA: "Nossa Senhora da Graça", COD_FREGUESIA: 811,
  } });
  assert.deepEqual(zone, {
    zoneCode: 101, name: "Centro da Praia", island: "Santiago", islandCode: 8,
    municipality: "Praia", municipalityCode: 81,
    parish: "Nossa Senhora da Graça", parishCode: 811, source: "INE RGPH 2021",
  });
  assert.equal(normalizeIneZoneRecord({ COD_ZONA: 0, NOME_ZONA: "Sem código" }), null);
  assert.equal(normalizeInePlaceRecord({ COD_LUGAR: 1, NOME_LUGAR: "Sem hierarquia" }), null);
  assert.equal(normalizeIneZoneRecord({ COD_ZONA: null, NOME_ZONA: "Sem código" }), null);
});

test("constrói índice hierárquico, elimina duplicados e preserva freguesias sem lugares", () => {
  const index = buildIneGeographyIndex({
    zones: [
      { COD_ZONA: 101, NOME_ZONA: "Centro", ILHA: "Santiago", CONCELHO: "Praia", FREGUESIA: "Nossa Senhora da Graça" },
      { COD_ZONA: 102, NOME_ZONA: "Achada", ILHA: "Santiago", CONCELHO: "Praia", FREGUESIA: "Nossa Senhora da Graça" },
      { COD_ZONA: 103, NOME_ZONA: "Zona isolada", ILHA: "Santiago", CONCELHO: "Praia", FREGUESIA: "São João Baptista" },
    ],
    places: [
      { COD_ZONA: 101, NOME_ZONA: "Centro", COD_LUGAR: 501, NOME_LUGAR: "Plateau", ILHA: "Santiago", CONCELHO: "Praia", FREGUESIA: "Nossa Senhora da Graça" },
      { COD_ZONA: 101, NOME_ZONA: "Centro", COD_LUGAR: 501, NOME_LUGAR: "Plateau", ILHA: "Santiago", CONCELHO: "Praia", FREGUESIA: "Nossa Senhora da Graça" },
      { COD_ZONA: 102, NOME_ZONA: "Achada", COD_LUGAR: 502, NOME_LUGAR: "Achada Santo António", ILHA: "Santiago", CONCELHO: "Praia", FREGUESIA: "Nossa Senhora da Graça" },
    ],
  });
  assert.deepEqual(index.islands, ["Santiago"]);
  assert.deepEqual(index.municipalitiesByIsland.Santiago, ["Praia"]);
  assert.deepEqual(index.parishesByMunicipality["Santiago|Praia"], ["Nossa Senhora da Graça", "São João Baptista"]);
  assert.deepEqual(index.zonesByParish["Santiago|Praia|Nossa Senhora da Graça"], ["Achada", "Centro"]);
  assert.deepEqual(index.placesByParish["Santiago|Praia|Nossa Senhora da Graça"], ["Achada Santo António", "Plateau"]);
  assert.equal(index.places.length, 2);
  assert.equal(index.zonesByCode["101"].name, "Centro");
});
