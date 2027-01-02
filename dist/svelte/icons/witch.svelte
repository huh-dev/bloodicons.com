<script>
  import Icon from "../Icon.svelte";
  let props = $props();
</script>

<Icon {...props} shapes={'<path fill="var(--drop,currentColor)" d="M5.5 12.7v8.5a1.5 1.5 0 0 0 3 0V15.6a.9.9 0 0 1 1.8 0v.2a1.7 1.7 0 0 0 3.4 0v-.2a.9.9 0 0 1 1.8 0v2.8a1.5 1.5 0 0 0 3 0V12.7Z"/><path fill-rule="evenodd" d="M14.14 1.2l1.22 9.01H8.64l1.83-5.34ZM9.44 7.77h5.59l.18 1.38H8.94ZM4.67 12.51c1.52-1.22 4.27-1.38 7.33-1.38s5.81.16 7.33 1.38c-.91 1.68-3.82 2.29-7.33 2.29s-6.42-.61-7.33-2.29Z"/>'}/>
