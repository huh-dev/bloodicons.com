<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M5.6 14v2.15a1.48 1.48 0 0 0 2.95 0v-.36a.89.89 0 0 1 1.78 0v2.12a1.67 1.67 0 0 0 3.34 0V15.79a.89.89 0 0 1 1.78 0v5.43a1.48 1.48 0 0 0 2.95 0V14Z"/><path d="M6.2 1.2c-.55 0-1 .45-1 1V13.8c0 .55.45 1 1 1H17.8c.55 0 1-.45 1-1V2.2c0-.55-.45-1-1-1ZM8.11 4.22l7.84.01-.01 7.84H13.98V6.18H12.03l-.01 5.88H8.1Z"/>'}/>
