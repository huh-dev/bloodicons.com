<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M8.5 10.75v4.93a.7.7 0 0 0 1.4 0V10.75Zm2.9 3.3v6.27a.6.6 0 0 0 1.2 0V14.05Zm2.65-1.4V15.1a.45.45 0 0 0 .9 0V12.65Z"/><path fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" d="M8.37 4.91l7.26 6.18-3.4 2.78V2.13l3.4 2.78-7.26 6.18"/>'}/>
