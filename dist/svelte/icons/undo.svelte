<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M9 14.15v2.31a.7.7 0 0 0 1.4 0V14.15Zm2.3.3v.35q.5 0 .5.9v5.66a.8.8 0 0 0 1.6 0V15.7q0-.9.5-.9v-.35Zm3.45-.8v4.9a.95.95 0 0 0 1.9 0v-4.9Z"/><path fill="none" stroke="currentColor" stroke-width="2.44" stroke-linecap="round" stroke-linejoin="round" d="M9.82 2.42L6.33 5.91 9.82 9.39M7.03 5.91h6.8a3.84 3.84 0 0 1 0 7.67H9.82"/>'}/>
