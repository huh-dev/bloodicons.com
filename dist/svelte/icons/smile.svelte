<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M8 13v3.11a.92.92 0 0 0 1.85 0v-.96a.55.55 0 0 1 1.1 0v6.5a1.05 1.05 0 0 0 2.1 0v-6.5a.55.55 0 0 1 1.1 0v4.2a.92.92 0 0 0 1.85 0V13Z"/><path fill-rule="evenodd" d="M5.2 8A6.8 6.8 0 1 1 18.8 8 6.8 6.8 0 1 1 5.2 8ZM8.64 4.64H10.4V6.88H8.64Zm4.96 0h1.76V6.88H13.6ZM7.84 8.8h8.32a4.16 4.16 0 0 1-8.32 0Z"/>'}/>
