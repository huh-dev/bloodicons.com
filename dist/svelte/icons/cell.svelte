<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M5.5 12.3v3.57a1.5 1.5 0 0 0 3 0V15.4a.9.9 0 0 1 1.8 0v2.32a1.7 1.7 0 0 0 3.4 0V15.4a.9.9 0 0 1 1.8 0v5.8a1.5 1.5 0 0 0 3 0V12.3Z"/><path fill-rule="evenodd" d="M2.54 8A9.46 6.8 0 1 1 21.46 8 9.46 6.8 0 1 1 2.54 8Zm5-1.06a4.46 2.13 0 1 1 8.92 0 4.46 2.13 0 1 1-8.92 0Z"/>'}/>
