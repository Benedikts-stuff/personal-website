<script lang="ts">
  import penguin from "$lib/assets/penguin_02.png";
  import "../app.css";
  import "@fontsource-variable/space-grotesk";

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={penguin} />
</svelte:head>

{@render children()}
