// Consistency checks for the timeline data (src/lib/data/timeline.ts): structure, not content.
import { test } from "node:test";
import assert from "node:assert/strict";
import { timeline } from "../src/lib/data/timeline.ts";
import { archive, projects } from "../src/lib/data/projects.ts";
import { publications } from "../src/lib/data/publications.ts";
import { RESUME_PATH } from "../src/lib/config/site.ts";

test("deep links point to an existing project or publication", () => {
  const targets = new Set([
    ...[...projects, ...archive].map((p) => `/projects#${p.id}`),
    ...publications.map((p) => `/publications#${p.id}`),
  ]);
  for (const entry of timeline.filter((e) => !e.external)) {
    assert.ok(targets.has(entry.href), `${entry.role} -> ${entry.href}`);
  }
});

test("external entries link to the resume", () => {
  for (const entry of timeline.filter((e) => e.external)) assert.equal(entry.href, RESUME_PATH);
});

test("at most one entry is highlighted as the current position", () => {
  assert.ok(timeline.filter((e) => e.highlight).length <= 1);
});

test("entries have a date, a role and a summary without template whitespace", () => {
  for (const e of timeline) {
    for (const text of [e.date, e.role, e.summary, ...(e.bullets ?? [])]) {
      assert.ok(text.length > 0 && text === text.trim() && !/\s{2,}/.test(text), JSON.stringify(text));
    }
  }
});
