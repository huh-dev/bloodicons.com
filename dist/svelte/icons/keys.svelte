<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M5.5 12.9v8.3a1.5 1.5 0 0 0 3 0V15.6a.9.9 0 0 1 1.8 0v.2a1.7 1.7 0 0 0 3.4 0v-.2a.9.9 0 0 1 1.8 0v2.8a1.5 1.5 0 0 0 3 0V12.9Z"/><path fill-rule="evenodd" d="M3.6 1.28H20.4A1.12 1.12 0 0 1 21.52 2.4V13.6a1.12 1.12 0 0 1-1.12 1.12H3.6A1.12 1.12 0 0 1 2.48 13.6V2.4A1.12 1.12 0 0 1 3.6 1.28ZM5.5 4.3V6.43H7.63V4.3Zm5.38 0V6.43h2.13V4.3Zm5.49 0V6.43H18.5V4.3ZM7.3 9.46v2.12h9.4V9.46Z"/>'}/>
