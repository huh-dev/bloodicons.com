<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M5.5 14.1v1.71a1.5 1.5 0 0 0 3 0 .9.81 0 0 1 1.8 0V21a1.7 1.7 0 0 0 3.4 0V15.9a.9.9 0 0 1 1.8 0v2.99a1.5 1.5 0 0 0 3 0V14.1Z"/><path fill="none" stroke="currentColor" stroke-width="1.81" stroke-linecap="round" stroke-linejoin="round" d="M9.36 4.25V2.93a.82.82 0 0 1 .83-.82h3.62a.82.82 0 0 1 .83.82V4.25"/><path fill-rule="evenodd" d="M4.42 5.24a.99.99 0 0 1 .99-.99H18.59a.99.99 0 0 1 .99.99V8.7H4.42Zm0 4.62h6.26v1.81h2.64V9.86h6.26v3.95c0 .55-.44.99-.99.99H5.41c-.55 0-.99-.44-.99-.99ZM11.51 8.7h.98V9.86h-.98Z"/>'}/>
