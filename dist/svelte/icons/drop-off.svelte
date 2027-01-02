<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M8.5 12.85v3a.6.6 0 0 0 1.2 0v-3Zm2.5 1.4V18.8a1.1 1.1 0 0 0 2.2 0V14.25Zm5.3-.8v6.77a.6.6 0 0 0 1.2 0V13.45Z"/><path fill-rule="evenodd" d="M10.11 3.86l1.38-2.35a.6.6 0 0 1 1.03 0l3.56 6.08a4.74 4.74 0 0 1 .64 2.87ZM8.27 6.99l-.35.6a4.74 4.74 0 0 0 7.04 6.1Z"/><path fill="none" stroke="currentColor" stroke-width="1.76" stroke-linecap="round" stroke-linejoin="round" d="M6.32 2.55L17.68 13.92"/>'}/>
