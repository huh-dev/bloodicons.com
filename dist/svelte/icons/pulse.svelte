<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M5.5 14v4.1a1.5 1.5 0 0 0 3 0V16.2a.9.9 0 0 1 1.8 0V21a1.7 1.7 0 0 0 3.4 0V16.2a.9.9 0 0 1 1.8 0v.3a1.5 1.5 0 0 0 3 0V14Z"/><path fill-rule="evenodd" d="M4 1.2H20a2 2 0 0 1 2 2v9.4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V3.2a2 2 0 0 1 2-2Zm.4 8.1H8.54L9.96 6.62l3.29 6.99L15.54 9.3H19.6V7.5H14.46L13.35 9.59 10.04 2.58 7.46 7.5H4.4Z"/>'}/>
