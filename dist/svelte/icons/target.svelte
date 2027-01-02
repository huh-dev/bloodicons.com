<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M9.67 12.35v5.78a.53.53 0 0 0 1.05 0V12.35Zm3.7 0V15.3a.53.53 0 0 0 1.05 0V12.35Z"/><path fill="none" stroke="currentColor" stroke-width="1.82" stroke-linecap="round" stroke-linejoin="round" d="M12 4.47a3.93 3.93 0 1 1 0 7.86 3.93 3.93 0 1 1 0-7.86Zm0-1.96V4.47m0 7.86v1.96M6.11 8.4H8.07m7.86 0h1.96"/><path d="M10.67 8.4a1.33 1.33 0 1 1 2.66 0 1.33 1.33 0 1 1-2.66 0Z"/>'}/>
