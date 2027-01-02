<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M7.8 11.8v7.24a1.03 1.03 0 0 0 2.05 0V13.82a.62.62 0 0 1 1.24 0V15.7a1.16 1.16 0 0 0 2.32 0V13.82a.62.62 0 0 1 1.24 0v7.5a1.03 1.03 0 0 0 2.05 0V11.8Z"/><path fill-rule="evenodd" d="M5.2 7.38a5.54 5.54 0 1 1 11.07 0 5.54 5.54 0 1 1-11.07 0Zm2.69-.94h5.69V8.33H7.89Z"/><path fill="none" stroke="currentColor" stroke-width="2.53" stroke-linecap="round" stroke-linejoin="round" d="M15.16 11.81l2.38 2.38"/>'}/>
