<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M6.6 11.5v4.14a1.25 1.25 0 0 0 2.49 0v-.49a.75.75 0 0 1 1.5 0v6.14a1.41 1.41 0 0 0 2.82 0V15.15a.75.75 0 0 1 1.5 0v3.81a1.25 1.25 0 0 0 2.49 0V11.5Z"/><path fill-rule="evenodd" d="M5.2 8A6.8 6.8 0 1 1 18.8 8 6.8 6.8 0 1 1 5.2 8Zm5.76-4.32h2.08V7.52l2.56 2.56-1.44 1.44-3.2-3.12Z"/>'}/>
