<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M8 12.95v3.8a.8.8 0 0 0 1.6 0v-3.8Zm6.3 1.3v7.11a.8.8 0 0 0 1.6 0V14.25Z"/><path fill-rule="evenodd" d="M6.91 1.2h3.86V11.55a1.93 1.93 0 0 1-3.86 0Zm6.32 0h3.86V12.87a1.93 1.93 0 0 1-3.86 0Z"/>'}/>
