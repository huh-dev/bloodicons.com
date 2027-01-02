<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M7.7 12.25v1.89a.6.6 0 0 0 1.2 0V12.25Zm2 0v.35q.5 0 .5.9v2.72a.8.8 0 0 0 1.6 0V13.5q0-.9.5-.9v-.35Zm6.15 2.2v5.09a.45.45 0 0 0 .9 0V14.45Z"/><path fill="none" stroke="currentColor" stroke-width="2.16" d="M8.45 1.2V11.55H18.8M5.2 4.45H15.55V14.8"/>'}/>
