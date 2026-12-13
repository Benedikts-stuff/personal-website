// Every CSS custom property used without a fallback must be defined somewhere in src/.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const SRC = fileURLToPath(new URL("../src/", import.meta.url));

function* sourceFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* sourceFiles(path);
    else if (/\.(svelte|css|ts|html)$/.test(entry.name)) yield path;
  }
}

test("CSS variables used without fallback are defined", () => {
  const files = [...sourceFiles(SRC)].map((path) => ({ path, text: readFileSync(path, "utf8") }));
  const defined = new Set(files.flatMap(({ text }) => [...text.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1])));
  const missing = files.flatMap(({ path, text }) =>
    [...text.matchAll(/var\((--[\w-]+)\s*\)/g)]
      .filter((m) => !defined.has(m[1]))
      .map((m) => `${m[1]} in ${path.slice(SRC.length)}`),
  );
  assert.deepEqual(missing, []);
});
