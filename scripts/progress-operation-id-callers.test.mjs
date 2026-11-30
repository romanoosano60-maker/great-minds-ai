import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const english = readFileSync(new URL("../english.html", import.meta.url), "utf8");
const geography = readFileSync(new URL("../geography.html", import.meta.url), "utf8");
const helper = readFileSync(new URL("../student-cloud-progress.js", import.meta.url), "utf8");

test("English progress operation-ID fallbacks remain UUID-shaped", () => {
  assert.doesNotMatch(english, /:"gm-"\s*\+\s*Date\.now\(\)/);
  assert.match(english, /:"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx"\.replace\(/);
});

test("Geography progress operation-ID fallbacks remain UUID-shaped", () => {
  assert.doesNotMatch(geography, /:"gm-"\s*\+\s*Date\.now\(\)/);
  assert.match(geography, /:"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx"\.replace\(/);
});

test("shared progress helper validates UUID operation IDs", () => {
  assert.match(helper, /const UUID_RE\s*=\s*\/\^\[0-9a-f\]/i);
});

test("Geography quiz completion invokes its local-history and cloud-save handler", () => {
  assert.match(geography, /function shareGeographyResult\s*\([\s\S]*?\}\s*shareGeographyResult\(\);\s*q\.textContent='You finished the World Explorer Quiz!'/);
});

test("independent learner history imports only matching local-only records", () => {
  const independent = readFileSync(new URL("../independent-student.html", import.meta.url), "utf8");
  assert.match(helper, /owner_id:\\s*user\\s*\\?\\s*user\\.id\\s*:\\s*null/);
  assert.match(helper, /storage_scope:\\s*authCheckFailed\\s*\\?\\s*"unverified-session"/);
  assert.match(independent, /storage_scope==="independent-local"&&r\\.student_nickname===nickname/);
});
