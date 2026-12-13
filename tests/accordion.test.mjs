// Unit tests for the accordion adapters (src/lib/components/accordion.ts).
import { test } from "node:test";
import assert from "node:assert/strict";
import { projectEntry, publicationEntry } from "../src/lib/components/accordion.ts";

const project = {
  id: "demo",
  title: "Demo",
  year: "2026",
  description: "A <em>demo</em>.",
  techStack: ["H<sup>2</sup>T", "Python"],
  externalLink: "https://example.org/demo",
  bullets: ["One", "Two"],
};

test("a project links to its page and renders its pills as HTML", () => {
  const entry = projectEntry(project);
  assert.deepEqual(entry.link, { href: "https://example.org/demo", label: "View Project" });
  assert.equal(entry.pillsAreHtml, true);
  assert.equal(entry.descriptionHtml, "A <em>demo</em>.");
  assert.deepEqual(entry.bullets, ["One", "Two"]);
  assert.equal(entry.figure, undefined);
});

test("a project without link or bullets gets neither", () => {
  const { externalLink, bullets, ...bare } = project;
  const entry = projectEntry(bare);
  assert.equal(entry.link, undefined);
  assert.deepEqual(entry.bullets, []);
});

test("project media adds the figure and the extra link", () => {
  const figure = { src: "/a.png", href: "/a.png", alt: "A", caption: "Caption" };
  const extraLink = { href: "/r.pdf", label: "View full results" };
  const entry = projectEntry(project, { figure, extraLink });
  assert.equal(entry.figure, figure);
  assert.equal(entry.extraLink, extraLink);
});

test("a publication links to the paper and keeps its topics as plain text", () => {
  const entry = publicationEntry({
    id: "paper",
    title: "Paper",
    year: "2025",
    info: ["Seminar Paper | Graded: 1.0"],
    summary: "Abstract with <strong>N</strong> arms.",
    topics: ["Bandits & Regret", "<UCB>"],
    externalLink: "/paper.pdf",
  });
  assert.deepEqual(entry.link, { href: "/paper.pdf", label: "Read Full Paper" });
  assert.equal(entry.pillsAreHtml, false);
  assert.deepEqual(entry.pills, ["Bandits & Regret", "<UCB>"]);
  assert.deepEqual(entry.bullets, ["Seminar Paper | Graded: 1.0"]);
});
