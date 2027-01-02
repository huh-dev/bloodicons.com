<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M7.35 10.75v3.63a.45.45 0 0 0 .9 0V10.75Zm8.35-.1V17.5a.5.5 0 0 0 1 0V10.65Z"/><path fill-rule="evenodd" d="M7.08 3.2h9.85l.54 4.38c0 3.46-2 5.47-4.37 5.83v4.2h2.73V19.8H8.17V17.61h2.74v-4.2c-2.38-.36-4.38-2.37-4.38-5.83ZM8.99 5.21L8.72 7.39h6.56l-.27-2.18Z"/>'}/>
