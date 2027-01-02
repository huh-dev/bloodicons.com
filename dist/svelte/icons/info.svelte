<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M7.3 12.4v3.48a1.08 1.08 0 0 0 2.17 0v-.73a.65.65 0 0 1 1.3 0v6.32a1.23 1.23 0 0 0 2.46 0V15.15a.65.65 0 0 1 1.3 0v4.01a1.08 1.08 0 0 0 2.17 0V12.4Z"/><path fill-rule="evenodd" d="M5.2 8A6.8 6.8 0 1 1 18.8 8 6.8 6.8 0 1 1 5.2 8Zm5.68-1.12h2.24v5.28H10.88Zm0-3.2h2.24V5.76H10.88Z"/>'}/>
