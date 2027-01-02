<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M7.35 7.85v3.56a.75.75 0 0 0 1.5 0V7.85Zm2.7-.5v5.09a.75.75 0 0 0 1.5 0V7.35Zm5.4 7.2v6.92a.65.65 0 0 0 1.3 0V14.55Z"/><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M11.11 18.7L17.04 4.98"/><path d="M17.89 3.45c-5.09-1.01-10 1.19-12.03 6.1C8.91 7.52 12.63 7.18 16.19 8.2Z"/><path fill="none" stroke="currentColor" stroke-width="1.86" stroke-linecap="round" stroke-linejoin="round" d="M13.48 12.94l2.71 1.19"/>'}/>
