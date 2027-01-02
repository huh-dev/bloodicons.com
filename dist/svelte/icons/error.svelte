<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M7.65 12.85v5.89a.95.95 0 0 0 1.9 0V12.85Zm3.25 1.5v2.11a1.1 1.1 0 0 0 2.2 0V14.35Zm3.55-1.3v8.59a.95.95 0 0 0 1.9 0V13.05Z"/><path fill-rule="evenodd" d="M12 1.2a6.8 6.8 0 1 0 0 13.6A6.8 6.8 0 0 0 12 1.2Zm.48.04L10.64 4.88 12.8 6.96 10.32 9.68l1.44 3.2.56-2.96L14.64 6.8 12.48 4.72l1.36-3.28Z"/>'}/>
