import test from "node:test";
import assert from "node:assert/strict";
import { MUNICIPALITIES_BY_ISLAND, NATIONAL_ISLANDS, NATIONAL_MUNICIPALITY_COUNT } from "../src/data/cape-verde-administrative.mjs";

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
