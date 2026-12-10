<script lang="ts">
  import penguin from "$lib/assets/penguin_02.png";
  import "../app.css";
  import "@fontsource-variable/space-grotesk";
  import Header from "../components/Header.svelte";
  import SearchPopOver from "../components/SearchPopOver.svelte";
  import Footer from "../components/Footer.svelte";

  let { children } = $props();
  let searchOpen: boolean = $state(false);

  // Tooltips open on click (or Enter/Space) and close on a second click,
  // a click elsewhere, or Escape.
  function toggleTooltip(e: Event) {
    const target = e.target as Element;
    if (target.closest(".tooltiptext")) return; // links inside an open tooltip
    const trigger = target.closest(".tooltip");
    closeTooltips(trigger);
    const tip = trigger?.querySelector<HTMLElement>(".tooltiptext");
    if (!trigger || !tip || !trigger.classList.toggle("active")) return;

    // Shift the tooltip sideways so it never leaves the viewport.
    const pad = 8;
    const r = trigger.getBoundingClientRect();
    const left = r.left + r.width / 2 - tip.offsetWidth / 2;
    const right = left + tip.offsetWidth;
    const shift =
      Math.max(pad - left, 0) +
      Math.min(document.documentElement.clientWidth - pad - right, 0);
    tip.style.setProperty("--tip-shift", `${shift}px`);
  }

  function closeTooltips(except?: Element | null) {
    for (const open of document.querySelectorAll(".tooltip.active"))
      if (open !== except) open.classList.remove("active");
  }

  function tooltipKeys(e: KeyboardEvent) {
    if (e.key === "Escape") closeTooltips();
    else if (
      (e.key === "Enter" || e.key === " ") &&
      (e.target as Element).matches(".tooltip:not(button)")
    ) {
      e.preventDefault();
      toggleTooltip(e);
    }
  }
</script>

<svelte:document onclick={toggleTooltip} onkeydown={tooltipKeys} />

<svelte:head>
  <link rel="icon" href={penguin} />
  <title>Benedikt Engel | Machine Learning & Software Engineer</title>
  <meta
    name="description"
    content="Portfolio of Benedikt Engel, a Full Stack Developer and M.Sc. Computer Science student specializing in Machine Learning, Data Science, and Statistics."
  />

  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://benedikt-engel.me/" />
  <meta
    property="og:title"
    content="Benedikt Engel | Machine Learning & Software Engineer"
  />
  <meta
    property="og:description"
    content="Portfolio of Benedikt Engel, a Full Stack Developer and M.Sc. Computer Science student specializing in Machine Learning, Data Science, and Statistics."
  />
  <meta property="og:image" content="https://benedikt-engel.me/og-image.png" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:url" content="https://benedikt-engel.me/" />
  <meta
    name="twitter:title"
    content="Benedikt Engel | Machine Learning & Software Engineer"
  />
  <meta
    name="twitter:description"
    content="Portfolio of Benedikt Engel, a Full Stack Developer and M.Sc. Computer Science student specializing in Machine Learning, Data Science, and Statistics."
  />
  <meta name="twitter:image" content="https://benedikt-engel.me/og-image.png" />
</svelte:head>

<div class="app-layout">
  <Header onSearchOpen={() => (searchOpen = true)} />

  {#if searchOpen}
    <SearchPopOver
      onClose={() => {
        searchOpen = false;
      }}
    />
  {/if}

  <hr
    class="separator"
    style="border: none; border-top: 1px solid var(--color-border); margin: 30px auto; width: 100%; max-width: var(--container-width);"
  />

  <div class="main-content">
    {@render children()}
  </div>

  <hr
    class="separator"
    style="border: none; border-top: 1px solid var(--color-border); margin: 0px auto; width: 100%; max-width: var(--container-width);"
  />
  <Footer />
</div>

<style>
  .app-layout {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    /* hidden tooltips still take up layout space; don't let them widen the page */
    overflow-x: clip;
  }
  .main-content {
    flex: 1;
  }
</style>
