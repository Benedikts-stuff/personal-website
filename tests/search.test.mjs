// Unit tests for the search ranking (src/lib/search). Run with `pnpm test`.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  charNGrams,
  highlightMatches,
  jaccard,
  rankEntries,
  scoreEntry,
  textNGrams,
  tokenize,
} from "../src/lib/search/ranking.ts";
import { bucketFor, SIMILARITY_PALETTE, toPercent } from "../src/lib/search/similarity.ts";

const fixture = JSON.parse(
  readFileSync(new URL("./fixtures/search-ranking.json", import.meta.url), "utf8"),
);

const MARK = (s) =>
  `<mark style="background-color: #FDE047; color: #111827; padding: 0 2px; border-radius: 3px; font-weight: 500;">${s}</mark>`;

describe("tokenize", () => {
  test("lower-cases, strips punctuation and splits on whitespace", () => {
    assert.deepEqual(tokenize("  Méliès: Live ASCII-Cinema (2026)!  "), [
      "méliès",
      "live",
      "asciicinema",
      "2026",
    ]);
  });

  test("returns no tokens for blank or punctuation-only input", () => {
    assert.deepEqual(tokenize("   "), []);
    assert.deepEqual(tokenize("##!!"), []);
  });

  test("keeps characters that are not in the punctuation set", () => {
    assert.deepEqual(tokenize("C++ & H<sup>2</sup>T"), ["c++", "h<sup>2<sup>t"]);
  });
});

describe("charNGrams", () => {
  test("skips the n-gram that ends at the last character", () => {
    assert.deepEqual(charNGrams("bandit", 3), ["ban", "and", "ndi"]);
  });

  test("yields nothing for tokens of n characters or fewer", () => {
    assert.deepEqual(charNGrams("rag", 3), []);
    assert.deepEqual(charNGrams("ab", 3), []);
    assert.deepEqual(charNGrams("", 3), []);
  });

  test("textNGrams concatenates the n-grams of all tokens", () => {
    assert.deepEqual(textNGrams("Bandit bandits"), ["ban", "and", "ndi", "ban", "and", "ndi", "dit"]);
  });
});

describe("jaccard", () => {
  test("compares the sets, ignoring duplicates", () => {
    assert.equal(jaccard(["a", "b", "b"], ["b", "c"]), 1 / 3);
    assert.equal(jaccard(["a"], ["a", "a"]), 1);
    assert.equal(jaccard(["a"], ["b"]), 0);
  });

  test("is NaN when both sides are empty", () => {
    assert.ok(Number.isNaN(jaccard([], [])));
  });
});

describe("scoreEntry", () => {
  test("weights the title 1.5 and the context 0.9", () => {
    const grams = textNGrams("bandits");
    const title = jaccard(grams, textNGrams("Bandits rule"));
    const context = jaccard(grams, textNGrams("multi-armed bandits"));
    assert.equal(
      scoreEntry(grams, { title: "Bandits rule", context: "multi-armed bandits" }),
      (1.5 * title + 0.9 * context) / 2.4,
    );
  });
});

describe("rankEntries", () => {
  const index = [
    { title: "Contextual bandits", context: "Regret bounds", route: "/a" },
    { title: "Robotics", context: "Statechart editor for bandits", route: "/b" },
    { title: "Unrelated", context: "Nothing in common", route: "/c" },
  ];

  test("sorts by score, drops non-matches and normalizes to the best hit", () => {
    const ranked = rankEntries(index, "bandits");
    assert.deepEqual(
      ranked.map((r) => r.route),
      ["/a", "/b"],
    );
    assert.equal(ranked[0].score, 1);
    assert.ok(ranked[1].score > 0 && ranked[1].score < 1);
  });

  test("returns nothing for an empty query", () => {
    assert.deepEqual(rankEntries(index, "  "), []);
  });

  test("keeps all fields of the entries", () => {
    assert.equal(rankEntries(index, "robotics")[0].context, "Statechart editor for bandits");
  });
});

describe("similarity buckets", () => {
  test("cover 0..100 without gaps", () => {
    for (let p = 0; p <= 100; p++) {
      assert.equal(SIMILARITY_PALETTE.filter((b) => p >= b.min && p <= b.max).length, 1, `${p}%`);
    }
  });

  test("switch exactly at the bucket edges", () => {
    const label = (p) => bucketFor(p).label;
    assert.deepEqual([14, 15, 29, 30, 49, 50, 79, 80, 100].map(label), [
      "Weak Match",
      "Low Similarity",
      "Low Similarity",
      "Partial Match",
      "Partial Match",
      "Good Match",
      "Good Match",
      "Top Match",
      "Top Match",
    ]);
  });

  test("toPercent rounds to whole percent", () => {
    assert.equal(toPercent(1), 100);
    assert.equal(toPercent(0.146), 15);
    assert.equal(toPercent(0.144), 14);
  });
});

describe("highlightMatches", () => {
  test("marks every case-insensitive occurrence and keeps the original case", () => {
    assert.equal(highlightMatches("Bandit and bandits", "BANDIT"), `${MARK("Bandit")} and ${MARK("bandit")}s`);
  });

  test("escapes regular-expression characters in the query", () => {
    assert.equal(highlightMatches("C++ and C", "c++"), `${MARK("C++")} and C`);
  });

  test("returns the text unchanged for an empty query", () => {
    assert.equal(highlightMatches("text", "  "), "text");
  });
});

describe("ranking snapshot", () => {
  // Expected results for a frozen copy of the search index (fixture.index), so editing the
  // site content does not affect this test; changing the ranking algorithm does.
  for (const [query, expected] of Object.entries(fixture.queries)) {
    test(JSON.stringify(query), () => {
      const actual = rankEntries(fixture.index, query).map((r) => {
        const percent = toPercent(r.score);
        return {
          route: r.route,
          score: r.score,
          percent,
          bucket: bucketFor(percent).label,
          titleHtml: highlightMatches(r.title, query),
          contextHtml: highlightMatches(r.context, query),
        };
      });
      assert.deepEqual(actual, expected);
    });
  }
});
