<script lang="ts">
  import { searchIndex } from "$lib/data/search";
  let { onClose }: { onClose: () => void } = $props();
  let query: string = $state("");

  function focusNow(node: HTMLInputElement) {
    node.focus();
  }
  const results = $derived.by(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (terms.length === 0) return [];

    const scored = searchIndex.map((e) => {
      const title = e.title.toLowerCase();
      const context = e.context.toLowerCase();
      let score = 0;

      for (const term of terms) {
        let matched = false;
        if (title.includes(term)) {
          score += 10;
          if (title === term) score += 20;
          matched = true;
        }
        if (context.includes(term)) {
          score += 2;
          matched = true;
        }
        if (!matched) return null;
      }

      return { item: e, score };
    });

    let cleaned = scored.filter(
      (res): res is { item: (typeof searchIndex)[0]; score: number } =>
        res !== null,
    );

    return cleaned.sort((a, b) => b.score - a!.score).map((res) => res?.item);
  });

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
