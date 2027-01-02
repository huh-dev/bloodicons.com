<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M6.7 13.5v2.45a1.22 1.22 0 0 0 2.45 0v-.42a.73.73 0 0 1 1.46 0v5.78a1.39 1.39 0 0 0 2.78 0V15.53a.73.73 0 0 1 1.46 0v3.58a1.22 1.22 0 0 0 2.45 0V13.5Z"/><path fill-rule="evenodd" d="M12 1.2a3.32 3.32 0 1 0 0 6.63A3.32 3.32 0 0 0 12 1.2ZM6.03 14.8c0-3.32 2.49-5.64 5.97-5.64s5.97 2.32 5.97 5.64Z"/>'}/>
