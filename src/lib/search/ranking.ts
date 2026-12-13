/**
 * Fuzzy ranking for the site search.
 *
 * A query and every index entry are split into lower-case word tokens, each token is
 * broken into character trigrams, and the query trigrams are compared with the title
 * and context trigrams of an entry using the Jaccard coefficient. Title matches weigh
 * more than context matches. Scores are finally normalized to the best hit, so the top
 * result always shows 100 %.
 *
 * Pure module: no `$lib`, asset or `~icons` imports, so it runs in plain Node for tests.
 */

/** An entry that can be ranked: the search index stores these. */
export interface Rankable {
  title: string;
  context: string;
}

/** A ranked entry: the original fields plus its score relative to the best hit (0..1]. */
export type Ranked<T extends Rankable> = T & { score: number };

/** Length of the character n-grams that are compared. */
export const NGRAM_SIZE = 3;

/** Weight of the title similarity in the combined score. */
export const TITLE_WEIGHT = 1.5;

/** Weight of the context similarity in the combined score. */
export const CONTEXT_WEIGHT = 0.9;

/** Punctuation that is removed before a text is split into tokens. */
const PUNCTUATION = /[.,\/#!$%\^&\*;:{}=\-_`~()]/g;

/** Characters that have a special meaning inside a regular expression. */
const REGEX_SPECIALS = /[.*+?^${}()|[\]\\]/g;

/** An HTML tag or character reference; matches inside these must not be highlighted. */
const TAG_OR_ENTITY = /(<[^>]*>|&#?[a-z0-9]+;)/i;

/** Inline style of a highlighted match (inline, because it is injected via {@html}). */
const MARK_OPEN =
  '<mark style="background-color: #FDE047; color: #111827; padding: 0 2px; border-radius: 3px; font-weight: 500;">';

/**
 * Splits a text into lower-case word tokens with punctuation removed.
 *
 * @example tokenize("  Méliès: Live ") // ["méliès", "live"]
 */
export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .trim()
    .replace(PUNCTUATION, "")
    .split(/\s+/)
    .filter(Boolean);
}

/**
 * Returns the character n-grams of a token. A token of `n` characters or fewer is
 * its own single n-gram, so short words such as "rag" or "kit" stay searchable.
 *
 * @example charNGrams("bandit", 3) // ["ban", "and", "ndi", "dit"]
 * @example charNGrams("ml", 3) // ["ml"]
 */
export function charNGrams(token: string, n: number): string[] {
  if (token.length <= n) return token ? [token] : [];
  const grams: string[] = [];
  for (let i = 0; i + n <= token.length; i++) {
    grams.push(token.substring(i, i + n));
  }
  return grams;
}

/** Returns the character n-grams of all tokens of a text, in order (duplicates kept). */
export function textNGrams(text: string, n: number = NGRAM_SIZE): string[] {
  return tokenize(text).flatMap((token) => charNGrams(token, n));
}

/**
 * Jaccard coefficient |A ∩ B| / |A ∪ B| of the two n-gram sets.
 * Returns NaN when both lists are empty.
 */
export function jaccard(a: readonly string[], b: readonly string[]): number {
  const setA = new Set(a);
  const setB = new Set(b);
  let intersection = 0;
  for (const gram of setA) if (setB.has(gram)) intersection++;
  return intersection / (setA.size + setB.size - intersection);
}

/**
 * Combined similarity of an entry to the query n-grams:
 * the weighted mean of the title and the context Jaccard coefficients.
 */
export function scoreEntry(queryGrams: readonly string[], entry: Rankable): number {
  const titleSimilarity = jaccard(queryGrams, textNGrams(entry.title));
  const contextSimilarity = jaccard(queryGrams, textNGrams(entry.context));
  return (
    (TITLE_WEIGHT * titleSimilarity + CONTEXT_WEIGHT * contextSimilarity) /
    (TITLE_WEIGHT + CONTEXT_WEIGHT)
  );
}

/**
 * Ranks the index entries for a query.
 *
 * Entries without any similarity are dropped; the rest are sorted by score (stable for
 * ties) and their scores are divided by the best score.
 */
export function rankEntries<T extends Rankable>(index: readonly T[], query: string): Ranked<T>[] {
  const terms = tokenize(query);
  if (terms.length === 0) return [];
  const queryGrams = terms.flatMap((term) => charNGrams(term, NGRAM_SIZE));

  const scored = index.map((entry) => ({ entry, score: scoreEntry(queryGrams, entry) }));
  const best = Math.max(...scored.map((s) => s.score));

  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((s) => ({ ...s.entry, score: s.score / best }));
}

/** Escapes a string so that it matches literally inside a regular expression. */
export function escapeRegex(text: string): string {
  return text.replace(REGEX_SPECIALS, "\\$&");
}

/**
 * Wraps every case-insensitive occurrence of a query token in a `<mark>` element.
 *
 * The text is HTML: only text content is highlighted, never tag names, attributes or
 * character references, so markup such as `<strong>` or `&#8712;` stays intact.
 */
export function highlightMatches(text: string, query: string): string {
  const terms = tokenize(query).map(escapeRegex);
  if (terms.length === 0) return text;

  const pattern = new RegExp(`(${terms.join("|")})`, "gi");
  return text
    .split(TAG_OR_ENTITY)
    .map((part, i) => (i % 2 === 1 ? part : part.replace(pattern, `${MARK_OPEN}$1</mark>`)))
    .join("");
}
