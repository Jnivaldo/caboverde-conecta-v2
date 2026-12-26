import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { auditExternalPropertyEntries, extractExternalPropertyEntries, runPropertyCatalogAudit } from "../scripts/property-catalog-audit.mjs";

test("extrai os registos imobiliários da fonte TSX sem executar o componente", () => {
  const source = `const externalPropertyEntries = [{ sourceRecordId: "x", name: "Casa", island: "Santiago", municipality: "Praia", location: "Praia", sourceUrl: "https://example.test/casa" }];`;
  const entries = extractExternalPropertyEntries(source);
  assert.equal(entries.length, 1);
  assert.equal(entries[0].name, "Casa");
});

test("assinala campos obrigatórios ausentes e IDs duplicados", () => {
  const issues = auditExternalPropertyEntries([
    { sourceRecordId: "dup", name: "Casa", island: "Santiago", municipality: "Praia", location: "Praia", sourceUrl: "https://example.test/a" },
    { sourceRecordId: "dup", name: "Terreno", island: "Santiago", municipality: "Praia", location: "", sourceUrl: "https://example.test/b" },
  ]);
  assert.ok(issues.some((issue) => issue.code === "duplicate_record_id" && issue.severity === "error"));
  assert.ok(issues.some((issue) => issue.code === "missing_required_field" && issue.field === "location"));
});

test("deteta URL repetido e conflito entre ilha declarada e URL da fonte", () => {
  const issues = auditExternalPropertyEntries([
    { sourceRecordId: "a", name: "Terreno A", island: "São Nicolau", municipality: "Ribeira Brava", location: "Ribeira Brava", sourceUrl: "https://imoveis.cv/property/terreno-praia-santiago" },
    { sourceRecordId: "b", name: "Terreno B", island: "São Nicolau", municipality: "Ribeira Brava", location: "Ribeira Brava", sourceUrl: "https://imoveis.cv/property/terreno-praia-santiago" },
  ]);
  assert.ok(issues.some((issue) => issue.code === "duplicate_source_url"));
  assert.ok(issues.some((issue) => issue.code === "source_url_location_mismatch" && issue.urlSuggestsIsland === "Santiago"));
});

test("o catálogo atual é analisável e todos os alertas são explicitamente classificados", () => {
  const source = fs.readFileSync("src/components/NationalDirectoryCore.tsx", "utf8");
  const result = runPropertyCatalogAudit(source);
  assert.ok(result.total > 0);
  assert.ok(result.issues.every((issue) => ["error", "warning"].includes(issue.severity)));
});
