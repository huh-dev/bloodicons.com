<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M9.95 10.25v3.97a.45.45 0 0 0 .9 0V10.25Zm2.2 2.2v2.68a.45.45 0 0 0 .9 0V12.45Zm2.25 1.8v6.07a.6.6 0 0 0 1.2 0V14.25Z"/><path fill="none" stroke="currentColor" stroke-width="2.76" stroke-linecap="round" stroke-linejoin="round" d="M14.71 2.58L9.29 8l5.42 5.42"/>'}/>
