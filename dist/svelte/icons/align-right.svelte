<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M11.7 15.35v2.63a.7.7 0 0 0 1.4 0V15.35Zm2.2.3V16q.5 0 .5.9v2.65a.8.8 0 0 0 1.6 0V16.9q0-.9.5-.9v-.35Zm3.4-.1V22a.7.7 0 0 0 1.4 0V15.55Z"/><path fill="none" stroke="currentColor" stroke-width="2.24" stroke-linecap="round" stroke-linejoin="round" d="M5.97 3.52H18.02M10.79 7.31h7.23M5.97 11.09H18.02m-5.5 3.79h5.5"/>'}/>
