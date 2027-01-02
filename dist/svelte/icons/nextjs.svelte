<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M7.65 12.85v5.89a.95.95 0 0 0 1.9 0V12.85Zm3.25 1.5v2.11a1.1 1.1 0 0 0 2.2 0V14.35Zm3.47-.7v5.78a.53.53 0 0 0 1.05 0V13.65Z"/><path d="M15.78 13.65C14.7 14.38 13.4 14.8 12 14.8c-3.75 0-6.8-3.05-6.8-6.8S8.25 1.2 12 1.2 18.8 4.25 18.8 8c0 2.03-.89 3.85-2.3 5.1L10.42 5.28H9.28v5.44h.92V6.44ZM13.89 8.82l.9 1.17V5.28h-.9Z"/>'}/>
