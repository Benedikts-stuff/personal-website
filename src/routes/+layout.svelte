<script lang="ts">
  import penguin from "$lib/assets/penguin_02.png";
  import "../app.css";
  import "@fontsource-variable/space-grotesk";
  import Header from "../components/Header.svelte";
  import SearchPopOver from "../components/SearchPopOver.svelte";
  import Footer from "../components/Footer.svelte";

  let { children } = $props();
  let searchOpen: boolean = $state(false);
</script>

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
  }
  .main-content {
    flex: 1;
  }
</style>
