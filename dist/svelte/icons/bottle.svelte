<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M9.63 14.45v7.34a.91.91 0 0 0 1.82 0V14.45Zm2.92 0v2.99a.91.91 0 0 0 1.82 0V14.45Z"/><path fill-rule="evenodd" d="M11.02 1.2h1.96a.42.42 0 0 1 .42.42V2.6a.42.42 0 0 1-.42.42H11.02a.42.42 0 0 1-.42-.42V1.62a.42.42 0 0 1 .42-.42Zm-.28 2.66h2.52V5.55c0 .84 1.83 1.26 1.83 3.08v5.33a.84.84 0 0 1-.85.84H9.76a.84.84 0 0 1-.84-.84V8.63c0-1.82 1.82-2.24 1.82-3.08Zm-.42 5.33h3.36v3.23H10.32Z"/>'}/>
