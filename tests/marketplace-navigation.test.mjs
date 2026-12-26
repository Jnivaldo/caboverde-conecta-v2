import test from "node:test";
import assert from "node:assert/strict";
import { resolveCategorySelection, resolveIslandSelection } from "../src/lib/marketplace-navigation.mjs";

test("selecionar uma categoria substitui a categoria e limpa a subcategoria anterior", () => {
  assert.deepEqual(resolveCategorySelection("Imóveis"), { category: "Imóveis", subcategory: "" });
  assert.deepEqual(resolveCategorySelection(""), { category: "", subcategory: "" });
  assert.deepEqual(resolveCategorySelection(null), { category: "", subcategory: "" });
});

test("selecionar uma ilha limpa o concelho anterior", () => {
  assert.deepEqual(resolveIslandSelection("Santiago"), { island: "Santiago", municipality: "" });
  assert.deepEqual(resolveIslandSelection(""), { island: "", municipality: "" });
  assert.deepEqual(resolveIslandSelection(undefined), { island: "", municipality: "" });
});
