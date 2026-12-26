import test from "node:test";
import assert from "node:assert/strict";
import {
  MUNICIPALITIES_BY_ISLAND,
  NATIONAL_ISLANDS,
  NATIONAL_MUNICIPALITY_COUNT,
} from "../src/data/cape-verde-administrative.mjs";
import {
  FREGUESIAS_BY_MUNICIPALITY,
  NATIONAL_FREGUESIA_COUNT,
} from "../src/data/cape-verde-freguesias.mjs";

test("o diretório nacional contém as nove ilhas habitadas", () => {
  assert.equal(NATIONAL_ISLANDS.length, 9);
  assert.deepEqual(new Set(NATIONAL_ISLANDS), new Set([
    "Santo Antão", "São Vicente", "São Nicolau", "Sal", "Boa Vista",
    "Maio", "Santiago", "Fogo", "Brava",
  ]));
});

test("os filtros nacionais contêm os 22 concelhos oficiais", () => {
  assert.equal(NATIONAL_MUNICIPALITY_COUNT, 22);
  assert.equal(Object.values(MUNICIPALITIES_BY_ISLAND).flat().length, 22);
  assert.equal(MUNICIPALITIES_BY_ISLAND.Santiago.length, 9);
  assert.deepEqual(MUNICIPALITIES_BY_ISLAND.Santiago, [
    "Praia", "São Domingos", "Santa Catarina", "Santa Cruz", "São Miguel",
    "São Salvador do Mundo", "São Lourenço dos Órgãos",
    "Ribeira Grande de Santiago", "Tarrafal",
  ]);
});

test("Brava apresenta o concelho Brava; Nova Sintra é a sede, não o concelho", () => {
  assert.deepEqual(MUNICIPALITIES_BY_ISLAND.Brava, ["Brava"]);
});

test("as 32 freguesias estão associadas aos 22 concelhos corretos", () => {
  assert.equal(NATIONAL_FREGUESIA_COUNT, 32);
  assert.equal(
    Object.values(FREGUESIAS_BY_MUNICIPALITY).flatMap((municipalities) => Object.values(municipalities)).flat().length,
    32,
  );
  for (const [island, municipalities] of Object.entries(MUNICIPALITIES_BY_ISLAND)) {
    assert.deepEqual(
      Object.keys(FREGUESIAS_BY_MUNICIPALITY[island] ?? {}).sort(),
      [...municipalities].sort(),
      `A estrutura de freguesias deve cobrir todos os concelhos de ${island}`,
    );
  }
  assert.deepEqual(FREGUESIAS_BY_MUNICIPALITY.Brava.Brava, [
    "São João Baptista", "Nossa Senhora do Monte",
  ]);
  assert.deepEqual(FREGUESIAS_BY_MUNICIPALITY["São Nicolau"]["Tarrafal de São Nicolau"], [
    "São Francisco de Assis",
  ]);
});

test("nomes de cidades e localidades existentes continuam associados ao concelho correto", async () => {
  const { municipalityMatches } = await import("../src/data/cape-verde-administrative.mjs");
  assert.equal(municipalityMatches("São Vicente", "São Vicente", "Mindelo"), true);
  assert.equal(municipalityMatches("Sal", "Sal", "Espargos"), true);
  assert.equal(municipalityMatches("Boa Vista", "Boa Vista", "Sal Rei"), true);
  assert.equal(municipalityMatches("Santiago", "Santa Catarina", "Assomada"), true);
  assert.equal(municipalityMatches("Brava", "Brava", "Nova Sintra"), true);
  assert.equal(municipalityMatches("Santiago", "Praia", "Mindelo"), false);
});
