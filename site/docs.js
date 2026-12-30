// The docs. What is picked is filled in in the code, and the line beside the text follows what you read.
// Which format shows is CSS, so that works without this. The line and the colours in code are taken from bloodtrail.dev.
const main = $("main"), shown = $("shown"), ways = $("ways");
const picked = { name: "arena", size: 48, colour: "#f23652" };

/** Writes what is picked wherever the page has a place for it. */
function fill() {
  const words = { ...picked, pascal: pascal(picked.name) };
  for (const place of main.querySelectorAll("[data-is]")) place.textContent = words[place.dataset.is];
  const percent = (picked.size - 16) / .8;
  $("size-now").textContent = `${picked.size}px`;
  $("size").style.setProperty("--at", `calc(${percent}% + ${11 - percent * .22}px)`);
  $("size").setAttribute("aria-valuetext", `${picked.size} pixels`);
  shown.style.width = shown.style.height = `${picked.size}px`;
  // A file has one colour.
  const plain = ways.querySelector(":checked").value === "svg", dry = !shown.querySelector("[fill^=var]");
  shown.style.setProperty("--drop", plain ? "currentColor" : picked.colour);
  $("dry").textContent = dry ? `${picked.name} has no blood of its own.` : plain ? "SVG files have one colour." : "";
}

choose("picks", (button) => {
  picked.name = button.value;
  shown.innerHTML = button.firstElementChild.innerHTML;
  fill();
});
choose("colours", (button) => {
  picked.colour = button.value;
  fill();
});
$("size").addEventListener("input", () => {
  picked.size = Number($("size").value);
  fill();
});

// The format is kept in the address, so a link shows the same code.
{
  const asked = new URLSearchParams(location.search).get("format");
  for (const way of ways.querySelectorAll("input")) if (way.value === asked) way.checked = true;
  ways.addEventListener("change", ({ target }) => {
    const address = new URL(location.href);
    if (target.defaultChecked) address.searchParams.delete("format");
    else address.searchParams.set("format", target.value);
    history.replaceState(null, "", address);
    fill();
    soon();
  });
}

