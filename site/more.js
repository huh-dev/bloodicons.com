// Shows the icons 24 at a time. The next are let in well before the bottom is reached, and rise into place as they are scrolled to.
// Every icon is in the page, so without this they are all there from the start. While the icons are filtered, all that match show.
(() => {
  const BATCH = 24, AHEAD = 1200;
  const grid = document.getElementById("icons"), more = document.getElementById("more");
  const cards = [...grid.children];
  let shown = BATCH;

  /** Lets the next cards in. They wait unseen until they are scrolled to, unless `atOnce`. */
  function add(atOnce) {
    for (const card of cards.slice(shown, shown + BATCH)) {
      card.classList.remove("later");
      if (atOnce) continue;
      card.classList.add("unseen");
      seen.observe(card);
    }
    shown += BATCH;
    refresh();
  }

  function refresh() {
    const paged = !grid.querySelector(":scope > [hidden]");
    grid.classList.toggle("paged", paged);
    more.hidden = !paged || shown >= cards.length;
    // Watched afresh each time, so that it is noticed when the bottom is still in view.
    bottom.unobserve(more);
    if (!more.hidden) bottom.observe(more);
  }

  const seen = new IntersectionObserver((entries) => {
    const now = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target);
    if (!now.length) return;
    const top = Math.min(...now.map((card) => card.offsetTop)), left = grid.firstElementChild.offsetLeft;
    for (const card of now) {
      seen.unobserve(card);
      card.classList.remove("unseen");
      if (!grid.classList.contains("paged")) continue;
      const row = Math.round((card.offsetTop - top) / card.offsetHeight), column = Math.round((card.offsetLeft - left) / card.offsetWidth);
      card.style.setProperty("--wait", `${row * 40 + column * 30}ms`);
      card.classList.add("rise");
    }
  }, { threshold: .12 });

  const bottom = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) add();
  }, { rootMargin: `0px 0px ${AHEAD}px` });

  grid.addEventListener("animationend", ({ target }) => {
    if (!target.classList.contains("rise")) return;
    target.classList.remove("rise");
    target.style.removeProperty("--wait");
  });

  // An open icon can be stepped on to one that is not in yet. Its card must be there to take the focus when it closes.
  document.getElementById("icon")?.addEventListener("close", () => {
    const name = document.getElementById("icon-name").textContent;
    const at = cards.findIndex((card) => card.querySelector(".tile").dataset.name === name);
    while (at >= shown) add(true);
  });

  for (const card of cards.slice(BATCH)) card.classList.add("later");
  new MutationObserver(refresh).observe(grid, { subtree: true, attributeFilter: ["hidden"] });
  refresh();
})();
