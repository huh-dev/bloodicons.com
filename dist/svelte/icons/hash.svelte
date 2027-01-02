<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M9.05 13.65v5.79a.45.45 0 0 0 .9 0V13.65Zm5-.2v3.39a.45.45 0 0 0 .9 0V13.45Z"/><path fill="none" stroke="currentColor" stroke-width="2.09" stroke-linecap="round" stroke-linejoin="round" d="M10.3 2.28L8.75 13.72M15.24 2.28L13.7 13.72M6.44 5.68H18.03M5.97 10.32H17.56"/>'}/>
