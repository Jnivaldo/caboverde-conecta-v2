import test from "node:test";
import assert from "node:assert/strict";
import { getActiveVacancies } from "../src/lib/opportunity-feed.mjs";

test("keeps only published vacancies that have not expired", () => {
  const now = Date.parse("2026-12-28T12:00:00.000Z");
  const result = getActiveVacancies([
    { id: "active", status: "published", expires_at: "2026-12-29T00:00:00.000Z", created_at: "2026-12-27T10:00:00.000Z" },
    { id: "expired", status: "published", expires_at: "2026-12-27T00:00:00.000Z", created_at: "2026-12-27T11:00:00.000Z" },
    { id: "draft", status: "draft", expires_at: null, created_at: "2026-12-28T09:00:00.000Z" },
    { id: "no-expiry", status: "published", expires_at: null, created_at: "2026-12-26T10:00:00.000Z" },
  ], now);
  assert.deepEqual(result.map((item) => item.id), ["active", "no-expiry"]);
});

test("sorts newest first and caps the homepage feed", () => {
  const vacancies = Array.from({ length: 8 }, (_, index) => ({
    id: String(index),
    status: "published",
    expires_at: null,
    created_at: new Date(Date.parse("2026-12-20T00:00:00.000Z") + index * 1000).toISOString(),
  }));
  const result = getActiveVacancies(vacancies, Date.parse("2026-12-28T00:00:00.000Z"));
  assert.equal(result.length, 6);
  assert.equal(result[0].id, "7");
  assert.equal(result[5].id, "2");
});
