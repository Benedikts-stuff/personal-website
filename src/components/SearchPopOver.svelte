<script lang="ts">
  import { searchIndex } from "$lib/data/search";
  let { onClose }: { onClose: () => void } = $props();
  let query: string = $state("");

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
        substrings_term.push(...nGrammyfy(word, 2));
        substrings_term.push(...nGrammyfy(word, 3));
      });

      title.forEach((word: string) => {
        substrings_title.push(...nGrammyfy(word, 2));
        substrings_title.push(...nGrammyfy(word, 3));
      });

      context.forEach((word: string) => {
        substrings_context.push(...nGrammyfy(word, 2));
        substrings_context.push(...nGrammyfy(word, 3));
      });

      score =
        1.5 * jaccard(substrings_term, substrings_title) +
        0.9 * jaccard(substrings_term, substrings_context);

      return { item: e, score };
    });

    return scored
      .filter((res) => res.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((res) => res.item);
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

  function snippet(context: string, query: string) {
    const parts: string[] = query.toLowerCase().split(/\s+/).filter(Boolean);

    return context
      .split(/(\s+)/)
      .map((word) => {
        if (!word.trim() || !parts.includes(word)) return word;
        return `<mark style="background-color: yellow; color: black"><strong>${word}</strong></mark>`;
      })
      .join("");
  }
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div
  class="overlay"
  style="position: fixed; inset: 0; background: rgb(0 0 0 / 0.3); backdrop-filter: blur(6px)"
  onclick={(e) => e.target === e.currentTarget && onClose()}
>
  <div class="panel">
    <input bind:value={query} placeholder="Search…" use:focusNow />
    <ul>
      {#each results as result (result.route + result.title)}
        <li>
          <a href={result.route} onclick={onClose}
            >{@html snippet(result.context, query)}</a
          >
        </li>
      {/each}
    </ul>
  </div>
</div>

<svelte:window onkeydown={(e) => e.key === "Escape" && onClose()} />
