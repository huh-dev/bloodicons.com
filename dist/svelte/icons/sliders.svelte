<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M5.1 12.75v4.53a.8.8 0 0 0 1.6 0V12.75Zm3.2 1.6v7.01a.8.8 0 0 0 1.6 0V14.35Zm3.27-1.6V14.8a.53.53 0 0 0 1.05 0V12.75Z"/><path fill="none" stroke="currentColor" stroke-width="2.33" stroke-linecap="round" stroke-linejoin="round" d="M4.71 4.11H19.29M4.71 11.89H19.29"/><path fill-rule="evenodd" d="M12 4.11a2.91 2.91 0 1 1 5.83 0 2.91 2.91 0 1 1-5.83 0ZM6.17 11.89a2.91 2.91 0 1 1 5.83 0 2.91 2.91 0 1 1-5.83 0Z"/>'}/>
