<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M13.25 13.15v7.02a.65.65 0 0 0 1.3 0V13.15Zm2.4-.7v2.98a.75.75 0 0 0 1.5 0V12.45Zm2.5-.7v4.21a.65.65 0 0 0 1.3 0V11.75Z"/><path fill="none" stroke="currentColor" stroke-width="1.81" stroke-linejoin="round" d="M5.21 4.11l13.58 7.24-6.34 1.71-2.91 5.83Z"/>'}/>
