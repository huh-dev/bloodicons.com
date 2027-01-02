<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M6.05 12.35v3.04a.45.45 0 0 0 .9 0V12.35Zm2.25 1.9v6.07a.6.6 0 0 0 1.2 0V14.25Zm6.3 0v3.93a.6.6 0 0 0 1.2 0V14.25Zm2.45-1.6V15.2a.45.45 0 0 0 .9 0V12.65Z"/><path fill="none" stroke="currentColor" stroke-width="2.97" stroke-linecap="round" stroke-linejoin="round" d="M8.6 2.69L3.82 8 8.6 13.31M15.4 2.69L20.18 8 15.4 13.31"/>'}/>
