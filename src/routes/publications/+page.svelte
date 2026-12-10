<script lang="ts">
  import MdiChevronDown from "~icons/mdi/chevron-down";
  import MdiChevronUp from "~icons/mdi/chevron-up";
  import MaterialSymbolsArrowOutward from "~icons/material-symbols/arrow-outward";
  import { page } from "$app/state";
  import { publications } from "$lib/data/publications";

  let indexOpen = $state<string | null>(null);

  // Open the entry named in the URL hash (links from the timeline and the search).
  $effect(() => {
    const id = page.url.hash.slice(1);
    if (id) indexOpen = id;
  });

  function toggleProject(index: string) {
    if (indexOpen === index) {
      indexOpen = null;
    } else {
      indexOpen = index;
    }
  }
</script>

<main class="container">
  <div class="main-headline">
    <h3>Theses & Seminar Papers</h3>
    <p>Grades use the German scale, where 1.0 is the best grade.</p>
  </div>
  <div class="accordion-container">
    {#each publications as publication}
      <div class="accordion-item" id={publication.id}>
        <button
          type="button"
          class="accordion-header {indexOpen === publication.id ? 'is-open' : ''}"
          aria-expanded={indexOpen === publication.id}
          onclick={() => toggleProject(publication.id)}
        >
          <span class="header-left">
            <span class="project-year">{publication.year}</span>
            <span class="project-title">{publication.title}</span>
          </span>
          <span class="header-right">
            <span class="indicator">
              {#if indexOpen === publication.id}
                <MdiChevronUp />
              {:else}
                <MdiChevronDown />
              {/if}
            </span>
          </span>
        </button>

        <div
          class="accordion-content {indexOpen === publication.id ? 'open' : ''}"
          inert={indexOpen !== publication.id}
        >
          <div class="content-inner">
            <p>{@html publication.summary}</p>
            {#each publication.info as bullet}
              <ul class="bullet-list">
                <li>{bullet}</li>
              </ul>
            {/each}
            <div class="tech-pills">
              {#each publication.topics as ts}
                <span class="pill">{ts}</span>
              {/each}
            </div>
            {#if publication.externaLink}
              <a
                href={publication.externaLink}
                target="_blank"
                rel="noopener noreferrer"
                class="project-link"
              >
                Read Full Paper <MaterialSymbolsArrowOutward /></a
              >
            {/if}
          </div>
        </div>
      </div>
    {/each}
  </div>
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

  .accordion-container {
    display: flex;
    flex-direction: column;
    border-top: 1px solid var(--color-border);
  }

  .accordion-item {
    border-bottom: 1px solid var(--color-border);
    scroll-margin-top: 16px;
  }

  .accordion-header {
    width: 100%;
    border: none;
    font: inherit;
    color: inherit;
    text-align: left;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 16px;
    cursor: pointer;
    background-color: transparent;
    border-radius: 0;
    transition:
      background-color 0.2s ease,
      border-radius 0.3s ease;
  }
  .accordion-header:hover {
    background-color: var(--color-hover);
    border-radius: 24px;
  }

  .accordion-header.is-open {
    background-color: var(--color-hover);
  }

  .header-left {
    display: flex;
    align-items: baseline;
    gap: 24px;
  }

  .project-year {
    font-family: monospace;
    font-size: 0.9rem;
    color: var(--color-muted);
  }

  .project-title {
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--color-text);
  }

  .indicator {
    font-size: 1.2rem;
    color: var(--color-muted);
    font-weight: 300;
  }

  .accordion-content {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  .accordion-content.open {
    grid-template-rows: 1fr;
  }
  .content-inner {
    overflow: hidden;
    padding: 0 16px;
  }

  .content-inner p {
    margin-top: 8px;
    margin-bottom: 16px;
    color: var(--color-muted);
    line-height: 1.6;
    font-size: 0.95rem;
  }

  .tech-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 20px;
  }

  .pill {
    font-size: 0.75rem;
    font-family: monospace;
    background-color: var(--color-pill-bg);
    color: var(--color-pill-text);
    padding: 4px 10px;
    border-radius: 15px;
    border: 1px solid var(--color-border);
    margin-top: 10px;
  }

  .project-link {
    display: inline-block;
    margin-bottom: 20px;
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--color-text);
    text-decoration: none;
    padding-bottom: 2px;
    transition: opacity 0.2s ease;
    text-decoration: none;
  }

  .project-link:hover {
    opacity: 0.6;
  }

  .bullet-list {
    margin: 0;
    padding-left: 20px;
    font-size: 0.9rem;
    color: var(--color-muted);
  }

  .bullet-list li {
    margin-bottom: 4px;
  }

  @media (max-width: 963px) {
    .header-left {
      flex-direction: column;
      gap: 4px;
    }
  }
</style>
