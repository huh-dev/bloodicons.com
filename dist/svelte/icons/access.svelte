<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M6.25 10.45v4.42a.75.75 0 0 0 1.5 0V10.45Zm5 5.5v6a.75.75 0 0 0 1.5 0v-6Zm4.6-5.4v2.49a.75.75 0 0 0 1.5 0V10.55Z"/><path d="M9.79 5.41a2.21 2.21 0 1 1 4.42 0 2.21 2.21 0 1 1-4.42 0Z"/><path fill="none" stroke="currentColor" stroke-width="2.58" stroke-linecap="round" stroke-linejoin="round" d="M5.91 9.47l6.09.92 6.09-.92M12 10.39v3.32l-2.95 4.8M12 13.71l2.95 4.8"/>'}/>
