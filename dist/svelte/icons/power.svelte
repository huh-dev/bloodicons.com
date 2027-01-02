<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M8.3 13.35v5.03a.8.8 0 0 0 1.6 0V13.35Zm2.9 1v2.23a.8.8 0 0 0 1.6 0V14.35Zm2.97-.7v5.88a.53.53 0 0 0 1.05 0V13.65Z"/><path fill="none" stroke="currentColor" stroke-width="2.27" stroke-linecap="round" stroke-linejoin="round" d="M8.37 4.52a5.29 5.29 0 1 0 7.26 0M12 2.33V7.92"/>'}/>
