<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M5.57 14.25v5.58a.53.53 0 0 0 1.05 0V14.25Zm2.38-1v2.8a.95.95 0 0 0 1.9 0v-2.8Zm3.2-2v3.97a.45.45 0 0 0 .9 0V11.25Z"/><path fill-rule="evenodd" d="M15 1.5a.88.88 0 0 1 1.25 0L18.5 3.75A.88.88 0 0 1 18.5 5l-1 1L14 2.5ZM13.07 3.44l3.49 3.49-6.55 6.56-4.05 1.22a.53.53 0 0 1-.67-.67L6.51 9.99Z"/>'}/>
