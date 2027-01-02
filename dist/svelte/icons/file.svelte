<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M5.5 14v4.7a1.5 1.5 0 0 0 3 0V16.2a.9.9 0 0 1 1.8 0V21a1.7 1.7 0 0 0 3.4 0V16.2a.9.9 0 0 1 1.8 0v.3a1.5 1.5 0 0 0 3 0V14Z"/><path fill-rule="evenodd" d="M5.4 1.2h8.4L19.6 7v7.6H4.4V2.2a1 1 0 0 1 1-1ZM7.2 6.4V8.1H12V6.4Zm0 3.6v1.7h9.6V10Z"/>'}/>
