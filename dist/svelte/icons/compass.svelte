<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M6.8 11.8v5.6a1.2 1.2 0 0 0 2.4 0V15.22a.72.72 0 0 1 1.44 0v6.12a1.36 1.36 0 0 0 2.72 0V15.22a.72.72 0 0 1 1.44 0v.54a1.2 1.2 0 0 0 2.4 0V11.8Z"/><path fill-rule="evenodd" d="M5.2 8A6.8 6.8 0 1 1 18.8 8 6.8 6.8 0 1 1 5.2 8ZM15.75 4.25L13.41 9.41 8.25 11.75l2.34-5.16ZM11.06 8a.94.94 0 1 1 1.88 0 .94.94 0 1 1-1.88 0Z"/>'}/>
