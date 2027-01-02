<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M7.6 12.6v6.78a1.02 1.02 0 0 0 2.03 0V14.11a.61.61 0 0 1 1.22 0v1.92a1.15 1.15 0 0 0 2.3 0V14.11a.61.61 0 0 1 1.22 0v7.57a1.02 1.02 0 0 0 2.03 0V12.6Z"/><path fill-rule="evenodd" d="M6.76 8.49a5.24 5.24 0 1 1 10.48 0 5.24 5.24 0 1 1-10.48 0Zm4.46-3.25h1.56V8.21l1.77 1.7-1.13 1.13-2.2-2.12Z"/><path fill="none" stroke="currentColor" stroke-width="1.84" stroke-linecap="round" stroke-linejoin="round" d="M6.19 3.96L8.18 2.12m9.63 1.84L15.82 2.12M8.18 13.03l-.71.85m8.35-.85l.71.85"/>'}/>
