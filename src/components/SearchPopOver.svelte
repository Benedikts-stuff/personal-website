<script lang="ts">
  import { searchIndex } from "$lib/data/search";
  import MdiSchool from "~icons/mdi/school";
  import MdiFileDocument from "~icons/mdi/file-document";
  import MdiInformation from "~icons/mdi/information";
  import MdiArchiveCog from "~icons/mdi/archive-cog";
  import MdiMagnify from "~icons/mdi/magnify";
  import type { ColorBucket } from "./types.ts";

  const resumeLink = "/Benedikt_Engel_Resume.pdf";

  let { onClose }: { onClose: () => void } = $props();
  let query: string = $state("");

  const icons = {
    Publications: MdiSchool,
    Resume: MdiFileDocument,
    About: MdiInformation,
    Projects: MdiArchiveCog,
  };

  const SIMILARITY_PALETTE: ColorBucket[] = [
    {
      min: 80,
      max: 100,
      hex: "#4A7C59",
      textHex: "#FFFFFF",
      label: "Top Match",
    },
    {
      min: 50,
      max: 79,
      hex: "#7DAA89",
      textHex: "#FFFFFF",
      label: "Good Match",
    },
    {
      min: 30,
      max: 49,
      hex: "#A9C5B4",
      textHex: "#111827",
      label: "Partial Match",
    },
    {
      min: 15,
      max: 29,
      hex: "#D0E3D9",
      textHex: "#111827",
      label: "Low Similarity",
    },
    {
      min: 0,
      max: 14,
      hex: "#EEF4F1",
      textHex: "#111827",
      label: "Weak Match",
    },
  ];

  function getColor(percentage: number) {
    const bucket = SIMILARITY_PALETTE.find(
      (b) => percentage >= b.min && percentage <= b.max,
    );

    return bucket || SIMILARITY_PALETTE[SIMILARITY_PALETTE.length - 1];
  }

  function focusNow(node: HTMLInputElement) {
    node.focus();
  }

  const results = $derived.by(() => {
    const terms = query
      .toLowerCase()
      .trim()
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "")
      .split(/\s+/)
      .filter(Boolean);
    if (terms.length === 0) return [];

    const scored = searchIndex.map((e) => {
      const title = e.title
        .toLowerCase()
        .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "")
        .split(/\s+/)
        .filter(Boolean);
      const context = e.context
        .toLowerCase()
        .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "")
        .split(/\s+/)
        .filter(Boolean);
      let score = 0;

      let substrings_term: string[] = [];
      let substrings_title: string[] = [];
      let substrings_context: string[] = [];

      terms.forEach((word: string) => {
        substrings_term.push(...nGrammyfy(word, 3));
      });

      title.forEach((word: string) => {
        substrings_title.push(...nGrammyfy(word, 3));
      });

      context.forEach((word: string) => {
        substrings_context.push(...nGrammyfy(word, 3));
      });

      score =
        (1.5 * jaccard(substrings_term, substrings_title) +
          0.9 * jaccard(substrings_term, substrings_context)) /
        2.4;

      return { item: e, score: score };
    });

    const max_score = Math.max(...scored.map((s) => s.score));

    return scored
      .filter((res) => res.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((res) => ({
        ...res.item,
        score: res.score / max_score,
      }));
  });

  function jaccard(a: string[], b: string[]) {
    const intersection = [
      ...new Set(a.filter((substring) => b.includes(substring))),
    ];

    const union = new Set([...a, ...b]);

    return intersection.length / union.size;
  }

  function nGrammyfy(token: string, n: number) {
    let n_gram: string[] = [];
    const split: string[] = token.split("");

    for (const [index, char] of split.entries()) {
      if (index + n >= token.length) {
        break;
      }
      if (token.length <= n) {
        n_gram.push(token);
        break;
      }
      n_gram.push(token.substring(index, index + n));
    }

    return n_gram;
  }

  function escapeRegex(s: string) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function tokenize(query: string): string[] {
    return query
      .toLowerCase()
      .trim()
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "")
      .split(/\s+/)
      .filter(Boolean);
  }

  function snippet(text: string, query: string): string {
    const terms = tokenize(query).map(escapeRegex);

    if (terms.length === 0) return text;

    const re = new RegExp(`(${terms.join("|")})`, "gi");

    return text.replace(
      re,
      `<mark style="background-color: #FDE047; color: #111827; padding: 0 2px; border-radius: 3px; font-weight: 500;">$1</mark>`,
    );
  }
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div class="overlay" onclick={(e) => e.target === e.currentTarget && onClose()}>
  <div class="panel">
    <input
      bind:value={query}
      placeholder="Search…"
      use:focusNow
      style="color: var(--magnify-color);"
    />
    <ul>
      {#each results as result (result.route + result.title)}
        {@const Icon =
          icons[result.section as keyof typeof icons] ?? MdiMagnify}

        {@const bucket = getColor(Math.round(result.score * 100))}
        <li>
          <a href={result.route} onclick={onClose}
            ><span class="icon"><Icon /></span>
            <span class="texts">
              <span class="title">{@html snippet(result.title, query)}</span>
              <span class="context">{@html snippet(result.context, query)}</span
              >
            </span>
            <span
              class="score"
              style="color: {bucket.textHex}; background: {bucket.hex};"
              title={bucket.label}>{Math.round(result.score * 100)}%</span
            >
          </a>
        </li>
      {/each}
    </ul>
  </div>
</div>

<svelte:window onkeydown={(e) => e.key === "Escape" && onClose()} />

<style>
  .overlay {
    position: fixed;
    inset: 0;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding-top: 15vh;
    z-index: 50;
  }
  .panel {
    width: min(580px, 90vw);
    background: var(--glass-bg);
    backdrop-filter: blur(12px);
    border: 1px solid var(--glass-border);
    border-radius: 24px;
    box-shadow: var(--shadow-panel);
    overflow: hidden;
    max-height: 70vh;
    overflow-y: auto;
  }

  .panel input {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    padding: 0.6rem 1rem;
    font-size: 1.5rem;
    border-radius: 20px;
    border: none;
    background: none;
    outline: none;
    line-height: 1;
  }

  .panel ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .panel ul:not(:empty) {
    border-top: 1px solid var(--color-border);
    padding: 0.5rem 0;
  }

  .panel a {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1rem;
    text-decoration: none;
    color: inherit;
  }

  .panel a:hover {
    background: var(--color-hover);
  }

  .icon {
    color: var(--color-muted);
    font-size: 20px;
    display: flex;
  }
  .texts {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
  }
  .title {
    font-weight: 600;
  }
  .context {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 5;
    line-clamp: 5;
    overflow: hidden;
    font-size: 0.85rem;
    color: var(--color-muted);
    text-decoration: none;
  }

  .score {
    font-size: 0.75rem;
    font-weight: 600;
    padding: 0.25rem 0.5rem;
    border-radius: 999px;
    width: 50px;
    font-variant-numeric: tabular-nums;
    text-align: center;
  }
</style>