// Strings, keywords and signs. Comments and strings with something picked in them are marked up by hand.
const WORDS = /("[^"\n]*"|#[\da-f]{6}\b)|\b(import|from|let)\b|([^\w\s$@'"`]+)/g;
const COMMANDS = /()^(npm|pnpm|yarn|bun|blood|cp)\b/gm;
function tint(code, words) {
  for (const node of [...code.childNodes]) {
    if (node.nodeType !== Node.TEXT_NODE) continue;
    const parts = [];
    let end = 0;
    for (const found of node.data.matchAll(words)) {
      const span = document.createElement("span");
      span.className = found[1] ? "s" : found[2] ? "k" : "p";
      span.textContent = found[0];
      parts.push(node.data.slice(end, found.index), span);
      end = found.index + found[0].length;
    }
    node.replaceWith(...parts, node.data.slice(end));
  }
}

// What you install with is kept in this browser. Without storage it lasts as long as the page.
{
  const KEPT = "install-with", ADD = { npm: "npm install", pnpm: "pnpm add", yarn: "yarn add", bun: "bun add" };
  const managers = [...main.querySelectorAll("[data-with]")];
  const installWith = (name) => {
    for (const manager of managers) manager.setAttribute("aria-pressed", manager.dataset.with === name);
    for (const command of main.querySelectorAll("[data-install]")) {
      command.textContent = `${ADD[name]} ${command.dataset.install}`;
      tint(command, COMMANDS);
    }
  };
  for (const manager of managers) manager.addEventListener("click", () => {
    installWith(manager.dataset.with);
    try { localStorage.setItem(KEPT, manager.dataset.with); } catch { /* it is only a preference */ }
  });
  let kept = null;
  try { kept = localStorage.getItem(KEPT); } catch { /* as above */ }
  installWith(Object.hasOwn(ADD, kept) ? kept : "npm");
}

for (const block of main.querySelectorAll(".block")) {
  const code = block.querySelector("code"), name = block.querySelector("figcaption"), button = document.createElement("button");
  tint(code, block.matches(".shell") ? COMMANDS : WORDS);
  let reset;
  button.type = "button";
  button.textContent = "copy";
  button.setAttribute("aria-label", `Copy the code, ${name.textContent}`);
  button.addEventListener("click", async () => {
    if (!await copy(code.textContent)) return say(BLOCKED);
    button.textContent = "copied";
    button.classList.add("stamped");
    $("said").textContent = "copied";
    clearTimeout(reset);
    reset = setTimeout(() => {
      button.textContent = "copy";
      button.classList.remove("stamped");
      $("said").textContent = "";
    }, 2000);
  });
  block.append(button);
}
fill();

// The chapters and parts on the line, in the order of the text.
const stops = [...document.querySelectorAll(".line li > a")].map((link) => {
  const item = link.closest(".line > ul > li");
  return { link, item, chapter: link.parentElement === item, title: $(link.hash.slice(1)) };
});
let waiting = 0, going = null;
function reading() {
  // The last parts may be too short to reach the top of the window.
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 4, line = atEnd ? innerHeight * .6 : 200;
  return stops.findLast(({ title }) => title.getBoundingClientRect().top < line) ?? stops[0];
}
/** Marks the chapter and the part being read, and the ones above as read. */
function mark() {
  waiting = 0;
  const now = going ?? reading();
  let past = true;
  for (const stop of stops) {
    if (stop === now || (stop.chapter && stop.item === now.item)) stop.link.setAttribute("aria-current", "true");
    else stop.link.removeAttribute("aria-current");
    if (stop.chapter) stop.item.classList.toggle("reading", stop.item === now.item);
    stop.link.classList.toggle("past", past);
    if (stop === now) past = false;
  }
}
function soon() { waiting ||= requestAnimationFrame(mark); }
addEventListener("scroll", soon, { passive: true });
addEventListener("resize", soon);
// A part that was picked stays marked where the page has no room to scroll it to the top, until the next scroll by hand.
document.addEventListener("click", (event) => {
  const link = event.target.closest("a[href^='#']"), stop = link && stops.find(({ title }) => title.id === link.hash.slice(1));
  if (!stop || event.metaKey || event.ctrlKey || event.shiftKey) return;
  going = stop;
  soon();
});
for (const type of ["wheel", "touchmove", "keydown", "pointerdown"]) addEventListener(type, () => { going = null; }, { passive: true });
going = stops.find(({ title }) => `#${title.id}` === location.hash) ?? null;
mark();
// The code and the typeface are in now, which moved the text, so a link to a part goes there again. Going back has its own place.
if (going && performance.getEntriesByType("navigation")[0]?.type === "navigate") {
  const land = () => { if (going) { holdHeader(); going.title.scrollIntoView(); } };
  document.fonts.ready.then(land);
}

// On a narrow window the line has only the chapters, so the parts of each are in a list to open below its title.
for (const { item, title } of stops.filter((stop) => stop.chapter)) {
  const here = document.createElement("details");
  here.className = "parts-here";
  here.innerHTML = '<summary>In this chapter<svg class="ic" viewBox="0 0 20 20" aria-hidden="true"><use href="#i-right"/></svg></summary><nav></nav>';
  here.lastChild.setAttribute("aria-label", title.textContent);
  for (const link of item.querySelectorAll("ul a")) {
    const same = document.createElement("a");
    same.href = link.hash;
    same.append(link.querySelector(".ic").cloneNode(true), link.textContent);
    here.lastChild.append(same);
  }
  // Closed first, so the part is where it will be when the page scrolls to it.
  here.addEventListener("click", (event) => { if (event.target.closest("a")) here.open = false; });
  title.parentElement.querySelector(".intro").after(here);
}
