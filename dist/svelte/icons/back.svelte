<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M5.9 14.45v6.27a.6.6 0 0 0 1.2 0V14.45Zm7.7-3.7v2.9a.6.6 0 0 0 1.2 0v-2.9Zm2.5 1.7v4.73a.7.7 0 0 0 1.4 0V12.45Z"/><path fill-rule="evenodd" d="M18.46 2.91q0-1.36-1.26-.68l-7 4.76q-1.07.87 0 1.75l7 4.76q1.26.68 1.26-.68ZM8.26 1.55H5.54V13.79a1.36 1.36 0 0 0 2.72 0Z"/>'}/>
