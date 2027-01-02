<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M6.65 15.05v6.9a.75.75 0 0 0 1.5 0v-6.9Zm7.4.3v2.98a.75.75 0 0 0 1.5 0V15.35Zm2.8-2.4v4.6a.45.45 0 0 0 .9 0v-4.6Z"/><path d="M7.98 3.88l2.4 1.03L12.09 3.2 13.8 4.91l2.39-1.03V8.16a4.11 4.11 0 0 1-8.21 0Z"/><path fill="none" stroke="currentColor" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round" d="M12.09 12.61v6.16"/><path fill-rule="evenodd" d="M11.23 17.57c-2.91.18-4.79-1.36-5.13-4.27 2.91-.17 4.79 1.37 5.13 4.27Zm1.71-1.53c.17-2.57 2.05-4.11 4.97-4.11-.18 2.74-2.06 4.28-4.97 4.11Z"/>'}/>
