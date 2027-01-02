<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M3.1 13.35v6.67a.6.6 0 0 0 1.2 0V13.35Zm2.5 1v2.6a.6.6 0 0 0 1.2 0v-2.6Zm2.5-.7v4.33a.7.7 0 0 0 1.4 0V13.65Zm3.85-1.7v2.49a.95.95 0 0 0 1.9 0V11.95Z"/><path d="M7.41 8a4.59 4.59 0 1 1 9.18 0A4.59 4.59 0 1 1 7.41 8Z"/><path fill="none" stroke="currentColor" stroke-width="1.78" stroke-linecap="round" stroke-linejoin="round" d="M6.56 9.53c-2.21 1.53-3.06 2.89-2.55 3.74 1.02 1.53 5.95 0 10.54-2.89s6.29-6.29 5.44-7.65c-.6-.94-2.38-.76-4.59.17"/>'}/>
