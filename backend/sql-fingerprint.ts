import { createHash } from "node:crypto";

export interface SqlFingerprint {
  fingerprint: string;
  normalized: string;
}

const LINE_COMMENT_RE = /--[^\n\r]*/g;
const BLOCK_COMMENT_RE = /\/\*[\s\S]*?\*\//g;
const STRING_LITERAL_RE = /'(?:[^']|'')*'/g;
const PLACEHOLDER_RE = /\$\d+/g;
const NUMBER_RE = /(?<![A-Za-z0-9_$.])\d+(?:\.\d+)?(?![A-Za-z0-9_])/g;
const IN_LIST_RE = /\bIN\s*\(\s*\?(?:\s*,\s*\?)*\s*\)/gi;

/**
 * Produces a stable query-shape key while removing literal values from the
 * normalized statement. Equivalent queries can therefore share performance
 * baselines without storing user data.
 */
export function fingerprintSql(statement: string): SqlFingerprint {
  const normalized = statement
    .replace(BLOCK_COMMENT_RE, " ")
    .replace(LINE_COMMENT_RE, " ")
    .replace(STRING_LITERAL_RE, "?")
    .replace(PLACEHOLDER_RE, "?")
    .replace(NUMBER_RE, "?")
    .replace(/\s+/g, " ")
    .trim()
    .replace(IN_LIST_RE, "IN (?)");

  return {
    fingerprint: createHash("sha1").update(normalized).digest("hex").slice(0, 16),
    normalized,
  };
}

