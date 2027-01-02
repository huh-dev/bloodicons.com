<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M6.25 12.55v6.19a.45.45 0 0 0 .9 0V12.55Zm5.2-1.1v3.28a.45.45 0 0 0 .9 0V11.45Zm4.9-1v4.57a.45.45 0 0 0 .9 0V10.45Z"/><path fill-rule="evenodd" d="M8.67 1.84c.86 4 .14 8.59-2.72 12.59.57-4.29.57-8.44 2.72-12.59Zm4.58-.29c1.01 4.58 0 9.59-3.15 13.6.72-4.72.72-9.02 3.15-13.6Zm4.44.29c.86 4 .14 8.59-2.72 12.59.57-4.29.57-8.44 2.72-12.59Z"/>'}/>
