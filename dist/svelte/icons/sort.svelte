<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M7.42 14.45v7.29a.57.57 0 0 0 1.15 0V14.45Zm8 0v4.03a.57.57 0 0 0 1.15 0V14.45Z"/><path fill-rule="evenodd" d="M11.55 3.44a.59.59 0 0 1 .9 0l4.61 5.54a.59.59 0 0 1-.45.96H7.39a.59.59 0 0 1-.45-.96Zm.9 16.12a.59.59 0 0 1-.9 0L6.94 14.02a.59.59 0 0 1 .45-.96h9.22a.59.59 0 0 1 .45.96Z"/>'}/>
