<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M8.5 14.25v6.07a.6.6 0 0 0 1.2 0V14.25Zm2.55-1.7v3.19a.45.45 0 0 0 .9 0V12.55Zm2.2-2.2V12.9a.45.45 0 0 0 .9 0V10.35Z"/><path fill="none" stroke="currentColor" stroke-width="2.76" stroke-linecap="round" stroke-linejoin="round" d="M9.29 2.58L14.71 8 9.29 13.42"/>'}/>
