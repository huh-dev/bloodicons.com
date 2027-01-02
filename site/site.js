// Groups and copying. The blood is in blood.js, how the icons react in touch.js, an open icon in icon.js, the search in search.js. The icons themselves are in the page, so they show without this.
const items = [...document.querySelectorAll("[data-find]")];
/** Shows the icons of one group, or all of them. */
function filter({ dataset: { group } }) {
  // The panel stays in view, so the first icons may be far above the window.
  const past = $("icons").getBoundingClientRect().top < parseFloat(getComputedStyle($("side")).top);
  for (const item of items) item.hidden = !!group && item.dataset.group !== group;
  const count = items.filter((item) => !item.hidden).length;
  $("found").textContent = count === 1 ? "1 icon" : `${count} icons`;
  if (!past) return;
  holdHeader();
  document.querySelector(".shelf").scrollIntoView();
}

/** An icon answers: one of the gallery with its signature, a large one wobbles. Where motion is reduced it only dims for a moment. */
function answer(place) {
  if (!still.matches) return place.matches(".tile") ? wakeTile(place) : window.wobble?.(place);
  place.classList.add("dims");
  setTimeout(() => place.classList.remove("dims"), 200);
}

pick("managers", (button) => {
  const code = $("install").firstElementChild;
  code.textContent = code.title = button.dataset.command;
});
// In the dialog of an icon. The search and the copy buttons follow it.
choose("formats");
pick("groups", filter);
// The groups in the footer. Without this they lead to the icons, unfiltered.
$("group-links").addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  $("groups").querySelector(`[data-group="${link.dataset.group}"]`).click();
  $("groups").previousElementSibling.focus({ preventScroll: true });
  holdHeader();
  document.querySelector(".shelf").scrollIntoView();
});

$("install").addEventListener("click", () => copyAndSay($("install").firstElementChild.textContent, "the install command"));

$("icons").addEventListener("click", (event) => {
  const tile = event.target.closest(".tile");
  if (tile) open(tile.dataset.name);
});
$("icons").addEventListener("pointerover", (event) => {
  const tile = event.target.closest(".tile");
  if (!tile || tile.contains(event.relatedTarget)) return;
  // A finger does not point, but it presses.
  if (event.pointerType !== "touch" || !still.matches) answer(tile);
});
$("icons").addEventListener("focusin", ({ target }) => { if (target.matches(".tile:focus-visible")) answer(target); });

// The name of the icon that is pointed at, or has the focus. It is one stamp, that slides from icon to icon.
// It lies over the grid and lets the pointer through, so the icon under it still reacts. A finger points at nothing, so there every name shows.
(() => {
  const grid = $("icons"), stamp = $("called");
  let at = null;
  function call(tile) {
    // It slides from the icon before, and is simply there when there was none.
    stamp.classList.toggle("slides", !!at && !!tile);
    at = tile;
    stamp.classList.toggle("on-icon", !!tile);
    if (!tile) return;
    const item = tile.parentElement;
    stamp.textContent = tile.dataset.name;
    stamp.style.setProperty("--x", `${item.offsetLeft + item.offsetWidth / 2}px`);
    stamp.style.setProperty("--y", `${item.offsetTop + item.offsetHeight}px`);
  }
  grid.addEventListener("pointerover", (event) => {
    const tile = event.target.closest(".tile");
    if (tile && tile !== at && event.pointerType !== "touch") call(tile);
  });
  grid.addEventListener("focusin", ({ target }) => { if (target.matches(".tile:focus-visible")) call(target); });
  grid.addEventListener("pointerleave", () => call(grid.querySelector(".tile:focus-visible")));
  grid.addEventListener("focusout", () => call(grid.querySelector(".tile:hover")));
  addEventListener("resize", () => { if (at) call(at); });
})();
