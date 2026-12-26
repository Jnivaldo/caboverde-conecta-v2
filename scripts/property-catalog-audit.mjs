import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import ts from "typescript";

const ISLAND_ALIASES = [
  { island: "Santiago", tokens: ["santiago", "praia", "assomada", "tarrafal-santiago", "sao-domingos"] },
  { island: "São Vicente", tokens: ["sao-vicente", "mindelo", "baia-das-gatas", "sao-pedro"] },
  { island: "São Nicolau", tokens: ["sao-nicolau", "ribeira-brava", "tarrafal-sao-nicolau"] },
  { island: "Sal", tokens: ["ilha-do-sal", "espargos", "santa-maria-sal"] },
  { island: "Boa Vista", tokens: ["boa-vista", "sal-rei"] },
  { island: "Santo Antão", tokens: ["santo-antao", "porto-novo", "ribeira-grande-santo-antao"] },
  { island: "Fogo", tokens: ["ilha-do-fogo", "sao-filipe", "cha-das-caldeiras"] },
  { island: "Maio", tokens: ["ilha-do-maio", "porto-ingles"] },
  { island: "Brava", tokens: ["ilha-brava", "nova-sintra"] },
];

const normalize = (value) => String(value ?? "")
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");

function literalValue(node) {
  if (!node) return "";
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  return "";
}

export function extractExternalPropertyEntries(sourceText) {
  const source = ts.createSourceFile("NationalDirectoryCore.tsx", sourceText, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  let entriesNode;
  const visit = (node) => {
    if (ts.isVariableDeclaration(node) && node.name.getText(source) === "externalPropertyEntries") {
      entriesNode = node.initializer;
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  if (!entriesNode || !ts.isArrayLiteralExpression(entriesNode)) {
    throw new Error("Não foi possível localizar o catálogo externalPropertyEntries como array literal.");
  }
  return entriesNode.elements.filter(ts.isObjectLiteralExpression).map((object) => {
    const entry = {};
    for (const property of object.properties) {
      if (!ts.isPropertyAssignment(property)) continue;
      const key = property.name && (ts.isIdentifier(property.name) || ts.isStringLiteral(property.name))
        ? property.name.text : "";
      if (key) entry[key] = literalValue(property.initializer);
    }
    return entry;
  });
}

export function auditExternalPropertyEntries(entries) {
  const issues = [];
  const ids = new Map();
  const urls = new Map();

  entries.forEach((entry, index) => {
    const label = entry.sourceRecordId || entry.name || `registo #${index + 1}`;
    for (const field of ["sourceRecordId", "name", "island", "municipality", "location", "sourceUrl"]) {
      if (!String(entry[field] ?? "").trim()) {
        issues.push({ severity: "error", code: "missing_required_field", record: label, field });
      }
    }

    if (entry.sourceRecordId) {
      if (ids.has(entry.sourceRecordId)) {
        issues.push({ severity: "error", code: "duplicate_record_id", record: label, previous: ids.get(entry.sourceRecordId) });
      } else ids.set(entry.sourceRecordId, label);
    }

    if (entry.sourceUrl) {
      if (urls.has(entry.sourceUrl)) {
        issues.push({ severity: "warning", code: "duplicate_source_url", record: label, previous: urls.get(entry.sourceUrl), url: entry.sourceUrl });
      } else urls.set(entry.sourceUrl, label);
    }

    const url = normalize(entry.sourceUrl);
    const declaredIsland = normalize(entry.island);
    const urlIsland = ISLAND_ALIASES.find(({ island, tokens }) =>
      tokens.some((token) => url.includes(normalize(token))) && normalize(island) !== declaredIsland
    );
    if (urlIsland) {
      issues.push({
        severity: "warning",
        code: "source_url_location_mismatch",
        record: label,
        declaredIsland: entry.island,
        urlSuggestsIsland: urlIsland.island,
        url: entry.sourceUrl,
      });
    }
  });

  return issues;
}

export function runPropertyCatalogAudit(sourceText) {
  const entries = extractExternalPropertyEntries(sourceText);
  return { total: entries.length, issues: auditExternalPropertyEntries(entries) };
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  const sourcePath = path.resolve(process.cwd(), "src/components/NationalDirectoryCore.tsx");
  const result = runPropertyCatalogAudit(fs.readFileSync(sourcePath, "utf8"));
  const errors = result.issues.filter((issue) => issue.severity === "error");
  console.log(`Auditoria do catálogo imobiliário: ${result.total} registos`);
  console.log(`Erros estruturais: ${errors.length} · Alertas para revisão humana: ${result.issues.length - errors.length}`);
  for (const issue of result.issues) {
    console.log(`[${issue.severity.toUpperCase()}] ${issue.code} · ${issue.record}${issue.field ? ` · campo: ${issue.field}` : ""}${issue.urlSuggestsIsland ? ` · ilha declarada: ${issue.declaredIsland}; URL sugere: ${issue.urlSuggestsIsland}` : ""}`);
  }
  if (errors.length) process.exitCode = 1;
}
