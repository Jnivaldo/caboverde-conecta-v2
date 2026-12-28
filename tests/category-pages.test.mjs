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
