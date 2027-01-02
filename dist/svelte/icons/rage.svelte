<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M13.35 14.05v5.49a.45.45 0 0 0 .9 0V14.05Zm2.65-3v3.32a.7.7 0 0 0 1.4 0V11.05Z"/><path d="M11.3 7.38a.32.32 0 0 1 .45-.37l6.56 3.54a.32.32 0 0 1-.07.59l-2.82.77a.32.32 0 0 0-.2.17l-1.31 2.55a.32.32 0 0 1-.59-.05Z"/><path fill="none" stroke="currentColor" stroke-width="1.74" stroke-linecap="round" stroke-linejoin="round" d="M10.7 2.07V3.81M6.35 6.5H8.09M7.3 3.1L8.64 4.44"/>'}/>
