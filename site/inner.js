// The keys of the search on the docs and the about page. It opens on the front page, where the icons are.
addEventListener("keydown", (event) => {
  if (event.defaultPrevented || event.isComposing || event.altKey) return;
  const command = event.metaKey || event.ctrlKey;
  const k = event.key.toLowerCase() === "k" && command && !event.shiftKey;
  if (!k && (event.key !== "/" || command)) return;
  event.preventDefault();
  location.href = "../#search";
});
