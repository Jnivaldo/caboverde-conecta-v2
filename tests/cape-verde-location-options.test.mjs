import test from "node:test";
import assert from "node:assert/strict";
import { MUNICIPALITIES_BY_ISLAND, MUNICIPALITY_ALIASES_BY_ISLAND } from "../src/data/cape-verde-administrative.mjs";
import { LEGACY_SUBMISSION_LOCATIONS_BY_ISLAND } from "../src/data/cape-verde-location-options.mjs";

const optionsByIsland = Object.fromEntries(
  Object.entries(MUNICIPALITIES_BY_ISLAND).map(([island, municipalities]) => [
    island,
    Array.from(new Set([
      ...municipalities,
      ...Object.values(MUNICIPALITY_ALIASES_BY_ISLAND[island] ?? {}).flat(),
      ...(LEGACY_SUBMISSION_LOCATIONS_BY_ISLAND[island] ?? []),
    ])),
  ]),
);

test("formulários de anúncios oferecem os 22 concelhos oficiais", () => {
  assert.equal(Object.values(MUNICIPALITIES_BY_ISLAND).flat().length, 22);
  for (const [island, municipalities] of Object.entries(MUNICIPALITIES_BY_ISLAND)) {
    for (const municipality of municipalities) {
      assert.ok(optionsByIsland[island].includes(municipality), municipality);
    }
  }
});

test("localidades antigas e sedes continuam selecionáveis sem substituir concelhos", () => {
  assert.ok(optionsByIsland.Santiago.includes("Assomada"));
  assert.ok(optionsByIsland["São Vicente"].includes("Mindelo"));
  assert.ok(optionsByIsland.Sal.includes("Santa Maria"));
  assert.ok(optionsByIsland["Boa Vista"].includes("Sal Rei"));
  assert.ok(optionsByIsland.Brava.includes("Nova Sintra"));
  assert.deepEqual(MUNICIPALITIES_BY_ISLAND.Brava, ["Brava"]);
});
