<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M7 14v4.1a1.3 1.3 0 0 0 2.6 0V15.9a.6.6 0 0 1 1.2 0v5.5a1.3 1.3 0 0 0 2.6 0V15.9a.6.6 0 0 1 1.2 0v.7a1.2 1.2 0 0 0 2.4 0V14Z"/><path fill-rule="evenodd" d="M5.8 1.2H18.2A.8.8 0 0 1 19 2V3.2a.8.8 0 0 1-.8.8H5.8A.8.8 0 0 1 5 3.2V2a.8.8 0 0 1 .8-.8Z"/><path fill-rule="evenodd" d="M7 5.2H17v9.4H7Zm1.8 2V8.8H12V7.2Zm0 3.4v1.6H12V10.6Z"/>'}/>
