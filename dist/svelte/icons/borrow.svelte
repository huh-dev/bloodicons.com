<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M7 12.6v5.6a1.2 1.2 0 0 0 2.4 0V15.4a.4.4 0 0 1 .8 0v5.9a1.4 1.4 0 0 0 2.8 0V12.6Z"/><path fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M17.2 10a5.9 5.9 0 1 1-1.8-5.7"/><path fill-rule="evenodd" d="M20.4 1.3v6a.9.9 0 0 1-.9.9H13.6q-1.2-.1-.4-1.1l5.7-5.9q1.4-.3 1.5.1Z"/>'}/>
