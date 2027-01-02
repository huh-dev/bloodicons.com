<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M6.05 15.65V19.7a.75.75 0 0 0 1.5 0V15.65Zm10.2.1v6.2a.75.75 0 0 0 1.5 0v-6.2Z"/><path d="M12 3.2c1.47 3.32 7.38 5.72 7.38 9.78a3.87 3.87 0 0 1-6.27 2.95c.18 1.66.73 2.76 2.02 3.87H8.86c1.29-1.11 1.85-2.21 2.03-3.87a3.87 3.87 0 0 1-6.27-2.95c0-4.06 5.9-6.46 7.38-9.78Z"/>'}/>
