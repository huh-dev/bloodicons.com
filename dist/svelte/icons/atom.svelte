<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M9.25 15.45v5.14a.45.45 0 0 0 .9 0V15.45Zm2.25-1.2v4.13a.6.6 0 0 0 1.2 0V14.25Zm2.55 1.2v2.03a.45.45 0 0 0 .9 0V15.45Zm3.2-4.4V13.1a.45.45 0 0 0 .9 0V11.05Z"/><path d="M10.51 9.05a1.5 1.5 0 1 1 2.98 0 1.5 1.5 0 1 1-2.98 0Z"/><path fill="none" stroke="currentColor" stroke-width="1.27" stroke-linecap="round" stroke-linejoin="round" d="M5.13 9.05a6.88 2.77 0 1 1 13.75 0 6.88 2.77 0 1 1-13.75 0ZM8.56 3.1A6.88 2.77 60 1 1 15.44 15 6.88 2.77 60 1 1 8.56 3.1Zm6.88 0A2.77 6.88 30 1 1 8.56 15 2.77 6.88 30 1 1 15.44 3.1Z"/>'}/>
