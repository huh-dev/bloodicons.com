<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M4.32 15.05v4.53a.57.57 0 0 0 1.15 0V15.05Zm14.03 0v7a.65.65 0 0 0 1.3 0v-7Z"/><path fill="none" stroke="currentColor" stroke-width="2.51" stroke-linecap="round" stroke-linejoin="round" d="M12 8.13V18.54M8.23 10.47h7.54M5.18 13.16c.36 3.41 3.05 5.38 6.82 5.38s6.46-1.97 6.82-5.38"/><path fill-rule="evenodd" d="M9.4 5.8a2.6 2.6 0 1 1 5.2 0 2.6 2.6 0 1 1-5.2 0Zm1.7 0a.9.9 0 1 1 1.8 0 .9.9 0 1 1-1.8 0Z"/>'}/>
