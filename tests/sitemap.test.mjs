import test from "node:test";
import assert from "node:assert/strict";
import { buildSitemapXml } from "../src/lib/sitemap.mjs";

test("includes the homepage and public professional directory", () => {
  const xml = buildSitemapXml();
  assert.match(xml, /https:\/\/www\.caboverdeconecta\.com\//);
  assert.match(xml, /https:\/\/www\.caboverdeconecta\.com\/profissional/);
});

test("includes active professional profile URLs and last modified dates", () => {
  const xml = buildSitemapXml({
    professionalPages: [
      { slug: "eletricista-tarrafal", updated_at: "2026-12-20T10:00:00.000Z" },
    ],
  });
  assert.match(xml, /\/profissional\/eletricista-tarrafal/);
  assert.match(xml, /<lastmod>2026-12-20T10:00:00.000Z<\/lastmod>/);
});

test("encodes dynamic slugs and listing IDs and escapes XML", () => {
  const xml = buildSitemapXml({
    professionalPages: [{ slug: "serviços & obras" }],
    listings: [{ id: "anuncio/123&x" }],
  });
  assert.match(xml, /servi%C3%A7os%20%26%20obras/);
  assert.match(xml, /anuncio%2F123%26x/);
  assert.match(xml, /&amp;/);
});

test("ignores invalid records and does not emit duplicate URLs", () => {
  const xml = buildSitemapXml({
    professionalPages: [{ slug: "" }, { slug: "perfil" }, { slug: "perfil" }],
    listings: [{ id: "" }, { id: "abc" }, { id: "abc" }],
  });
  assert.equal((xml.match(/\/profissional\/perfil/g) || []).length, 1);
  assert.equal((xml.match(/\/anuncio\/abc/g) || []).length, 1);
});
