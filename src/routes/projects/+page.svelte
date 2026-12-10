<script lang="ts">
  import MdiChevronDown from "~icons/mdi/chevron-down";
  import MdiChevronUp from "~icons/mdi/chevron-up";
  import MaterialSymbolsArrowOutward from "~icons/material-symbols/arrow-outward";
  import { page } from "$app/state";
  import { projects, archive } from "$lib/data/projects";
  import hackathonPic from "$lib/assets/hackathon.png";
  import pruning from "$lib/assets/pruning.png";
  import emllab from "$lib/assets/EML_lab.pdf";
  import demo from "$lib/assets/demo.gif";
  import meliesStage from "$lib/assets/melies_stage.jpg";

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
    <h3>Selected Projects</h3>
  </div>
  <div class="accordion-container">
    {#each projects as project}
      <div class="accordion-item" id={project.id}>
        <button
          type="button"
          class="accordion-header {indexOpen === project.id
            ? 'is-open'
            : ''}"
          aria-expanded={indexOpen === project.id}
          onclick={() => toggleProject(project.id)}
        >
          <span class="header-left">
            <span class="project-year">{project.year}</span>
            <span class="project-title">{project.title}</span>
          </span>
          <span class="header-right">
            <span class="indicator">
              {#if indexOpen === project.id}
                <MdiChevronUp />
              {:else}
                <MdiChevronDown />
              {/if}
            </span>
          </span>
        </button>

        <div
          class="accordion-content {indexOpen === project.id ? 'open' : ''}"
          inert={indexOpen !== project.id}
        >
          <div class="content-inner">
            <p>{@html project.description}</p>
            {#if project.id === "melies"}
              <a
                href={project.externaLink}
                style="text-decoration: none; color: var(--text-color);"
                target="_blank"
                rel="noopener noreferrer"
              >
                <figure class="project-figure">
                  <img
                    src={meliesStage}
                    alt="A cat lurks on a railing, drawn with text characters, with the narrated line below it"
                    width="1200"
                    height="750"
                    loading="lazy"
                  />
                  <figcaption>
                    A passage of Kafka's “Heimkehr” on the stage: every frame is
                    drawn with text characters while the story is read. Click to
                    watch it play.
                  </figcaption>
                </figure>
              </a>
            {/if}

            {#if project.id === "hackathon"}
              <a
                href={hackathonPic}
                style="text-decoration: none; color: var(--text-color);"
                target="_blank"
                rel="noopener noreferrer"
              >
                <figure class="project-figure">
                  <img
                    src={hackathonPic}
                    alt="Clean vs. distorted diffractogram comparison"
                    loading="lazy"
                    style="max-width: 500; max-height: 600;"
                  />
                  <figcaption>
                    Left: clean training samples. Right: basement samples with
                    unknown distortions.
                  </figcaption>
                </figure>
              </a>
            {/if}

            {#if project.id === "jetson-nano"}
              <a
                href={pruning}
                style="text-decoration: none; color: var(--text-color);"
                target="_blank"
                rel="noopener noreferrer"
              >
                <figure class="project-figure">
                  <img
                    src={pruning}
                    alt="Person AP and test loss vs. inference time for pruning rates from 0 to 80 percent. Sweet spot marked at 40 percent."
                    loading="lazy"
                  />
                  <figcaption>
                    Pruning trade-off: AP (blue) and test loss (pink) versus
                    inference time. Points are annotated with the pruning rate.
                    Accuracy stays stable up to 40 % sparsity, marked as the
                    sweet spot.
                  </figcaption>
                </figure>
              </a>
            {/if}

            {#if project.id === "tablexai"}
              <a
                href={demo}
                style="text-decoration: none; color: var(--text-color);"
                target="_blank"
                rel="noopener noreferrer"
              >
                <figure class="project-figure">
                  <img
                    src={demo}
                    alt="Demo of the TableXAI pipeline."
                    loading="lazy"
                  />
                  <figcaption>
                    The complete Upload → Extraction → Output flow, directly in
                    the browser.
                  </figcaption>
                </figure>
              </a>
            {/if}

            {#each project.bullets as bullet}
              <ul class="bullet-list">
                <li>{bullet}</li>
              </ul>
            {/each}
            <div class="tech-pills">
              {#each project.techStack as ts}
                <span class="pill">{@html ts}</span>
              {/each}
            </div>
            {#if project.externaLink}
              <a
                href={project.externaLink}
                target="_blank"
                rel="noopener noreferrer"
                class="project-link"
              >
                View Project <MaterialSymbolsArrowOutward /></a
              >
            {/if}
            {#if project.id === "jetson-nano"}
              <a
                href={emllab}
                target="_blank"
                rel="noopener noreferrer"
                class="project-link"
                style="margin-left: 30px;"
              >
                View full results <MaterialSymbolsArrowOutward /></a
              >
            {/if}
          </div>
        </div>
      </div>
    {/each}
  </div>

  <div class="archive-divider">
    <h3>More Projects</h3>
  </div>

  <div class="accordion-container">
    {#each archive as project}
      <div class="accordion-item" id={project.id}>
        <button
          type="button"
          class="accordion-header {indexOpen === project.id
            ? 'is-open'
            : ''}"
          aria-expanded={indexOpen === project.id}
          onclick={() => toggleProject(project.id)}
        >
          <span class="header-left">
            <span class="project-year">{project.year}</span>
            <span class="project-title">{project.title}</span>
          </span>
          <span class="header-right">
            <span class="indicator">
              {#if indexOpen === project.id}
                <MdiChevronUp />
              {:else}
                <MdiChevronDown />
              {/if}
            </span>
          </span>
        </button>

        <div
          class="accordion-content {indexOpen === project.id ? 'open' : ''}"
          inert={indexOpen !== project.id}
        >
          <div class="content-inner">
            <p>{@html project.description}</p>
            {#each project.bullets as bullet}
              <ul class="bullet-list">
                <li>{bullet}</li>
              </ul>
            {/each}
            <div class="tech-pills">
              {#each project.techStack as ts}
                <span class="pill">{@html ts}</span>
              {/each}
            </div>
            {#if project.externaLink}
              <a
                href={project.externaLink}
                target="_blank"
                rel="noopener noreferrer"
                class="project-link"
              >
                View Project <MaterialSymbolsArrowOutward /></a
              >
            {/if}
          </div>
        </div>
      </div>
    {/each}
  </div>
</main>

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
