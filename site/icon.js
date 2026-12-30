// An icon opened from the gallery: its settings, the code they give and the files. Uses the helpers of site.js and blood.js.
// The blood is that of the panel, so its colour changes everywhere.
const FIRST = { size: 24, line: "currentColor", drips: "" };
// The settings stay when another icon is opened.
const now = { ...FIRST, name: "", on: "#0a0a0a" };
const box = $("icon");
const within = (selector) => [...box.querySelectorAll(selector)];

const tileOf = (name) => document.querySelector(`.tile[data-name="${name}"]`);
const formatName = () => chosen("formats").textContent;

/** Whether an icon is to drip, and has blood for it. */
const runs = (name, set) => !!set.drips && bleeds(name);
/** The shapes of an icon as they are copied. */
const shapesOf = (name, set, id) => runs(name, set) ? dripping(name, bleeding(name, blood, id)) : bleeding(name, blood, id);

/** The icon as it is on the page, in the colour that was picked. */
function draw(name, set) {
  const svg = drawing(name);
  if (runs(name, set)) {
    svg.innerHTML = shapesOf(name, set);
    // The drops are gone at the edge, as they are in a file.
    svg.style.overflow = "hidden";
  }
  if (set.line !== FIRST.line) svg.style.color = set.line;
  return svg;
}

const svgText = (name, set) => `<svg xmlns="http://www.w3.org/2000/svg" width="${set.size}" height="${set.size}" viewBox="0 0 24 24" fill="${set.line}">${coloured(shapesOf(name, set, `${name}-`), set.line)}</svg>`;

/** Whether the blood of an icon has a colour of its own. */
const inked = (name) => bleeds(name) && blood.colour !== AS_DRAWN.colour;

/** The CSS for what the packages cannot be told in code. `.icon` is the element around the icon. */
function cssText(name, set, sized) {
  const rule = (selector, lines) => lines.length ? `\n\n${selector} {\n${lines.map((line) => `  ${line};\n`).join("")}}` : "";
  const outer = [], inner = [];
  if (set.line !== FIRST.line) outer.push(`color: ${set.line}`);
  if (inked(name)) outer.push(`--drop: ${blood.colour}`);
  if (!sized && set.size !== FIRST.size) inner.push(`width: ${set.size}px`, `height: ${set.size}px`);
  return rule(".icon", outer) + rule(".icon svg", inner);
}

/** What copying an icon gives. Without `css`, the packages give their one line, and the colour of the blood if that was changed. */
function code(name, set, css, format = chosen("formats").dataset.format) {
  if (format === "svg" || runs(name, set)) return svgText(name, set);
  if (format === "sprite") {
    const style = [];
    if (set.line !== FIRST.line) style.push(`color: ${set.line}`);
    if (inked(name)) style.push(`--drop: ${blood.colour}`);
    return `<svg width="${set.size}" height="${set.size}"${style.length ? ` style="${style.join("; ")}"` : ""} aria-hidden="true"><use href="sprite.svg#${name}"/></svg>`;
  }
  const line = format === "js"
    ? `import { icon${pascal(name)} } from "bloodicons";`
    : `bloodicons.Icon.${pascal(name)}.${set.size === FIRST.size ? "svg()" : `sized(${set.size})`}`;
  return css || inked(name) ? line + cssText(name, set, format === "blood") : line;
}

