<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M4.15 12.15v4.32a.75.75 0 0 0 1.5 0V12.15Zm5.27 2.1v6.79a.57.57 0 0 0 1.15 0V14.25Zm8.73-2.1v2.39a.75.75 0 0 0 1.5 0V12.15Z"/><path d="M8.06 11.5a3.94 3.94 0 1 1 7.88 0 3.94 3.94 0 1 1-7.88 0Z"/><path fill="none" stroke="currentColor" stroke-width="2.22" stroke-linecap="round" stroke-linejoin="round" d="M12 4.31V5.34m5.08 1.08l-.72.72m2.83 4.36H18.16m-1.08 5.08l-.72-.72M12 18.69V17.66M6.92 16.58l.72-.72M4.81 11.5H5.84M6.92 6.42l.72.72"/>'}/>
