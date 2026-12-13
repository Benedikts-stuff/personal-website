<!--
  @component
  "Experience & Projects" timeline of the home page, rendered from `timeline`.
  Resume entries open the PDF in a new tab; the others deep-link into /projects or /publications.
-->
<script lang="ts">
  import { timeline } from "$lib/data/timeline";
</script>

<div
  class="container"
  style="max-width: var(--container-width); margin: 60px auto 0 auto;"
>
  <h3 style="margin: 0; font-size: 20px;">Experience & Projects</h3>
</div>

<div class="timeline-container" style="margin-top: 20px;">
  {#each timeline as entry (entry.date + entry.role)}
    <a
      href={entry.href}
      target={entry.external ? "_blank" : undefined}
      rel={entry.external ? "noopener noreferrer" : undefined}
      data-sveltekit-reload={entry.external ? "" : undefined}
      class={entry.highlight ? "timeline-entry first" : "timeline-entry"}
    >
      <div class="timeline-header">
        <h3 class="timeline-date">{entry.date}</h3>
        <span class="timeline-role">{entry.role}</span>
      </div>
      <div class="timeline-body">
        <p>{entry.summary}</p>
        {#if entry.bullets}
          <ul class="timeline-list">
            {#each entry.bullets as bullet}
              <li>{bullet}</li>
            {/each}
          </ul>
        {/if}
      </div>
    </a>
  {/each}
</div>

<style>
  .timeline-container {
    position: relative;
    max-width: var(--container-width);
    margin: 20px auto;
    padding-left: 80px;
    background-color: var(--color-surface);
  }

  .timeline-container::before {
    content: "";
    position: absolute;
    left: 56px;
    top: 16px;
    bottom: 16px;
    width: 2px;
    background-color: var(--color-border);
  }

  .timeline-entry {
    display: block;
    position: relative;
    text-decoration: none;
    color: inherit;
    padding: 16px 24px;
    margin-bottom: 8px;
    border-radius: 0px;
    transition:
      background-color 0.2s ease,
      border-radius 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  .timeline-entry:hover {
    background-color: var(--color-hover);
    border-radius: 16px;
  }

  .timeline-entry::before {
    content: "";
    position: absolute;
    left: -29px;
    top: 24px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background-color: var(--color-bg);
    border: 2px solid var(--color-text);
    transition:
      transform 0.2s ease,
      background-color 0.2s ease,
      border-color 0.2s ease;
  }

  .timeline-entry:hover::before {
    background-color: var(--color-accent-soft);
    border-color: var(--color-accent-soft);
    transform: scale(1.3);
  }

  .first::before {
    width: 16px;
    height: 16px;
    left: -31px;
    background-color: #4a7c59;
    border-color: #4a7c59;
  }

  .first:hover::before {
    background-color: #4a7c59;
    border-color: #4a7c59;
  }

  .timeline-header {
    display: flex;
    flex-direction: column;
    margin-bottom: 8px;
  }

  .timeline-date {
    font-size: 0.85rem;
    font-family: monospace;
    color: var(--color-muted);
    margin: 0 0 4px 0;
  }

  .timeline-role {
    font-weight: 600;
    font-size: 1.1rem;
    color: var(--color-text);
  }

  .timeline-body p {
    font-size: 0.95rem;
    color: var(--color-muted);
    margin: 0 0 8px 0;
    line-height: 1.5;
  }

  .timeline-list {
    margin: 0;
    padding-left: 20px;
    font-size: 0.9rem;
    color: var(--color-muted);
  }

  .timeline-list li {
    margin-bottom: 4px;
  }
</style>
