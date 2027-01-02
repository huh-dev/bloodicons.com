<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M9.45 14.65v5.19a.45.45 0 0 0 .9 0V14.65Zm1.7-2.4v.35q.5 0 .5.9v1.24a.45.45 0 0 0 .9 0V13.5q0-.9.5-.9v-.35Zm2.7 2.4V16.6a.45.45 0 0 0 .9 0V14.65Z"/><path fill="none" stroke="currentColor" stroke-width="1.62" stroke-linecap="round" stroke-linejoin="round" d="M8.89 2.39c0 4.28 6.22 4.02 6.22 7.9 0 1.69-.65 2.85-.91 4.02m.91-11.92c0 4.28-6.22 4.02-6.22 7.9 0 1.69.65 2.85.91 4.02"/><path fill="none" stroke="currentColor" stroke-width="1.17" stroke-linecap="round" stroke-linejoin="round" d="M10.06 3.56h3.88m-3.75 8.42h3.62"/>'}/>
