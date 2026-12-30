// The skull in the header. Its eyes follow the pointer, and a click splashes, also when it leads to another page. How far things move is in site.css.
(() => {
  const link = document.getElementById("mark"), skull = link.firstElementChild;
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  // Where the pointer is, and where the skull looks: from -1 to 1 each way.
  let pointer = null, x = 0, y = 0, frame = 0;

  function look() {
    frame = 0;
    let toX = 0, toY = 0;
    if (pointer && !still.matches) {
      const box = skull.getBoundingClientRect();
      const dx = pointer.clientX - box.x - box.width / 2, dy = pointer.clientY - box.y - box.height / 2;
      const far = Math.max(Math.hypot(dx, dy), box.width / 2 + 70);
      toX = dx / far;
      toY = dy / far;
    }
    const there = still.matches || Math.abs(toX - x) + Math.abs(toY - y) < .004;
    x = there ? toX : x + (toX - x) * .2;
    y = there ? toY : y + (toY - y) * .2;
    skull.style.setProperty("--x", x.toFixed(3));
    skull.style.setProperty("--y", y.toFixed(3));
    if (!there) wake();
  }
  function wake() { frame ||= requestAnimationFrame(look); }
  function follow(event) {
    pointer = event;
    wake();
  }

  addEventListener("pointermove", follow, { passive: true });
  addEventListener("pointerdown", follow, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => follow(null));
  still.addEventListener("change", wake);

  function splash() {
    skull.classList.remove("splash");
    skull.getBoundingClientRect(); // so a click during a splash starts it over
    skull.classList.add("splash");
  }
  // On the docs and the about page the skull leads to the front page, which would cut the splash off. So it plays there instead.
  const SPLASH = "splash";
  link.addEventListener("click", (event) => {
    const leaves = !link.getAttribute("href").startsWith("#") && !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);
    if (leaves) sessionStorage.setItem(SPLASH, "1");
    else splash();
  });
  if (sessionStorage.getItem(SPLASH)) {
    sessionStorage.removeItem(SPLASH);
    splash();
  }
})();
