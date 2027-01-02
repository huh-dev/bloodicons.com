<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M5.5 14v2.5a1.5 1.5 0 0 0 3 0v-.3a.9.9 0 0 1 1.8 0V21a1.7 1.7 0 0 0 3.4 0V16.2a.9.9 0 0 1 1.8 0v2.5a1.5 1.5 0 0 0 3 0V14Z"/><path fill-rule="evenodd" d="M2.8 1.2H21.2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2.8a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1Z"/><path fill-rule="evenodd" d="M3 6.5H21v6.9a1.2 1.2 0 0 1-1.2 1.2H4.2A1.2 1.2 0 0 1 3 13.4ZM8.8 8.6v1.9h6.4V8.6Z"/>'}/>
