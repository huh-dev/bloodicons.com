<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M6 10.4v6.77a1.38 1.38 0 0 0 2.77 0V15.23a.83.83 0 0 1 1.66 0v5.9a1.57 1.57 0 0 0 3.14 0v-5.9a.83.83 0 0 1 1.66 0v.28a1.38 1.38 0 0 0 2.77 0V10.4Z"/><path fill-rule="evenodd" d="M5.2 8A6.8 6.8 0 1 1 18.8 8 6.8 6.8 0 1 1 5.2 8ZM9.04 6.32a2.96 2.96 0 1 1 4.08 2.74v.78H10.96V7.28H12a.92.92 0 1 0-.92-.96Zm1.92 4.48h2.16v2H10.96Z"/>'}/>
