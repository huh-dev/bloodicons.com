<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M6.35 13.62v3.91a1.3 1.3 0 0 0 2.61 0V16.31a.78.78 0 0 1 1.56 0v4.7a1.48 1.48 0 0 0 2.96 0v-4.7a.78.78 0 0 1 1.57 0v2.53a1.3 1.3 0 0 0 2.6 0V13.62Z"/><path fill-rule="evenodd" d="M5.04 2.74H18.96A1.74 1.74 0 0 1 20.7 4.48v7.83a1.74 1.74 0 0 1-1.74 1.74H5.04A1.74 1.74 0 0 1 3.3 12.31V4.48A1.74 1.74 0 0 1 5.04 2.74ZM6.43 5.96L9.39 8.39 6.43 10.83l1.22 1.48 4.7-3.92-4.7-3.91Zm6.27 4.35v1.83h4.69V10.31Z"/>'}/>
