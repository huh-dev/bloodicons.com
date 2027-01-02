<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M8.9 13.85v2.01a.7.7 0 0 0 1.4 0V13.85Zm2.7-1.4v6.67a.6.6 0 0 0 1.2 0V12.45Zm4.87-.8V12q.5 0 .5.9v1.97a.53.53 0 0 0 1.05 0V12.9q0-.9.5-.9v-.35Z"/><path fill="none" stroke="currentColor" stroke-width="1.94" stroke-linecap="round" stroke-linejoin="round" d="M11.25 4.71l1.12-1.12a2.84 2.84 0 0 1 4.04 4.04L15.29 8.75m-2.54 2.54l-1.12 1.12A2.84 2.84 0 0 1 7.59 8.37L8.71 7.25"/><path fill="none" stroke="currentColor" stroke-width="1.49" stroke-linecap="round" stroke-linejoin="round" d="M8.71 1.95V3.07M5.95 4.71H7.07m8.22 9.34V12.93m2.76-1.64H16.93"/>'}/>
