<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M7.4 14.35v3.7a.8.8 0 0 0 1.6 0v-3.7Zm7.7 0v7.01a.8.8 0 0 0 1.6 0V14.35Z"/><path fill-rule="evenodd" d="M11.75 1.35a.3.3 0 0 1 .5 0l1.74 2.97a2.31 2.31 0 1 1-3.98 0Zm-3.9 7a.3.3 0 0 1 .51 0l1.74 2.96a2.31 2.31 0 1 1-3.99 0Zm7.79 0a.3.3 0 0 1 .51 0l1.73 2.96a2.31 2.31 0 1 1-3.98 0Z"/>'}/>
