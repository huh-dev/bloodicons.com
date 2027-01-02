<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M5 11.95v6.59a.7.7 0 0 0 1.4 0V11.95Zm2.75-1.8v2.94a.45.45 0 0 0 .9 0V10.15Zm7.8 0V12.6a.45.45 0 0 0 .9 0V10.15Zm2.15 1.8v4.23a.7.7 0 0 0 1.4 0V11.95Z"/><path fill="none" stroke="currentColor" stroke-width="3.14" stroke-linecap="round" stroke-linejoin="round" d="M5.84 10.93L12 4.77l6.16 6.16"/>'}/>
