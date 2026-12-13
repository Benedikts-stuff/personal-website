<script lang="ts">
  import { page } from "$app/state";
  import EntryAccordion from "$lib/components/EntryAccordion.svelte";
  import { projectEntry } from "$lib/components/accordion";
  import { archive, projects } from "$lib/data/projects";
  import { projectMedia } from "$lib/data/project-media";

  const selected = projects.map((p) => projectEntry(p, projectMedia[p.id]));
  const more = archive.map((p) => projectEntry(p, projectMedia[p.id]));

  // One open entry across both lists.
  let openId = $state<string | null>(null);

  // Open the entry named in the URL hash (links from the timeline and the search).
  $effect(() => {
    const id = page.url.hash.slice(1);
    if (id) openId = id;
  });
</script>

<main class="container">
  <div class="main-headline">
    <h3>Selected Projects</h3>
  </div>
  <EntryAccordion entries={selected} bind:openId />

  <div class="archive-divider">
    <h3>More Projects</h3>
  </div>

  <EntryAccordion entries={more} bind:openId />
</main>

<style>
  .archive-divider {
    margin: 64px -24px 24px;
    padding: 32px 48px 0;
    border-top: 1px solid var(--color-border);
    margin-top: 70px;
  }

  .archive-divider h3 {
    font-weight: 500;
    color: var(--color-text);
    font-size: 20px;
    margin: 0;
  }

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
</style>
