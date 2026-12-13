<!--
  @component
  Site header: the name types itself on load, then the navigation, the search button and
  the light/dark switch (the theme itself is applied before first paint in app.html).
-->
<script lang="ts">
  import { page } from "$app/state";
  import MdiMagnify from "~icons/mdi/magnify";
  import MdiLightbulbOff from "~icons/mdi/lightbulb-off";
  import MdiLightbulbOn from "~icons/mdi/lightbulb-on";
  import { fade } from "svelte/transition";
  import { RESUME_PATH, SITE_NAME } from "$lib/config/site";

  let isMenuOpen: boolean = $state(false);
  let shown: string = $state("");

  let { onSearchOpen }: { onSearchOpen: () => void } = $props();

  const name: string = SITE_NAME;

  function toggleMenu() {
    isMenuOpen = !isMenuOpen;
  }

  let isDark = $state(
    typeof document !== "undefined" &&
      document.documentElement.dataset.theme === "dark",
  );

  function toggleTheme() {
    isDark = !isDark;
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }

  interface NavLink {
    href: string;
    label: string;
    /** Opens in a new tab without client-side routing (the resume PDF). */
    external?: boolean;
  }

  const links: NavLink[] = [
    { href: "/", label: "Home" },
    { href: RESUME_PATH, label: "Resume", external: true },
    { href: "/projects", label: "Projects" },
    { href: "/publications", label: "Publications" },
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
  <a
    href="/"
    class="logo logo-typing"
    style="text-align: left; background: none;"
    aria-label={name}
  >
    {shown}<span class="cursor" aria-hidden="true"></span>
  </a>

  <button
    class="menu-toggle"
    onclick={toggleMenu}
    aria-label="Toggle navigation"
    aria-expanded={isMenuOpen}
    aria-controls="navMenu"
  >
    <span></span>
    <span></span>
    <span></span>
  </button>

  <nav
    class="nav-menu"
    style="max-width: 100vw;"
    class:active={isMenuOpen}
    id="navMenu"
  >
    <ul>
      {#each links as link (link.href)}
        <li>
          {#if link.external}
            <a
              href={link.href}
              onclick={toggleMenu}
              target="_blank"
              rel="noopener noreferrer"
              data-sveltekit-reload>{link.label}</a
            >
          {:else}
            <a
              href={link.href}
              onclick={toggleMenu}
              class:active={page.url.pathname === link.href}>{link.label}</a
            >
          {/if}
        </li>
      {/each}
      <li>
        <div class="search-container">
          <button
            class="search-button"
            aria-label="Search"
            onclick={() => {
              onSearchOpen();
              toggleMenu();
            }}
            in:fade={{ duration: 150, delay: 200 }}
            ><MdiMagnify
              class="icon"
              style="color: var(--magnify-color);"
            /></button
          >
          <button
            class="search-button"
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            onclick={toggleTheme}
          >
            {#if isDark}
              <MdiLightbulbOff class="icon" />
            {:else}
              <MdiLightbulbOn class="icon" />
            {/if}
          </button>
        </div>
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
    min-width: 220px;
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
    display: flex;
    flex: 1;
    align-items: center;
    justify-content: center;
    padding: 0.5rem 1rem;
    height: 100%;
    color: var(--color-text);
    transition: background-color 0.2s ease;
  }

  .search-button:hover {
    background-color: var(--color-hover);
  }

  .search-container {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 100%;
  }

  .search-container {
    display: flex;
    justify-content: center;
    align-items: center;
    padding-left: 50px;
    width: 100%;
  }

  a {
    color: inherit;
    text-decoration: none;
    padding: 0.5rem 1rem;
    transition: color 0.2s;
  }

  a:hover {
    color: var(--color-text);
    background-color: var(--color-hover);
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
    width: 100%;
  }

  .logo {
    font-weight: bold;
    font-size: 24px;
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
    gap: 1rem;
    height: 100%;
    align-items: stretch;
    background-color: var(--color-bg);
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
    color: var(--color-text);
    background-color: var(--color-hover);
  }

  @media screen and (max-width: 963px) {
    .menu-toggle {
      display: flex;
    }

    .nav-menu {
      display: none;
      position: absolute;
      top: 70px;
      left: 0;
      right: 0;
      background: var(--color-bg);
      border-top: none;
      border-bottom: 1px solid var(--color-muted);
      height: auto;
      z-index: 10;
    }

    .nav-menu ul {
      flex-direction: column;
      height: auto;
      gap: 0;
    }

    .nav-menu li {
      padding: 15px 20px;
      justify-content: center;
    }

    .nav-menu li + li {
      border-left: none;
      border-top: 1px solid var(--color-muted);
    }

    .nav-menu.active {
      display: block;
    }

    .search-container {
      padding-left: 0;
    }

    :global(.icon) {
      height: 20px;
      width: 20px;
      align-items: center;
      justify-content: center;
    }
  }
</style>
