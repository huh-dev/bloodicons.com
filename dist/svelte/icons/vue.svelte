<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M7.85 7.25v4.47a.45.45 0 0 0 .9 0V7.25Zm2.2 3.8v3.54a.45.45 0 0 0 .9 0V11.05Zm2.2 1.8v6.29a.45.45 0 0 0 .9 0V12.85Zm2.2-3.8V12.1a.45.45 0 0 0 .9 0V9.05Z"/><path d="M19.86 1.19H13.35L12 3.52 10.65 1.19H4.13L12 14.81ZM12 9.36L7.52 1.6h2.9L12 4.34 13.58 1.6h2.9Z"/>'}/>
