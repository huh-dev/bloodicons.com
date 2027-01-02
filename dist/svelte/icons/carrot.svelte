<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M5.65 14.05v5.39a.45.45 0 0 0 .9 0V14.05Zm2.2-1.4v3.1a.95.95 0 0 0 1.9 0v-3.1Zm3.25-1.1v4.13a.6.6 0 0 0 1.2 0V11.55Z"/><path d="M5.18 14.92L8.66 6.94a3.26 3.26 0 1 1 4.5 4.5Z"/><path fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" d="M14.63 5.47l1.79-1.79m-3.48.78l.22-2.25m2.48 4.95l2.25-.22"/>'}/>
