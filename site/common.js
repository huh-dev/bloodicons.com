// What every page uses: rows of buttons, copying, and the word that it worked.
const $ = (id) => document.getElementById(id);
const still = matchMedia("(prefers-reduced-motion: reduce)");

const pascal = (name) => name.replace(/(^|-)(\w)/g, (_, _dash, c) => c.toUpperCase());

const chosen = (group) => $(group).querySelector("[aria-pressed=true], [aria-selected=true]");

/** Makes a row of buttons where one is chosen at a time. */
function choose(group, then) {
  $(group).addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    for (const other of $(group).querySelectorAll("button")) other.setAttribute("aria-pressed", other === button);
    then?.(button);
  });
}

/** Makes a list that drops down from the button before it. The focus stays on that button, also while the arrow keys move through the list. */
function pick(id, then) {
  const list = $(id), box = list.parentElement, button = box.firstElementChild, options = [...list.children];
  const isOpen = () => box.classList.contains("open");
  let at = -1, typed = "", typing;
  options.forEach((option, i) => { option.id = `${id}-${i}`; });

  function point(to) {
    options[at]?.classList.remove("at");
    at = to;
    options[at]?.classList.add("at");
    if (at < 0) button.removeAttribute("aria-activedescendant");
    else button.setAttribute("aria-activedescendant", options[at].id);
  }
  function drop(open) {
    if (open) {
      // Upwards when it does not fit below the button, and does above it.
      const { top, bottom } = button.getBoundingClientRect(), tall = list.offsetHeight + 8;
      box.classList.toggle("up", bottom + tall > innerHeight && top > tall);
    }
    box.classList.toggle("open", open);
    button.setAttribute("aria-expanded", open);
    point(open ? options.indexOf(chosen(id)) : -1);
  }
  /** The next one that can be chosen, or where it was. */
  function step(from, by) {
    let to = from + by;
    while (options[to]?.disabled) to += by;
    return options[to] ? to : at;
  }

  button.addEventListener("click", () => drop(!isOpen()));
  list.addEventListener("mousedown", (event) => event.preventDefault());
  list.addEventListener("pointermove", (event) => {
    const to = options.indexOf(event.target.closest("button"));
    if (to >= 0 && to !== at && !options[to].disabled) point(to);
  });
  list.addEventListener("click", (event) => {
    const option = event.target.closest("button");
    if (!option) return;
    for (const other of options) other.setAttribute("aria-selected", other === option);
    button.firstElementChild.textContent = option.textContent;
    if (isOpen()) drop(false);
    then?.(option);
  });
  box.addEventListener("focusout", (event) => { if (!box.contains(event.relatedTarget)) drop(false); });
  // Safari does not focus a button that is clicked, so leaving is not enough to close it.
  document.addEventListener("pointerdown", (event) => { if (isOpen() && !box.contains(event.target)) drop(false); });
  button.addEventListener("keydown", (event) => {
    const { key } = event;
    if (event.metaKey || event.ctrlKey) return;
    if (key === "Tab") {
      if (isOpen()) options[at]?.click();
      return;
    }
    if (key === "Escape") {
      if (!isOpen()) return;
      drop(false);
    } else if (key === "Enter" || (key === " " && !typed)) {
      if (isOpen()) options[at]?.click();
      else drop(true);
    } else if (key === "ArrowUp" && event.altKey) {
      if (isOpen()) options[at]?.click();
    } else if (["ArrowDown", "ArrowUp", "Home", "End"].includes(key)) {
      const open = isOpen();
      if (!open) drop(true);
      if (key === "Home") point(step(-1, 1));
      else if (key === "End") point(step(options.length, -1));
      else if (open) point(step(at, key === "ArrowDown" ? 1 : -1));
    } else if (key.length === 1 && key !== "/" && !event.altKey) {
      if (!isOpen()) drop(true);
      clearTimeout(typing);
      typing = setTimeout(() => { typed = ""; }, 500);
      typed += key.toLowerCase();
      const to = options.findIndex((option) => !option.disabled && option.textContent.toLowerCase().startsWith(typed));
      if (to >= 0) point(to);
    } else return;
    event.preventDefault();
  });
}

/** What was picked, kept in this browser. Without storage it lasts as long as the page: it is only a preference. */
function keep(name, value) {
  try { localStorage.setItem(name, value); } catch { /* as above */ }
}
function kept(name) {
  try { return localStorage.getItem(name); } catch { return null; }
}
/** The package manager, which the front page and the docs share. */
const INSTALL_WITH = "install-with";

let hush;
function say(text, stamp) {
  clearTimeout(hush);
  const toast = $("toast");
  toast.replaceChildren(text);
  if (stamp) {
    const word = document.createElement("b");
    word.className = "stamped";
    word.textContent = stamp;
    toast.prepend(word, " ");
  }
  toast.classList.add("on");
  hush = setTimeout(() => toast.classList.remove("on"), stamp ? 2200 : 5000);
}

const BLOCKED = "the browser blocked copying. allow clipboard access and try again.";
/** Whether the text was copied. */
async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
async function copyAndSay(text, what) {
  if (await copy(text)) say(what, "copied");
  else say(BLOCKED);
}

// The header comes back when you scroll up. Without this it scrolls away with the page and stays there. Taken from header.js of bloodtrail.dev.
let held = false;
/** The page is about to scroll by itself, so the header stays as it is until the next scroll by hand. */
function holdHeader() { held = true; }
{
  const header = document.querySelector("header");
  // A phone scrolls past both ends and bounces back.
  const place = () => Math.max(0, Math.min(scrollY, document.documentElement.scrollHeight - innerHeight));
  let turned = place();
  addEventListener("scroll", () => {
    const now = place(), back = header.classList.contains("back");
    // At the top it is in its own place.
    if (!now) header.classList.remove("back");
    if (!now || held) { turned = now; return; }
    // From where the scrolling turned: a few pixels the other way are not meant. Near the top it is not gone yet.
    if (back ? now < turned : now > turned || now <= 140) turned = now;
    else if (Math.abs(now - turned) > 8) {
      header.classList.toggle("back", !back);
      turned = now;
    }
  }, { passive: true });

  // A link within the page, the Tab key and the back button scroll too, and the header would cover what they lead to.
  const jump = () => {
    holdHeader();
    header.classList.remove("back");
  };
  for (const type of ["wheel", "touchmove", "pointerdown"]) addEventListener(type, () => { held = false; }, { passive: true });
  addEventListener("keydown", (event) => {
    if (event.key === "Tab") jump();
    else held = false;
  });
  addEventListener("popstate", jump);
  document.addEventListener("click", (event) => { if (event.target.closest("a[href^='#']")) jump(); });
}

/** Has the server count this visit, once the page is seen. Reloading is no new visit, and neither is coming from another page here. */
const visit = (async () => {
  const [{ type } = {}] = performance.getEntriesByType("navigation");
  if (type !== "navigate" || document.referrer.startsWith(`${location.origin}/`)) return;
  if (document.hidden) await new Promise((seen) => document.addEventListener("visibilitychange", seen, { once: true }));
  return fetch("/api/visits", { method: "POST", keepalive: true });
})();
visit.catch(() => {});
