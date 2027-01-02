<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M4 13.15v2.59a.6.6 0 0 0 1.2 0V13.15Zm2.5 1.2v3.83a.6.6 0 0 0 1.2 0V14.35Zm9.8 0v2.3a.6.6 0 0 0 1.2 0v-2.3Zm2.5-1.2v6.57a.6.6 0 0 0 1.2 0V13.15Z"/><path fill="none" stroke="currentColor" stroke-width="1.56" stroke-linecap="round" stroke-linejoin="round" d="M7.08 7.59a3.19 3.19 0 1 1 0 6.39 3.19 3.19 0 1 1 0-6.39Zm9.84 0a3.19 3.19 0 1 1 0 6.39 3.19 3.19 0 1 1 0-6.39ZM7.08 10.7L9.54 4.97h5.25L12 10.7H7.08m9.84 0L14.13 2.02H16.1M8.4 4.64h2.13"/>'}/>
