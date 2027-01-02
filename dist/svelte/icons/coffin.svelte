<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M7.4 14v4.8a1.2 1.2 0 0 0 2.4 0V15.75a.45.45 0 0 1 .9 0V21.4a1.3 1.3 0 0 0 2.6 0V15.75a.45.45 0 0 1 .9 0V16.8a1.2 1.2 0 0 0 2.4 0V14Z"/><path fill-rule="evenodd" d="M8.4 1.2h7.2L20 5.6l-2.4 9H6.4L4 5.6ZM11 3.6v2H8.8V7.5H11v4.7h2V7.5h2.2V5.6H13v-2Z"/>'}/>
