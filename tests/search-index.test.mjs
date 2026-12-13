// Consistency checks for the live search index (src/lib/data). They test structure, not content,
// so adding or rewording projects and publications keeps them green.
import { test } from "node:test";
import assert from "node:assert/strict";
import { searchIndex } from "../src/lib/data/search.ts";
import { archive, projects } from "../src/lib/data/projects.ts";
import { publications } from "../src/lib/data/publications.ts";

const SECTIONS = new Set(["About", "Resume", "Publications", "Projects"]);

test("every project and publication is in the index exactly once", () => {
  const routes = searchIndex.map((e) => e.route);
  for (const p of [...projects, ...archive]) {
    assert.equal(routes.filter((r) => r === `/projects#${p.id}`).length, 1, p.id);
  }
  for (const p of publications) {
    assert.equal(routes.filter((r) => r === `/publications#${p.id}`).length, 1, p.id);
  }
});

test("ids used as URL hashes are unique and URL-safe", () => {
  const ids = [...projects, ...archive, ...publications].map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^[a-z0-9-]+$/);
});

test("entries have a title, a context, an absolute route and a known section", () => {
  for (const e of searchIndex) {
    assert.ok(e.title.trim() && e.context.trim(), e.title);
    assert.ok(e.route.startsWith("/"), e.route);
    assert.ok(SECTIONS.has(e.section), e.section);
  }
});
