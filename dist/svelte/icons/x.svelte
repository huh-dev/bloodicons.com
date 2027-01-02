<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M6.75 13.35v4.07a.45.45 0 0 0 .9 0V13.35Zm6.8-.6V15.7a.45.45 0 0 0 .9 0V12.75Zm1.9 1.7v.35q.5 0 .5.9v3.84a.45.45 0 0 0 .9 0V15.7q0-.9.5-.9v-.35Z"/><path d="M13.27 6.96L18.22 1.2H17.05l-4.31 5-3.43-5H5.35l5.19 7.56L5.35 14.8H6.52l4.54-5.28 3.63 5.28h3.96ZM11.66 8.83l-.53-.76L6.94 2.08H8.75l3.38 4.84.52.75 4.4 6.29H15.24Z"/>'}/>
