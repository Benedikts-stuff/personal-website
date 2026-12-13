<!--
  @component
  Site footer with copyright, a back-to-top button and the imprint link.
-->
<script lang="ts">
  import MaterialSymbolsKeyboardDoubleArrowUp from "~icons/material-symbols/keyboard-double-arrow-up";
</script>

<footer
  class="container"
  style="display: flex; justify-content: space-between; text-align: center; padding: 10px; width: 100%; max-width: var(--container-width); margin: 20px auto 0 auto;"
>
  <span>© 2026 Benedikt Engel</span>
  <button
    class="back-to-top"
    onclick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
  >
    <MaterialSymbolsKeyboardDoubleArrowUp /> Back to Top <MaterialSymbolsKeyboardDoubleArrowUp
    />
  </button>
  <a href="/imprint" style="text-decoration: none; color: inherit;">Imprint</a>
</footer>

<style>
  .back-to-top {
    display: flex;
    align-items: center;
    gap: 4px;
    margin-right: 45px;
    background: transparent;
    border: none;
    color: var(--color-text);
    font-size: 0.85rem;
    cursor: pointer;
    border-radius: 0px;
    transition: all 0.2s cubic-bezier(0.2, 0.8, 0.2, 1);
    align-items: center;
  }

  .back-to-top:hover {
    background-color: var(--color-hover);
    border-radius: 24px;
  }

  .back-to-top:active {
    transform: scale(0.95);
  }
</style>
