<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M6.9 14v3.2a1.2 1.2 0 0 0 2.4 0V15.6a.6.6 0 0 1 1.2 0v5.6a1.5 1.5 0 0 0 3 0V15.7a.7.7 0 0 1 1.4 0v3.1a1.2 1.2 0 0 0 2.4 0V14Z"/><path fill-rule="evenodd" d="M12 1.2l8.6 2.4V8.5c0 4.2-3.4 7.3-8.6 9.1-5.2-1.8-8.6-4.9-8.6-9.1V3.6Zm-4.85 8l3.88 3.63 6.05-6.05-1.56-1.56-4.55 4.55L8.65 7.6Z"/>'}/>
