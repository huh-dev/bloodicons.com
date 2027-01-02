<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M11.3 14.35v6.49a.7.7 0 0 0 1.4 0V14.35Z"/><path fill="none" stroke="currentColor" stroke-width="1.84" stroke-linecap="round" stroke-linejoin="round" d="M10.23 5.82V3.92a1.77 1.77 0 0 1 3.54 0v1.9m-3.54 4.36v1.9a1.77 1.77 0 0 0 3.54 0v-1.9M12 5.55v4.9"/>'}/>
