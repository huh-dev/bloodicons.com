<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M5.5 14v3.1a1.5 1.5 0 0 0 3 0v-.9a.9.9 0 0 1 1.8 0V21a1.7 1.7 0 0 0 3.4 0V16.2a.9.9 0 0 1 1.8 0v2.5a1.5 1.5 0 0 0 3 0V14Z"/><path fill-rule="evenodd" d="M4 1.2H20a2 2 0 0 1 2 2v9.4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V3.2a2 2 0 0 1 2-2Zm.91 3.99L8.01 7.9l-3.1 2.71 1.38 1.58 4.9-4.29-4.9-4.29ZM12.2 9.6H18v2H12.2Z"/>'}/>
