/**
 * "Bionic reading": bolds the first part of every word to guide the eye.
 *
 * Pure module: safe to import from plain Node.
 */

/** Matches either a complete HTML tag (kept as is) or a run of letters (a word). */
const TAG_OR_WORD = /(<[^>]+>)|(\p{L}+)/gu;

/**
 * Number of leading letters to bold: none for words of up to 2 letters,
 * 1 for 3-letter words, otherwise half the word (rounded).
 */
export function boldLength(wordLength: number): number {
  if (wordLength <= 2) return 0;
  if (wordLength <= 3) return 1;
  return Math.round(wordLength / 2);
}

/**
 * Wraps the first letters of every word of an HTML string in `<strong>`.
 * Tags and their attributes are left untouched, so links and tooltips keep working.
 *
 * @example bionic("Bionic") // "<strong>Bio</strong>nic"
 */
export function bionic(html: string): string {
  return html.replace(TAG_OR_WORD, (match, tag?: string, word?: string) => {
    if (tag) return tag;
    if (!word) return match;

    const n = boldLength(word.length);
    if (n === 0) return word;
    return `<strong>${word.slice(0, n)}</strong>${word.slice(n)}`;
  });
}
