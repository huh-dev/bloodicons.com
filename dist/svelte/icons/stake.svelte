<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M9.95 15.65v3.96a.75.75 0 0 0 1.5 0V15.65Zm3.4-4.7v6.79a.75.75 0 0 0 1.5 0V10.95Zm3.67-4.7v7.48a.57.57 0 0 0 1.15 0V6.25Z"/><path fill-rule="evenodd" d="M14.13 3.55a.76.76 0 0 1 1.06-.18l2.79 1.96a.76.76 0 0 1 .19 1.05l-6.64 9.48-5.38 3.86a.28.28 0 0 1-.44-.3l1.78-6.39Zm.42 2.38l1.24.87-3.26 4.66-1.24-.87Z"/>'}/>
