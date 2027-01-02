<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M7.55 11.45v3.36a.75.75 0 0 0 1.5 0V11.45Zm7-2.2v5.19a.75.75 0 0 0 1.5 0V9.25Zm2.7-1.8v8.4a.75.75 0 0 0 1.5 0V7.45Z"/><path fill="none" stroke="currentColor" stroke-width="2.36" stroke-linecap="round" stroke-linejoin="round" d="M12 11v7.62"/><path fill-rule="evenodd" d="M11.09 12.27c-4.53.18-7.07-2.36-7.25-6.89 4.53-.18 7.07 2.36 7.25 6.89Zm1.82-2.36c.18-3.99 2.72-6.53 7.25-6.71-.18 4.54-2.72 6.89-7.25 6.71Z"/>'}/>
