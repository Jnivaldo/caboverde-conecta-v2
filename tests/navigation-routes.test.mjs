import test from "node:test";
import assert from "node:assert/strict";
import { resolveInitialTab, parseListingId, parseProfessionalSlug, isProfessionalPath, isDeliveryRoutesPath } from "../src/lib/route-state.mjs";

test("links diretos resolvem a página inicial, profissionais e carreiras", () => {
  assert.equal(resolveInitialTab("/", ""), "home");
  assert.equal(resolveInitialTab("/profissional", ""), "professional");
  assert.equal(resolveInitialTab("/profissional/minha-empresa", ""), "professional");
  assert.equal(resolveInitialTab("/", "?cv=1"), "careers");
  assert.equal(resolveInitialTab("/outra-rota", ""), "home");
});

test("IDs de anúncios são descodificados e rotas inválidas são ignoradas", () => {
  assert.equal(parseListingId("/anuncio/casa-t2"), "casa-t2");
  assert.equal(parseListingId("/anuncio/id%20com%20espaco/"), "id com espaco");
  assert.equal(parseListingId("/anuncio/%E0%A4%A"), "%E0%A4%A");
  assert.equal(parseListingId("/anuncios/casa"), null);
  assert.equal(parseListingId("/anuncio/"), null);
});

test("slugs profissionais são descodificados sem aceitar rotas incompletas", () => {
  assert.equal(parseProfessionalSlug("/profissional/eletricista-praia"), "eletricista-praia");
  assert.equal(parseProfessionalSlug("/profissional/empresa%20local/"), "empresa local");
  assert.equal(parseProfessionalSlug("/profissional"), null);
  assert.equal(parseProfessionalSlug("/profissional/a/b"), null);
});

test("classifica rotas profissionais e encomendas sem confundir prefixos", () => {
  assert.equal(isProfessionalPath("/profissional"), true);
  assert.equal(isProfessionalPath("/profissional/slug"), true);
  assert.equal(isProfessionalPath("/profissionais"), false);
  assert.equal(isDeliveryRoutesPath("/encomendas-rotas"), true);
  assert.equal(isDeliveryRoutesPath("/encomendas-rotas/"), false);
});
