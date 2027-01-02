<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M7.07 12.65v3.9a.53.53 0 0 0 1.05 0v-3.9Zm4.58 2v5.19a.45.45 0 0 0 .9 0V14.65Zm4.32-2V14.9a.53.53 0 0 0 1.05 0V12.65Z"/><path fill="none" stroke="currentColor" stroke-width="1.99" stroke-linecap="round" stroke-linejoin="round" d="M12 2.44v2.3m4.11-.6L14.48 5.76m3.33 2.49h-2.3m.6 4.11l-1.63-1.63M12 14.06v-2.3m-4.11.6l1.62-1.63M6.19 8.25H8.48M7.89 4.14L9.51 5.76"/>'}/>
