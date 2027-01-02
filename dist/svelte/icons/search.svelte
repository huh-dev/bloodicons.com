<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M5.6 12.6v4.6a1.2 1.2 0 0 0 2.4 0V15.25a.45.45 0 0 1 .9 0v6a1.45 1.45 0 0 0 2.9 0V12.6Z"/><path fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" d="M15.5 8.4a5.6 5.6 0 1 1-11.2 0 5.6 5.6 0 1 1 11.2 0ZM14.8 13L20 18"/>'}/>
