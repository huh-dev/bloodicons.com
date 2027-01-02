<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M5.8 12.8v6.68a1.07 1.07 0 0 0 2.15 0V14.74a.64.64 0 0 1 1.28 0v1.58a1.22 1.22 0 0 0 2.44 0V14.74a.64.64 0 0 1 1.28 0v6.89a1.07 1.07 0 0 0 2.15 0V12.8Z"/><path fill="none" stroke="currentColor" stroke-width="2.43" stroke-linecap="round" stroke-linejoin="round" d="M12 3.13a4.87 4.87 0 1 1 0 9.74 4.87 4.87 0 1 1 0-9.74ZM6.46 13.54L17.54 2.46"/>'}/>
