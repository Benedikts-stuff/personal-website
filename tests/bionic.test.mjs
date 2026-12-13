// Unit tests for bionic reading (src/lib/text/bionic.ts). Run with `pnpm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { bionic, boldLength } from "../src/lib/text/bionic.ts";

const fixture = JSON.parse(readFileSync(new URL("./fixtures/bionic.json", import.meta.url), "utf8"));

test("bolds nothing up to 2 letters, 1 letter of 3, then half the word", () => {
  assert.deepEqual([1, 2, 3, 4, 5, 6, 7].map(boldLength), [0, 0, 1, 2, 3, 3, 4]);
});

test("leaves tags and attributes untouched", () => {
  assert.equal(
    bionic('<a href="https://example.org" class="link">Link</a>'),
    '<a href="https://example.org" class="link"><strong>Li</strong>nk</a>',
  );
});

test("treats accented letters as part of a word and skips digits", () => {
  assert.equal(bionic("Méliès 2026"), "<strong>Mél</strong>iès 2026");
});

for (const [input, expected] of Object.entries(fixture.cases)) {
  test(`case ${JSON.stringify(input)}`, () => assert.equal(bionic(input), expected));
}

test("About text snapshot (frozen input, so content edits do not break it)", () => {
  assert.equal(bionic(fixture.input), fixture.expected);
});
