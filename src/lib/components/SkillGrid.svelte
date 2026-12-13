<!--
  @component
  Five-column skills grid of the home page, rendered from `skillCategories`.
  Each skill is a tooltip trigger; opening/closing is handled in +layout.svelte.
-->
<script lang="ts">
  import { skillCategories } from "$lib/data/skills";
</script>

<div class="container skills-container">
  {#each skillCategories as category (category.title)}
    <div class="skill-column">
      <h4 class="skill-header">{category.title}</h4>
      <ul class="skill-list">
        {#each category.skills as skill (skill.name)}
          <li>
            <button type="button" class="list-item tooltip">
              <span
                class="skill-icon"
                style={skill.color ? `color: ${skill.color};` : undefined}
                ><skill.icon /></span
              >{skill.name}
              <span class="tooltiptext">Used in: {skill.usedIn}</span>
            </button>
          </li>
        {/each}
      </ul>
    </div>
  {/each}
</div>

<style>
  .skills-container {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    max-width: var(--container-width);
    margin: 20px auto 0 auto;
    margin-top: 3rem;
  }

  .skill-column {
    padding: 16px;
    border-right: 1px solid var(--color-border);
  }
  .skill-column:last-child {
    border-right: none;
  }

  .skill-header {
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--color-muted);
    margin-top: 0;
    margin-bottom: 12px;
  }

  .skill-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .list-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 6px 8px;
    font-size: 0.9rem;
    font-weight: 500;
    color: var(--color-text);
    background-color: transparent;
    width: 100%;
    border: none;
    font-family: inherit;
    text-align: left;
    border-radius: 0px;
    cursor: help;
    transition:
      background-color 0.2s ease,
      border-radius 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  .list-item:hover {
    background-color: var(--color-hover);
    border-radius: 24px;
  }

  .skill-icon {
    display: flex;
    font-size: 1.1rem;
    opacity: 0.8;
  }

  @media (max-width: 768px) {
    .skills-container {
      grid-template-columns: repeat(2, 1fr);
    }
    .skill-column {
      border-bottom: 1px solid var(--color-border);
    }
  }
</style>
