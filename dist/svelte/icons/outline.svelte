<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M4.92 6.05v4.58a.57.57 0 0 0 1.15 0V6.05Zm5.43 7.9v7.3a.75.75 0 0 0 1.5 0v-7.3Zm7.27-.7V15.4a.57.57 0 0 0 1.15 0V13.25Z"/><path d="M10.62 5.09a1.89 1.89 0 1 1 3.79 0 1.89 1.89 0 1 1-3.79 0Z"/><path fill="none" stroke="currentColor" stroke-width="2.49" stroke-linecap="round" stroke-linejoin="round" d="M5.98 5.61L9.59 9.05h4.3l4.13 3.44M10.45 9.05l-.17 3.96-3.96 2.06v3.44m4.13-5.5h2.58l3.44 5.16"/>'}/>
