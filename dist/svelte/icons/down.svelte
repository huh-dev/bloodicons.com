<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M8.95 9.75v3.97a.45.45 0 0 0 .9 0V9.75Zm2.25 2.2v6.59a.7.7 0 0 0 1.4 0V11.95Zm2.75-1.8V12.7a.45.45 0 0 0 .9 0V10.15Z"/><path fill="none" stroke="currentColor" stroke-width="3.14" stroke-linecap="round" stroke-linejoin="round" d="M5.84 4.77L12 10.93l6.16-6.16"/>'}/>
