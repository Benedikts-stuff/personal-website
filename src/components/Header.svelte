<script lang="ts">
  import { page } from "$app/state";
  import MdiMagnify from "~icons/mdi/magnify";
  import MdiClose from "~icons/mdi/close";
  import { slide, fade } from "svelte/transition";

  let isMenuOpen: boolean = $state(false);
  let isSearchOpen: boolean = $state(false);
  let shown: string = $state("");

  const name: string = "Benedikt Engel";

  function toggleSearch() {
    isSearchOpen = !isSearchOpen;
  }

  function focusNow(node: HTMLElement) {
    node.focus();
  }

  function toggleMenu() {
    isMenuOpen = !isMenuOpen;
  }

  const links: [string, string][] = [
    ["/", "Home"],
    ["/resume", "Resume"],
    ["/projects", "Projects"],
    ["/publications", "Publications"],
  ];

  $effect(() => {
    if (shown !== name) {
      const timer = setTimeout(
        () => (shown = name.slice(0, shown.length + 1)),
        120,
      );
      return () => clearTimeout(timer);
    }
  });
</script>

<header class="site-header container">
  <span class="logo logo-typing" style="text-align: left;" aria-label={name}>
    {shown}<span class="cursor" aria-hidden="true"></span>
  </span>

  <button
    class="menu-toggle"
    onclick={toggleMenu}
    aria-label="Toggle navigation"
  >
    <span></span>
    <span></span>
    <span></span>
  </button>

  <nav class="nav-menu" class:active={isMenuOpen} id="navMenu">
    <ul>
      {#each links as [link, name]}
        <li>
          <a href={link} class:active={page.url.pathname === link}>{name}</a>
        </li>
      {/each}
      <li>
        {#if !isSearchOpen}
          <div
            style="display: flex; justify-content: center; align-items: center; padding-left: 50px"
          >
            <button
              class="search-button"
              onclick={toggleSearch}
              in:fade={{ duration: 150, delay: 200 }}
              ><MdiMagnify class="icon" /></button
            >
          </div>
        {:else}
          <div style="display: flex; align-items: center;">
            <input
              style="height: 30px; min-width: 200px; width: 200px; padding-left: 20px; border-color: blue; border-radius: 15px;"
              type="text"
              placeholder="Search..."
              transition:slide={{ duration: 200 }}
              use:focusNow
            />
            <button class="search-button" onclick={toggleSearch}
              ><MdiClose class="icon" />
            </button>
          </div>
        {/if}
      </li>
    </ul>
  </nav>
</header>

<style>
  :global(.icon) {
    height: 20px;
    width: 20px;
    align-items: center;
  }

  .logo-typing {
    display: inline-flex;
    align-items: center;
    white-space: nowrap;
    min-width: 160px;
  }

  .cursor {
    display: inline-block;
    width: 2px;
    height: 1.2em;
    background-color: currentColor;
    margin-left: 4px;
    animation: blink 0.8s 9 forwards steps(1);
  }

  @keyframes blink {
    0%,
    49% {
      background-color: currentColor;
    }
    50%,
    100% {
      background-color: transparent;
    }
  }

  .search-button {
    background: none;
    border: none;
    cursor: pointer;
  }

  a {
    color: #666;
    text-decoration: none;
    padding: 0.5rem 1rem;
    transition: color 0.2s;
  }

  a:hover {
    color: #000;
  }

  a.active {
    font-weight: bold;
    background-color: rgb(252 190 3 / 70%);
  }

  .site-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 20px auto 0 auto;
    max-width: var(--container-width, 1200px);
    height: 50px;
    position: relative;
    gap: 5rem;
  }

  .logo {
    font-weight: bold;
    font-size: 20px;
  }

  .menu-toggle {
    display: none;
    flex-direction: column;
    justify-content: space-between;
    width: 30px;
    height: 21px;
    background: transparent;
    border: none;
    cursor: pointer;
    padding: 0;
  }

  .menu-toggle span {
    height: 3px;
    width: 100%;
    background-color: var(--color-text);
    transition: all 0.3s ease;
  }

  .nav-menu {
    height: 100%;
    flex: 1;
  }

  .nav-menu ul {
    display: flex;
    list-style: none;
    margin: 0;
    padding: 0;
    gap: 0.5rem;
    height: 100%;
    align-items: stretch;
  }

  .nav-menu li {
    display: flex;
    flex: 1;
    align-items: stretch;
  }

  .nav-menu li + li {
    border-left: none;
  }

  .nav-menu a {
    flex: 1;
    justify-content: center;
    text-decoration: none;
    color: inherit;
    display: flex;
    align-items: center;
    padding: 0.5rem 0.75rem;
    height: 100%;
    transition:
      color 0.2s,
      background-color 0.2s;
  }

  .nav-menu a:hover {
    color: #000;
    background-color: #f5f5f5;
  }

  @media screen and (max-width: 963px) {
    .menu-toggle {
      display: flex;
    }

    .nav-menu {
      display: none;
      position: absolute;
      top: 70px;
      left: -1px;
      right: -1px;
      background: #fff;
      border: solid;
      border-top: none;
      height: auto;
      z-index: 10;
    }

    .nav-menu ul {
      flex-direction: column;
      height: auto;
    }

    .nav-menu li {
      padding: 15px 20px;
      justify-content: center;
    }

    .nav-menu li + li {
      border-left: none;
      border-top: 1px solid #000;
    }

    .nav-menu:global(.active) {
      display: block;
    }
  }
</style>
