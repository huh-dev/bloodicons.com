<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M7.6 9.35V15.4a.5.5 0 0 0 1 0V9.35Zm6.25 6v3.83a.45.45 0 0 0 .9 0V15.35Z"/><path fill-rule="evenodd" d="M11.65 3.2h.7a.88.88 0 0 1 .89.88V6.2a.88.88 0 0 1-.89.88h-.7a.88.88 0 0 1-.89-.88V4.08a.88.88 0 0 1 .89-.88ZM8.29 7.79h7.42a.71.71 0 0 1 .7.71v.7a.71.71 0 0 1-.7.71H8.29a.71.71 0 0 1-.71-.71V8.5a.71.71 0 0 1 .71-.71Zm1.06 3h5.3v4.95L12 19.8 9.35 15.74Zm1.94 1.24h1.42v3.53H11.29Z"/>'}/>
