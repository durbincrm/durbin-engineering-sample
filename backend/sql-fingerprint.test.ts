import { describe, expect, it } from "vitest";
import { fingerprintSql } from "./sql-fingerprint.js";

const fp = (sql: string) => fingerprintSql(sql).fingerprint;
const norm = (sql: string) => fingerprintSql(sql).normalized;

describe("fingerprintSql", () => {
  it("returns a short stable hexadecimal hash", () => {
    expect(fp("SELECT 1")).toMatch(/^[0-9a-f]{16}$/);
    expect(fp("SELECT * FROM records WHERE id = $1")).toBe(
      fp("SELECT * FROM records WHERE id = $1"),
    );
  });

  it("groups statements that differ only by literals", () => {
    expect(fp("SELECT * FROM records WHERE name = 'Ali'")).toBe(
      fp("SELECT * FROM records WHERE name = 'Sam'"),
    );
    expect(fp("SELECT * FROM records LIMIT 10")).toBe(
      fp("SELECT * FROM records LIMIT 5000"),
    );
  });

  it("collapses variable-length IN lists", () => {
    expect(fp("SELECT * FROM records WHERE id IN ($1, $2, $3)")).toBe(
      fp("SELECT * FROM records WHERE id IN ($1)"),
    );
  });

  it("strips comments and collapses whitespace", () => {
    expect(fp("SELECT /* hint */ 1 -- note\nFROM records")).toBe(
      fp("SELECT 1 FROM records"),
    );
  });

  it("keeps digits in identifiers and SQL types", () => {
    const normalized = norm("SELECT col1, t2.name FROM table3 t2 WHERE t2.x = 42::int8");
    expect(normalized).toContain("col1");
    expect(normalized).toContain("t2.name");
    expect(normalized).toContain("table3");
    expect(normalized).toContain("?::int8");
  });

  it("never retains string literals in normalized text", () => {
    expect(norm("SELECT * FROM records WHERE phone = '+998901234567'")).toBe(
      "SELECT * FROM records WHERE phone = ?",
    );
  });

  it("distinguishes materially different query shapes", () => {
    expect(fp("SELECT * FROM records")).not.toBe(fp("SELECT * FROM users"));
  });
});
