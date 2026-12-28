import test from "node:test";
import assert from "node:assert/strict";
import { getSeoMetadata } from "../src/lib/seo-metadata.mjs";

test("returns localized homepage metadata", () => {
  assert.match(getSeoMetadata("pt", "home").title, /Diretório e oportunidades/);
  assert.match(getSeoMetadata("en", "home").description, /Find accommodation/);
});
test("maps property, vehicle and service categories to specific titles", () => {
  assert.match(getSeoMetadata("pt", "home", "Imóveis").title, /Imóveis em Cabo Verde/);
  assert.match(getSeoMetadata("pt", "home", "Viaturas").title, /Viaturas em Cabo Verde/);
  assert.match(getSeoMetadata("pt", "home", "Serviços").title, /Serviços em Cabo Verde/);
});
test("uses selected subcategory as descriptive context", () => {
  const seo = getSeoMetadata("pt", "home", "Imóveis", "Apartamentos");
  assert.match(seo.title, /Apartamentos em Cabo Verde/);
  assert.match(seo.description, /Categoria: Apartamentos/);
});
test("uses section-specific metadata outside marketplace", () => {
  assert.match(getSeoMetadata("pt", "professional").title, /Diretório de profissionais/);
  assert.match(getSeoMetadata("pt", "careers").title, /Emprego/);
  assert.match(getSeoMetadata("pt", "stores").title, /Lojas/);
});
test("falls back safely for unknown language and category", () => {
  assert.match(getSeoMetadata("xx", "home", "unknown").title, /Diretório e oportunidades/);
});
