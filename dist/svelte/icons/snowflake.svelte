<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M9.75 13.35v3.37a.45.45 0 0 0 .9 0V13.35Zm2.2.7v5.49a.45.45 0 0 0 .9 0V14.05Zm3.2-1.6V14.4a.45.45 0 0 0 .9 0V12.45Z"/><path fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" d="M12 8V1.92M10.12 2.94L12 4.82l1.88-1.88M12 8l5.26-3.04M15.45 3.84l-.69 2.57 2.57.69M12 8l5.26 3.04m.07-2.14l-2.57.69.69 2.57M12 8v6.08m1.88-1.02L12 11.18l-1.88 1.88M12 8L6.74 11.04m1.81 1.12l.69-2.57L6.67 8.9M12 8L6.74 4.96M6.67 7.1l2.57-.69-.69-2.57"/>'}/>