let shown = "";
function show() {
  const { format } = chosen("formats").dataset, drips = runs(now.name, now);
  const seen = { ...now, drop: blood.colour };

  $("icon-name").textContent = now.name;
  // Drawing it again would start the dripping over, so that is only done when it looks different. The other colours are CSS.
  const look = JSON.stringify([now.name, now.line, now.drips, blood.kind, blood.amount, blood.seed, blood.colour === AS_DRAWN.colour]);
  if (look !== shown) $("big").replaceChildren(draw(now.name, now));
  shown = look;
  $("big").style.setProperty("--size", now.size);
  $("stage").style.cssText = `--on: ${now.on}; --drop: ${blood.colour}; color: ${now.on === "#ffffff" ? "#0a0a0a" : "#ffffff"}`;

  for (const field of within("[data-field]")) {
    const key = field.dataset.field, value = seen[key];
    const why = (key === "drop" || key === "drips") && !bleeds(now.name) ? `${now.name} has no blood. pick another kind beside the icons.` : "";
    field.classList.toggle("off", !!why);
    // Once is enough.
    if (key === "drop") field.querySelector(".why").textContent = why;
    for (const control of field.querySelectorAll("button, input")) control.disabled = !!why;
    const out = field.querySelector("output");
    if (out) out.textContent = key === "size" ? `${value} px` : key === "drop" && why ? "" : value === "currentColor" ? "text colour" : value;
  }
  for (const input of within("[data-set]")) {
    const value = seen[input.dataset.set];
    if (input.type === "color") {
      const own = !within(`[data-put="${input.dataset.set}"]`).some((button) => button.value === value);
      input.parentElement.classList.toggle("own", own);
      input.parentElement.style.setProperty("--c", own ? value : "");
      if (value !== "currentColor") input.value = value;
      continue;
    }
    input.value = value;
    // The red stops under the middle of the drop, which is 22px wide.
    const at = (value - input.min) / (input.max - input.min);
    input.style.setProperty("--at", `calc(${at * 100}% + ${11 - at * 22}px)`);
    input.setAttribute("aria-valuetext", input.dataset.set === "size" ? `${value} pixels` : value);
  }
  for (const button of within("[data-put]")) button.setAttribute("aria-pressed", seen[button.dataset.put] === button.value);
  for (const button of $("formats").children) button.disabled = reshaped() && button.dataset.format !== "svg";
  $("reset").disabled = blood.colour === AS_DRAWN.colour && Object.keys(FIRST).every((key) => now[key] === FIRST[key]);
  $("png-now").textContent = now.size;
  $("png-now").setAttribute("aria-label", `${now.size} pixels`);
  $("formats").hidden = drips;
  $("with-drips").hidden = !drips;
  $("stands-still").hidden = !drips || !still.matches;
  $("with-blood").hidden = drips || !reshaped();
  $("with-css").hidden = drips || !(format === "js" || format === "blood") || !cssText(now.name, now, format === "blood");
  rest();
}

let resting;
/** Puts the copy button back to what it does. */
function rest() {
  clearTimeout(resting);
  $("copy").classList.remove("done");
  $("copy").textContent = runs(now.name, now) ? "copy dripping SVG" : `copy ${formatName()}`;
  $("trouble").textContent = "";
}

let among = [];
// An open icon has an address of its own: its name and the blood, such as `?icon=skull&blood=drips`. Going back closes it.
const PLAIN = location.pathname;
const askedFor = () => new URLSearchParams(location.search).get("icon");
let writing;
function writeAddress() {
  clearTimeout(writing);
  const blooded = String(bloodAsked());
  const address = `${PLAIN}?icon=${now.name}${blooded && `&${blooded}`}${now.drips && "&dripping=yes"}`;
  if (askedFor()) {
    history.replaceState(history.state, "", address);
    return;
  }
  // Going back would scroll to where the page was, but the icon that is closed last may be further on, and has the focus.
  history.scrollRestoration = "manual";
  history.pushState({ opened: true }, "", address);
  history.scrollRestoration = "auto";
}
// A slider changes it many times a second, and browsers only allow so many new addresses.
document.addEventListener("blood", () => {
  clearTimeout(writing);
  if (box.open) writing = setTimeout(writeAddress, 300);
});
/** Takes the icon out of the address, unless going back did. */
function clearAddress() {
  clearTimeout(writing);
  if (!askedFor()) return;
  if (history.state?.opened) history.back();
  else history.replaceState(null, "", PLAIN);
}
/** Opens the icon in the address, or closes the one that is no longer in it. */
function followAddress() {
  const name = askedFor();
  if (!name) {
    history.scrollRestoration = "auto";
    if (box.open) box.close();
  } else if (!tileOf(CSS.escape(name))) {
    history.replaceState(null, "", PLAIN);
    say(`there is no icon called “${name}”.`);
  } else if (!box.open) open(name);
  else if (name !== now.name) {
    now.name = name;
    show();
  }
}
addEventListener("popstate", followAddress);

