<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M8 9v6.8a1.2 1.2 0 0 0 2.4 0V11.95a.65.65 0 0 1 1.3 0V21.3a1.4 1.4 0 0 0 2.8 0V9Z"/><path fill-rule="evenodd" d="M1.4 2.6H15.2v8H11.4c-5 0-8.4-2.8-10-8Z"/><path fill-rule="evenodd" d="M16.6 2.6h5a1.2 1.2 0 0 1 1.2 1.2V5.6a1.2 1.2 0 0 1-1.2 1.2h-5Z"/>'}/>
