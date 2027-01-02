<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M14.75 9.65v7.9a.75.75 0 0 0 1.5 0V9.65Zm2.7 1.9V15.1a.75.75 0 0 0 1.5 0V11.55Z"/><path fill-rule="evenodd" d="M3.7 15.29a4.51 4.51 0 1 1 9.02 0 4.51 4.51 0 1 1-9.02 0Zm2.88 0a1.63 1.63 0 1 1 3.26 0 1.63 1.63 0 1 1-3.26 0Z"/><path fill="none" stroke="currentColor" stroke-width="2.69" stroke-linecap="round" stroke-linejoin="round" d="M11.66 11.84l7.3-7.3M15.5 8l2.69 2.69"/>'}/>
