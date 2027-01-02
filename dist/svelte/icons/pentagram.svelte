<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M9.45 13.95v5.29a.45.45 0 0 0 .9 0V13.95Zm1.7.5v.35q.5 0 .5.9v.73a.45.45 0 0 0 .9 0V15.7q0-.9.5-.9v-.35Zm2.72-.6v3.8a.53.53 0 0 0 1.05 0v-3.8Z"/><path fill="none" stroke="currentColor" stroke-width="1.27" stroke-linecap="round" stroke-linejoin="round" d="M12 1.87l3.6 11.08L6.17 6.11H17.83L8.4 12.95Zm0 0a6.13 6.13 0 1 1 0 12.26A6.13 6.13 0 1 1 12 1.87Z"/>'}/>
