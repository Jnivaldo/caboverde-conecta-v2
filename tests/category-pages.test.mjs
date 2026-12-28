import test from "node:test";
import assert from "node:assert/strict";
import { CATEGORY_PAGES, getCategoryPage } from "../src/lib/category-pages.mjs";
import { buildSitemapXml } from "../src/lib/sitemap.mjs";

test("the five national directory categories have stable public routes", () => {
  assert.deepEqual(CATEGORY_PAGES.map((page) => page.slug), [
    "alojamentos", "restaurantes", "transportes", "construcao", "imoveis",
  ]);
  for (const page of CATEGORY_PAGES) {
    assert.equal(page.path, `/${page.slug}`);
    assert.ok(page.title.includes("CaboVerde Conecta"));
    assert.ok(page.description.length > 80);
    assert.equal(getCategoryPage(page.slug), page);
  }
});

test("category lookup rejects unknown slugs", () => {
  assert.equal(getCategoryPage("nao-existe"), null);
});

test("the sitemap includes each of the five category landing pages", () => {
  const xml = buildSitemapXml();
  for (const page of CATEGORY_PAGES) {
    assert.ok(xml.includes(`https://www.caboverdeconecta.com${page.path}`));
  }
});

test("category paths resolve to the same directory filters used by the UI", async () => {
  const { getCategoryKindFromPath } = await import("../src/lib/category-pages.mjs");
  const expected = {
    alojamentos: "accommodation",
    restaurantes: "restaurant",
    transportes: "transport",
    construcao: "construction",
    imoveis: "property",
  };
  for (const [slug, kind] of Object.entries(expected)) {
    assert.equal(getCategoryKindFromPath(`/${slug}`), kind);
    assert.equal(getCategoryKindFromPath(`/${slug}/`), kind);
  }
  assert.equal(getCategoryKindFromPath("/"), null);
  assert.equal(getCategoryKindFromPath("/categoria-inexistente"), null);
});

test("the national location filters retain every island and all 22 municipalities", async () => {
  const { MUNICIPALITIES_BY_ISLAND, NATIONAL_ISLANDS, NATIONAL_MUNICIPALITY_COUNT, municipalityMatches } =
    await import("../src/data/cape-verde-administrative.mjs");
  assert.equal(NATIONAL_ISLANDS.length, 9);
  assert.ok(NATIONAL_ISLANDS.includes("Brava"));
  assert.equal(NATIONAL_MUNICIPALITY_COUNT, 22);
  assert.deepEqual(MUNICIPALITIES_BY_ISLAND.Brava, ["Brava"]);
  assert.ok(municipalityMatches("Santiago", "Praia", "Praia"));
  assert.ok(municipalityMatches("Santiago", "Santa Catarina", "Assomada"));
  assert.ok(municipalityMatches("Brava", "Brava", "Nova Sintra"));
  assert.ok(municipalityMatches("São Vicente", "São Vicente", "Mindelo"));
  assert.equal(municipalityMatches("Brava", "Brava", "Praia"), false);
});


test("directory location filters always offer all nine islands and the correct municipality options", async () => {
  const { getNationalIslandOptions, getMunicipalityOptions } = await import("../src/data/cape-verde-administrative.mjs");
  const islands = getNationalIslandOptions(["Ilha adicional"]);
  assert.equal(islands.length, 10);
  assert.ok(islands.includes("Brava"));
  assert.ok(islands.includes("Ilha adicional"));
  assert.deepEqual(getMunicipalityOptions("Brava"), ["Brava"]);
  assert.ok(getMunicipalityOptions("Santiago").includes("Santa Catarina"));
  assert.ok(getMunicipalityOptions("Santiago").includes("Praia"));
  assert.ok(!getMunicipalityOptions("Brava").includes("Praia"));
  assert.equal(getMunicipalityOptions("").length, 22);
});
