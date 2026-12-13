<script lang="ts">
  import { page } from "$app/state";
  import EntryAccordion from "$lib/components/EntryAccordion.svelte";
  import { publicationEntry } from "$lib/components/accordion";
  import { publications } from "$lib/data/publications";

  const entries = publications.map(publicationEntry);

  let openId = $state<string | null>(null);

  // Open the entry named in the URL hash (links from the timeline and the search).
  $effect(() => {
    const id = page.url.hash.slice(1);
    if (id) openId = id;
  });
</script>

<main class="container">
  <div class="main-headline">
    <h3>Theses & Seminar Papers</h3>
    <p>Grades use the German scale, where 1.0 is the best grade.</p>
  </div>
  <EntryAccordion {entries} bind:openId />
</main>

<style>
  .main-headline {
    margin: 0px -24px 24px;
    padding: 0px 48px 0;
  }

  .main-headline h3 {
    font-weight: 500;
    color: var(--color-text);
    font-size: 20px;
    margin: 0;
  }

  .main-headline p {
    margin: 4px 0 0;
    font-size: 0.85rem;
    color: var(--color-muted);
  }
</style>
