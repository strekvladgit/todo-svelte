<script lang="ts">
  import './button.scss'

  const { children} = $props();
</script>

<button class='button' type="submit">
  {@render children()}
</button>
