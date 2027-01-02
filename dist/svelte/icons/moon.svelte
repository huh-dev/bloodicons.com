<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M7.4 13v4.8a1.2 1.2 0 0 0 2.4 0V16.35a.45.45 0 0 1 .9 0v4.9a1.45 1.45 0 0 0 2.9 0V13Z"/><path fill-rule="evenodd" d="M20 10.2a8 8 0 1 1-8.8-8.9A6.4 6.4 0 0 0 20 10.2Z"/>'}/>
