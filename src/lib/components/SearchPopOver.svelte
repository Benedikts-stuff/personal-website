<!--
  @component
  Search overlay. Ranks the search index while typing (see $lib/search/ranking) and closes
  on Escape, on a click outside the panel or when a result is chosen.
-->
<script lang="ts">
  import type { Component } from "svelte";
  import { searchIndex, type SearchSection } from "$lib/data/search";
  import { highlightMatches, rankEntries } from "$lib/search/ranking";
  import { bucketFor, toPercent } from "$lib/search/similarity";
  import MdiSchool from "~icons/mdi/school";
  import MdiFileDocument from "~icons/mdi/file-document";
  import MdiInformation from "~icons/mdi/information";
  import MdiArchiveCog from "~icons/mdi/archive-cog";

  let { onClose }: { onClose: () => void } = $props();
  let query: string = $state("");

  /** Icon shown in front of a result, per index section. */
  const icons: Record<SearchSection, Component> = {
    Publications: MdiSchool,
    Resume: MdiFileDocument,
    About: MdiInformation,
    Projects: MdiArchiveCog,
  };

  const results = $derived(rankEntries(searchIndex, query));

  function focusNow(node: HTMLInputElement) {
    node.focus();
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
        {@const Icon = icons[result.section]}
        {@const percent = toPercent(result.score)}
        {@const bucket = bucketFor(percent)}
        <li>
          <a href={result.route} onclick={onClose}
            ><span class="icon"><Icon /></span>
            <span class="texts">
              <span class="title">{@html highlightMatches(result.title, query)}</span>
              <span class="context"
                >{@html highlightMatches(result.context, query)}</span
              >
            </span>
            <span
              class="score"
              style="color: {bucket.textHex}; background: {bucket.hex};"
              title={bucket.label}>{percent}%</span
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