/** Opens an icon. `names` are the ones to step through: those the group leaves, or those a search found. */
function open(name, names = items.filter((item) => !item.hidden).map((item) => item.querySelector(".tile").dataset.name)) {
  among = names;
  for (const step of within("[data-go]")) step.disabled = names.length < 2;
  now.name = name;
  show();
  $("said-name").textContent = "";
  box.showModal();
  box.scrollTop = 0;
  writeAddress();
  if (!still.matches) answer($("stage"));
}

/** Goes on to the next icon, or back. */
function go(by) {
  now.name = among[(among.indexOf(now.name) + by + among.length) % among.length];
  show();
  $("said-name").textContent = now.name;
  writeAddress();
}

/** Saves the icon as a file. `px` is how large a picture is, when that is not the size that was set. */
function download(kind, px) {
  const size = px || now.size, text = svgText(now.name, { ...now, size, drips: kind === "svg" ? now.drips : "" });
  const save = (url) => {
    const link = document.createElement("a");
    link.href = url;
    link.download = `${now.name}${px ? `-${px}` : ""}${kind === "svg" && runs(now.name, now) ? "-dripping" : ""}.${kind}`;
    link.click();
  };
  if (kind === "svg") {
    const url = URL.createObjectURL(new Blob([text], { type: "image/svg+xml" }));
    save(url);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return;
  }
  const image = new Image(), canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  image.onload = () => {
    canvas.getContext("2d").drawImage(image, 0, 0, size, size);
    save(canvas.toDataURL("image/png"));
  };
  // A picture has no text colour to follow, so it takes the one on show.
  image.src = `data:image/svg+xml,${encodeURIComponent(text.replaceAll("currentColor", getComputedStyle($("stage")).color))}`;
}

box.addEventListener("click", async (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const { put, format, go: by, save, px } = button.dataset;
  if (put) {
    if (put === "drop") setBlood({ colour: button.value });
    else now[put] = button.value;
    show();
    if (put === "drips") writeAddress();
  } else if (format) {
    // The search and the panel press these too, while this is closed.
    if (box.open) show();
  } else if (by) go(Number(by));
  else if (save) download(save, Number(px));
  else if (button.id === "reset") {
    Object.assign(now, FIRST);
    setBlood({ colour: AS_DRAWN.colour });
    show();
    // The button is gone now, so the focus needs a place.
    $("icon-name").focus();
  } else if (button.id === "copy") {
    rest();
    if (!await copy(code(now.name, now, true))) {
      $("trouble").textContent = BLOCKED;
      return;
    }
    button.classList.add("done");
    button.textContent = "copied";
    resting = setTimeout(rest, 1600);
    answer($("stage"));
  }
});
box.addEventListener("input", (event) => {
  const { set } = event.target.dataset;
  if (set === "drop") setBlood({ colour: event.target.value });
  else now[set] = event.target.type === "range" ? Number(event.target.value) : event.target.value;
  show();
});
// Only the dimmed page behind counts as outside.
box.addEventListener("pointerdown", (event) => { if (event.target === box) box.close(); });
box.addEventListener("close", () => {
  tileOf(now.name).focus();
  clearAddress();
});
box.addEventListener("keydown", (event) => {
  if (event.target.matches("input") || event.metaKey || event.ctrlKey || event.altKey) return;
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  go(event.key === "ArrowLeft" ? -1 : 1);
});
still.addEventListener("change", () => { if (box.open) show(); });
$("shut").addEventListener("click", () => box.close());

// A link to an icon shows it with the blood it was sent with.
if (askedFor()) {
  const asked = new URLSearchParams(location.search);
  lend(asked);
  if (asked.get("dripping") === "yes") now.drips = "yes";
  followAddress();
}
