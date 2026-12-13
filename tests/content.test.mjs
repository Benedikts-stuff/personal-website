// Typography checks for all text in the content modules (src/lib/data): structure, not wording.
import { test } from "node:test";
import assert from "node:assert/strict";
import * as about from "../src/lib/data/about.ts";
import * as projects from "../src/lib/data/projects.ts";
import * as publications from "../src/lib/data/publications.ts";
import * as timeline from "../src/lib/data/timeline.ts";

/** All string values reachable from the exports of a module. */
function strings(value) {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
}

const texts = [about, projects, publications, timeline].flatMap((m) => strings(Object.values(m)));

test("there is content to check", () => {
  assert.ok(texts.length > 50);
});

test("no space before punctuation", () => {
  for (const text of texts) {
    assert.doesNotMatch(text, /\s[.,;:!?](?=\s|$)/, text);
  }
});
