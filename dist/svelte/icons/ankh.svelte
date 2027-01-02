<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M6.55 13.25v4.22a.75.75 0 0 0 1.5 0V13.25Zm2.05 0v.35q.5 0 .5.9v4.6a.5.5 0 0 0 1 0V14.5q0-.9.5-.9v-.35Zm6.05 0v.35q.5 0 .5.9v1.04a.75.75 0 0 0 1.5 0V14.5q0-.9.5-.9v-.35Z"/><path fill="none" stroke="currentColor" stroke-width="2.28" stroke-linecap="round" stroke-linejoin="round" d="M12 11.82C9.4 9.71 8.74 8.24 8.74 7.11a3.25 2.77 0 0 1 6.52 0c0 1.13-.66 2.6-3.26 4.71v6.84M6.96 12.48H17.05"/>'}/>
