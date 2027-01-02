<!-- Made by `blood run build.main` from icons/. Do not edit. -->
<script>
  let { shapes, size = 24, drop, ...rest } = $props();
  const named = $derived(rest["aria-label"] || rest["aria-labelledby"]);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" role={named ? "img" : undefined} aria-hidden={named ? undefined : "true"} {...rest} style:--drop={drop}>{@html shapes}</svg>
