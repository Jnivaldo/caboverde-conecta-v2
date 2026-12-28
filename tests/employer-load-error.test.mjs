import test from "node:test";
import assert from "node:assert/strict";
import { getEmployerLoadError } from "../src/lib/employer-load-error.mjs";

test("identifies a genuinely missing table or schema cache entry", () => {
  assert.equal(getEmployerLoadError({ code: "42P01" }).kind, "schema");
  assert.equal(getEmployerLoadError({ code: "PGRST205", message: "schema cache" }).kind, "schema");
});

test("does not describe permission failures as missing database structure", () => {
  const result = getEmployerLoadError({ code: "42501", message: "permission denied for table employer_companies" });
  assert.equal(result.kind, "permission");
  assert.match(result.message, /recusou o acesso/);
});

test("uses a neutral retry message for connection and unknown errors", () => {
  const result = getEmployerLoadError({ code: "FETCH_ERROR", message: "Failed to fetch" });
  assert.equal(result.kind, "connection");
  assert.match(result.message, /tente novamente/);
});
