<script>
  let { children, variant = "default" } = $props();
</script>

<div class="info-pill {variant}">
  {@render children()}
</div>

<style>
  .info-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 14px;
    border-radius: 100px;
    font-family: system-ui, sans-serif;
    font-size: 0.875rem;
    font-weight: 500;
  }

  .default {
    background: #f0f4f8;
    border: 1px solid #d9e2ec;
    color: #334e68;
  }
  .alert {
    background: #ffe3e3;
    border: 1px solid #ffb3b3;
    color: #c92a2a;
  }
  .dark {
    background: #1f2937;
    border: 1px solid #374151;
    color: #f9fafb;
  }
</style>
