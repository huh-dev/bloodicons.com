<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M5.95 15.85v6.1a.75.75 0 0 0 1.5 0v-6.1Zm10.6 0V19.6a.75.75 0 0 0 1.5 0V15.85Z"/><path d="M8.2 7a3.8 3.8 0 1 1 7.6 0A3.8 3.8 0 1 1 8.2 7ZM3.93 12.75a3.8 3.8 0 1 1 7.61 0 3.8 3.8 0 1 1-7.61 0Zm8.53 0a3.8 3.8 0 1 1 7.61 0 3.8 3.8 0 1 1-7.61 0ZM10.52 8.86h2.96l-.18 6.12 1.85 4.82H8.85l1.85-4.82Z"/>'}/>
