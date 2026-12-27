<!--
  @component
  Accordion of projects or publications. Only one entry is open at a time; `openId` is
  bindable so a page can open an entry from the URL hash and share it between lists.
-->
<script lang="ts">
  import MdiChevronDown from "~icons/mdi/chevron-down";
  import MdiChevronUp from "~icons/mdi/chevron-up";
  import MaterialSymbolsArrowOutward from "~icons/material-symbols/arrow-outward";
  import type { AccordionEntry } from "./accordion.ts";

  let {
    entries,
    openId = $bindable(null),
  }: {
    entries: AccordionEntry[];
    /** Id of the open entry, or null when all are closed. */
    openId?: string | null;
  } = $props();

  function toggle(id: string) {
    openId = openId === id ? null : id;
  }
</script>

<div class="accordion-container">
  {#each entries as entry (entry.id)}
    <div class="accordion-item" id={entry.id}>
      <button
        type="button"
        class="accordion-header {openId === entry.id ? 'is-open' : ''}"
        aria-expanded={openId === entry.id}
        onclick={() => toggle(entry.id)}
      >
        <span class="header-left">
          <span class="project-year">{entry.year}</span>
          <span class="project-title">{entry.title}</span>
        </span>
        <span class="header-right">
          {#if entry.meta}
            <span class="meta">{entry.meta}</span>
          {/if}
          {#if entry.thumbnail}
            <img class="thumbnail" src={entry.thumbnail} alt="" />
          {/if}
          <span class="indicator">
            {#if openId === entry.id}
              <MdiChevronUp />
            {:else}
              <MdiChevronDown />
            {/if}
          </span>
        </span>
      </button>

      <div
        class="accordion-content {openId === entry.id ? 'open' : ''}"
        inert={openId !== entry.id}
      >
        <div class="content-inner">
          <p>{@html entry.descriptionHtml}</p>
          {#if entry.figure}
            <a
              href={entry.figure.href}
              style="text-decoration: none; color: var(--color-text);"
              target="_blank"
              rel="noopener noreferrer"
            >
              <figure class="project-figure">
                <img
                  src={entry.figure.src}
                  alt={entry.figure.alt}
                  width={entry.figure.width}
                  height={entry.figure.height}
                  loading="lazy"
                />
                <figcaption>{entry.figure.caption}</figcaption>
              </figure>
            </a>
          {/if}

          {#each entry.bullets as bullet}
            <ul class="bullet-list">
              <li>{bullet}</li>
            </ul>
          {/each}
          <div class="tech-pills">
            {#each entry.pills as pill}
              <span class="pill"
                >{#if entry.pillsAreHtml}{@html pill}{:else}{pill}{/if}</span
              >
            {/each}
          </div>
          {#if entry.link}
            <a
              href={entry.link.href}
              target="_blank"
              rel="noopener noreferrer"
              class="project-link"
            >
              {entry.link.label} <MaterialSymbolsArrowOutward /></a
            >
          {/if}
          {#if entry.extraLink}
            <a
              href={entry.extraLink.href}
              target="_blank"
              rel="noopener noreferrer"
              class="project-link"
              style="margin-left: 30px;"
            >
              {entry.extraLink.label} <MaterialSymbolsArrowOutward /></a
            >
          {/if}
        </div>
      </div>
    </div>
  {/each}
</div>

<style>
  .project-figure {
    margin: 0 auto 20px auto;
    overflow: hidden;
    border: 1px solid var(--color-border);
    width: fit-content;
    max-width: 100%;
  }

  .project-figure img {
    display: block;
    max-width: 100%;
    height: auto;
    max-height: 420px;
    object-fit: contain;
    background-color: var(--color-surface);
  }

  .project-figure figcaption {
    width: 0;
    min-width: 100%;
    box-sizing: border-box;
    font-size: 0.8rem;
    color: var(--color-muted);
    padding: 8px 12px;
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

  .header-right {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .meta {
    font-family: monospace;
    font-size: 0.8rem;
    color: var(--color-muted);
    white-space: nowrap;
  }

  /* quiet until the row is hovered or open, then in color with the soft second-layer corners */
  .thumbnail {
    width: 72px;
    height: 44px;
    object-fit: cover;
    border: 1px solid var(--color-border);
    filter: grayscale(1);
    opacity: 0.6;
    transition:
      filter 0.3s ease,
      opacity 0.3s ease,
      border-radius 0.3s ease;
  }
  .accordion-header:hover .thumbnail,
  .accordion-header.is-open .thumbnail {
    filter: none;
    opacity: 1;
    border-radius: 8px;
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
    text-align: center;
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
    .meta {
      display: none;
    }
  }
</style>
