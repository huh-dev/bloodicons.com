<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M9.8 13.25v2.81a.7.7 0 0 0 1.4 0V13.25Zm2.2 1.2v.35q.5 0 .5.9v4.62a.6.6 0 0 0 1.2 0V15.7q0-.9.5-.9v-.35Zm2.97-.9v3.72a.53.53 0 0 0 1.05 0V13.55Z"/><path fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" d="M5.86 2.13v3.4a3.4 3.4 0 0 0 6.8 0V2.13m-3.4 6.8v1.85a3.86 3.86 0 0 0 7.57 0V8.93"/><path fill-rule="evenodd" d="M14.59 6.92a2.24 2.24 0 1 1 4.48 0 2.24 2.24 0 1 1-4.48 0Zm1.47 0a.77.77 0 1 1 1.54 0 .77.77 0 1 1-1.54 0Z"/>'}/>
