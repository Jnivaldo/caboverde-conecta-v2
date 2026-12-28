import test from "node:test";
import assert from "node:assert/strict";
import { getSeoMetadata } from "../src/lib/seo-metadata.mjs";

test("returns localized homepage metadata without the retired slogan", () => {
  const pt = getSeoMetadata("pt", "home");
  assert.match(pt.title, /Empresas, serviços e anúncios em Cabo Verde/);
  assert.doesNotMatch(pt.title, /mercado digital/);
  assert.match(pt.description, /alojamentos, restaurantes, transportes, construção e imóveis/i);
  assert.match(getSeoMetadata("en", "home").description, /accommodation, restaurants, transport/i);
});

test("maps the five national directory categories to specific search titles", () => {
  assert.match(getSeoMetadata("pt", "home", "Alojamentos").title, /Alojamentos em Cabo Verde/);
  assert.match(getSeoMetadata("pt", "home", "Restaurantes").title, /Restaurantes em Cabo Verde/);
  assert.match(getSeoMetadata("pt", "home", "Transportes").title, /Transportes em Cabo Verde/);
  assert.match(getSeoMetadata("pt", "home", "Construção").title, /Construção e profissionais em Cabo Verde/);
  assert.match(getSeoMetadata("pt", "home", "Imóveis").title, /Imóveis em Cabo Verde/);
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
  assert.match(getSeoMetadata("xx", "home", "unknown").title, /Empresas, serviços e anúncios/);
});
