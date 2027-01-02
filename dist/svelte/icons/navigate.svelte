<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M4.15 10.55V14.4a.75.75 0 0 0 1.5 0V10.55Zm2.9.9v7.6a.75.75 0 0 0 1.5 0v-7.6Z"/><path d="M19.05 3.31a.87.87 0 0 1 1.14 1.14L14.24 19.23a.87.87 0 0 1-1.65-.07l-1.9-6.35-6.35-1.9a.87.87 0 0 1-.07-1.65Z"/>'}/>
