<script lang="ts">
  import penguin from "$lib/assets/penguin_02.png";
  import "../app.css";
  import "@fontsource-variable/space-grotesk";
  import Header from "../components/Header.svelte";
  import SearchPopOver from "../components/SearchPopOver.svelte";

  let { children } = $props();
  let searchOpen: boolean = $state(false);
</script>

<svelte:head>
  <link rel="icon" href={penguin} />
</svelte:head>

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

{@render children()}
