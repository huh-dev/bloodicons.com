<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M5.5 14.1v1.71a1.5 1.5 0 0 0 3 0 .9.81 0 0 1 1.8 0V21a1.7 1.7 0 0 0 3.4 0V15.9a.9.9 0 0 1 1.8 0v2.99a1.5 1.5 0 0 0 3 0V14.1Z"/><path fill-rule="evenodd" d="M5.85 1.2h12.3a.97.97 0 0 1 .97.97V13.83a.97.97 0 0 1-.97.97H5.85a.97.97 0 0 1-.97-.97V2.17a.97.97 0 0 1 .97-.97ZM6.98 3.95H8.44V5.41H6.98Zm2.59 0H16.7V5.41H9.57ZM6.98 7.27H8.44V8.73H6.98Zm2.59 0h4.54V8.73H9.57ZM6.98 10.59H8.44v1.46H6.98Zm2.59 0h5.99v1.46H9.57Z"/>'}/>
