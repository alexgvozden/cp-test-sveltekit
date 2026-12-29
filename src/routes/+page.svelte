<script lang="ts">
  import { tipAt } from '#lib/tips';
  let index = $state(0);
  let shown = $state(tipAt(0));
  function next() {
    index += 1;
    shown = tipAt(index);
  }
</script>

<svelte:head><title>Trip tips</title></svelte:head>
<main>
  <h1>Trip tips</h1>
  <p>Small tips for a short trip, one at a time.</p>
  <p>{shown}</p>
  <button onclick={next}>Next tip</button>
</main>
