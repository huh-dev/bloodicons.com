// An icon opened from the gallery: its settings, the code they give and the files. Uses the helpers of site.js and blood.js.
// The blood is that of the panel, so its colour changes everywhere.
const FIRST = { size: 24, line: "currentColor", motion: "", plays: "hover", behind: "" };
// The settings stay when another icon is opened.
const now = { ...FIRST, name: "", on: "#0a0a0a" };
const box = $("icon");
const within = (selector) => [...box.querySelectorAll(selector)];

const tileOf = (name) => document.querySelector(`.tile[data-name="${name}"]`);
const formatName = () => chosen("formats").textContent;

/** The motions that are nothing without blood. */
const NEED_BLOOD = ["drips", "ooze", "pour"];
const canMove = (name, motion) => bleeds(name) || !NEED_BLOOD.includes(motion);
/** Whether an icon is to move, and can. */
const moves = (name, set) => !!set.motion && canMove(name, set.motion);
/** What makes it move, by the name of the motion, and what such an icon is called. */
const MOTIONS = { signature: [(name, shapes, id, { plays }) => signing(name, shapes, id, { over: plays === "loop" }), "signature"], drips: [dripping, "drip"], ...Object.fromEntries(Object.keys(LOOPS).map((kind) => [kind, [looping(kind), kind]])) };
const motionWord = ({ motion }) => MOTIONS[motion][1];
/** Whether an icon only moves when it is pointed at. */
const waits = (set) => set.motion === "signature" && set.plays === "hover";
/** The shapes of an icon as they are copied. */
const shapesOf = (name, set, id) => moves(name, set) ? MOTIONS[set.motion][0](name, bleeding(name, blood, id), id, set) : bleeding(name, blood, id);

/** The icon as it is on the page, in the colour that was picked. */
function draw(name, set) {
  const svg = drawing(name);
  if (moves(name, set)) {
    svg.innerHTML = shapesOf(name, set);
    // The drops are gone at the edge, as they are in a file. A signature may jump over it.
    svg.style.overflow = set.motion === "signature" ? "visible" : "hidden";
  }
  if (set.line !== FIRST.line) svg.style.color = set.line;
  return svg;
}

const svgText = (name, set) => set.motion === "signature"
  // The blood goes from the text colour to red and back, so the colour of the icon has to be the text colour.
  ? `<svg xmlns="http://www.w3.org/2000/svg" width="${set.size}" height="${set.size}" viewBox="0 0 24 24" fill="currentColor" style="${set.line === FIRST.line ? "" : `color:${set.line};`}overflow:visible">${coloured(shapesOf(name, set, `${name}-`))}</svg>`
  : `<svg xmlns="http://www.w3.org/2000/svg" width="${set.size}" height="${set.size}" viewBox="0 0 24 24" fill="${set.line}">${coloured(shapesOf(name, set, `${name}-`), set.line)}</svg>`;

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
  if (format === "svg" || moves(name, set)) return svgText(name, set);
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

let shown = "", played = "", drawn = "", paused = false;
/** The icon in every motion, to pick one. They play on while another is picked. */
function showMotions() {
  const look = JSON.stringify([now.name, blood.kind, blood.amount, blood.seed, blood.colour === AS_DRAWN.colour]);
  for (const button of within(".motion")) {
    // In the text colour, as the one that is picked lies on white.
    if (look !== drawn) button.querySelector("i").replaceChildren(draw(now.name, { ...FIRST, motion: button.value, plays: "loop" }));
    button.disabled = !canMove(now.name, button.value);
  }
  drawn = look;
  $("strip").style.setProperty("--drop", blood.colour);
  $("needs-blood").hidden = bleeds(now.name);
  $("needs-blood").textContent = `${now.name} has no blood, so drip, ooze and pour have nothing to move.`;
  $("stands-still").hidden = !still.matches;
  $("hold").hidden = !moves(now.name, now) || waits(now) || still.matches;
  $("plays").hidden = now.motion !== "signature";
  $("hold").setAttribute("aria-label", paused ? "play" : "pause");
  box.classList.toggle("paused", paused);
}

/** Brings the motion that is picked into view, where the strip is too narrow for all of them. */
function reachMotion() {
  const strip = $("strip").firstElementChild, picked = strip.querySelector("[aria-pressed=true]");
  // None is before the first icon is opened.
  if (picked) strip.scrollLeft = picked.offsetLeft - strip.offsetLeft - (strip.clientWidth - picked.offsetWidth) / 2;
}
// It gets its width when the icon opens, and another when a phone is turned.
new ResizeObserver(reachMotion).observe($("strip").firstElementChild);

function show() {
  const { format } = chosen("formats").dataset, motion = moves(now.name, now) ? now.motion : "";
  const seen = { ...now, drop: blood.colour };

  $("icon-name").textContent = now.name;
  // Drawing it again would start the dripping over, so that is only done when it looks different. The other colours are CSS.
  const does = JSON.stringify([now.name, now.motion, now.plays, blood.kind, blood.amount, blood.seed, blood.colour === AS_DRAWN.colour]), look = does + now.line;
  if (look !== shown) $("big").replaceChildren(draw(now.name, now));
  // One that waits for the pointer shows what it does. Not for another colour, which may be picked by dragging.
  if (does !== played && waits(now)) playOnce($("big").firstElementChild);
  [shown, played] = [look, does];
  $("big").style.setProperty("--size", now.size);
  $("stage").style.cssText = `--on: ${now.on}; --drop: ${blood.colour}; color: ${now.on === "#ffffff" ? "#0a0a0a" : "#ffffff"}`;

  for (const field of within("[data-field]")) {
    const key = field.dataset.field, value = seen[key];
    const why = key === "drop" && !bleeds(now.name) ? `${now.name} has no blood. pick another kind beside the icons.` : "";
    field.classList.toggle("off", !!why);
    field.querySelector(".why").textContent = why;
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
  $("reset").disabled = blood.colour === AS_DRAWN.colour && Object.keys(FIRST).every((key) => now[key] === FIRST[key] || (key === "plays" && now.motion !== "signature") || (key === "behind" && !motion));
  $("png-now").textContent = now.size;
  $("png-now").setAttribute("aria-label", `${now.size} pixels`);
  $("gifs").hidden = !motion;
  $("gif-stage").textContent = box.querySelector(`[data-put="on"][value="${now.on}"]`).title;
  $("formats").hidden = !!motion;
  $("with-motion").hidden = !motion;
  $("with-motion").textContent = waits(now) ? "moves when somebody points at it, or at the button or link it is in. copied as SVG." : "a moving icon is copied as SVG. a .png stands still.";
  $("with-blood").hidden = !!motion || !reshaped();
  $("with-css").hidden = !!motion || !(format === "js" || format === "blood") || !cssText(now.name, now, format === "blood");
  showMotions();
  rest();
}

let resting;
/** Puts the copy button back to what it does. */
function rest() {
  clearTimeout(resting);
  $("copy").classList.remove("done");
  $("copy").textContent = moves(now.name, now) ? `copy ${motionWord(now)} SVG` : `copy ${formatName()}`;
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
  const address = `${PLAIN}?icon=${now.name}${blooded && `&${blooded}`}${now.motion && `&motion=${now.motion}`}${now.motion === "signature" && !waits(now) ? `&plays=${now.plays}` : ""}`;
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
  paused = false;
  show();
  $("said-name").textContent = "";
  box.showModal();
  box.scrollTop = 0;
  writeAddress();
  // One that goes on and on moves already.
  if (waits(now)) act();
  else if (!still.matches && !moves(name, now)) answer($("stage"));
}

/** Plays the signature of the open icon, for which it is drawn again. */
function act() {
  if (still.matches) return;
  $("big").replaceChildren(draw(now.name, now));
  playOnce($("big").firstElementChild);
}
$("big").addEventListener("pointerenter", () => { if (waits(now) && !playing($("big"))) act(); });
// A finger has nothing to point with.
$("big").addEventListener("click", () => { if (waits(now)) act(); });

/** Goes on to the next icon, or back. */
function go(by) {
  now.name = among[(among.indexOf(now.name) + by + among.length) % among.length];
  show();
  $("said-name").textContent = now.name;
  writeAddress();
}

/** Has the browser save a file. */
function save(url, name) {
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
}
function saveBlob(blob, name) {
  const url = URL.createObjectURL(blob);
  save(url, name);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
/** A picture has no text colour to follow, so it takes the one on show. */
const shownColour = () => getComputedStyle($("stage")).color;

let making = false;
/** Saves the motion as a GIF. That takes a moment, and what is picked meanwhile does not change it. */
async function downloadGif(button) {
  if (making) return;
  making = true;
  const px = Number(button.dataset.gif), name = `${now.name}-${px}-${motionWord(now)}.gif`;
  // Nobody can point at a GIF, so there a signature goes on and on.
  const text = svgText(now.name, { ...now, plays: "loop", line: now.line === FIRST.line ? shownColour() : now.line });
  const behind = now.behind && now.on;
  $("trouble").textContent = "";
  $("said-name").textContent = "making the GIF";
  button.style.setProperty("--far", "0%");
  button.setAttribute("aria-busy", "true");
  try {
    saveBlob(await gifOf(text, px, behind, (far) => button.style.setProperty("--far", `${Math.round(far * 100)}%`)), name);
    $("said-name").textContent = `${name} is ready`;
  } catch {
    $("said-name").textContent = "";
    $("trouble").textContent = "the browser could not make the GIF. try a smaller one.";
  } finally {
    making = false;
    button.removeAttribute("aria-busy");
  }
}

/** Saves the icon as a file. `px` is how large a picture is, when that is not the size that was set. */
function download(kind, px) {
  const size = px || now.size, text = svgText(now.name, { ...now, size, motion: kind === "svg" ? now.motion : "" });
  const file = `${now.name}${px ? `-${px}` : ""}${kind === "svg" && moves(now.name, now) ? `-${motionWord(now)}` : ""}.${kind}`;
  if (kind === "svg") {
    saveBlob(new Blob([text], { type: "image/svg+xml" }), file);
    return;
  }
  const image = new Image(), canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  image.onload = () => {
    canvas.getContext("2d").drawImage(image, 0, 0, size, size);
    save(canvas.toDataURL("image/png"), file);
  };
  image.src = `data:image/svg+xml,${encodeURIComponent(text.replaceAll("currentColor", shownColour()))}`;
}

box.addEventListener("click", async (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const { put, format, go: by, save: kind, px, gif } = button.dataset;
  if (put) {
    if (put === "drop") setBlood({ colour: button.value });
    else now[put] = button.value;
    if (put === "motion") paused = false;
    show();
    if (put === "motion" || put === "plays") {
      writeAddress();
      // Also when it was picked already, to see it again.
      if (waits(now)) act();
    }
  } else if (format) {
    // The search and the panel press these too, while this is closed.
    if (box.open) show();
  } else if (by) go(Number(by));
  else if (kind) download(kind, Number(px));
  else if (gif) downloadGif(button);
  else if (button.id === "hold") {
    paused = !paused;
    showMotions();
  } else if (button.id === "reset") {
    Object.assign(now, FIRST);
    setBlood({ colour: AS_DRAWN.colour });
    show();
    reachMotion();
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
    if (waits(now) && !still.matches) act();
    else if (still.matches || !moves(now.name, now)) answer($("stage"));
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
  const motion = asked.get("motion");
  if (Object.hasOwn(MOTIONS, motion)) now.motion = motion;
  // Older links say it this way.
  else if (asked.get("dripping") === "yes") now.motion = "drips";
  if (asked.get("plays") === "loop") now.plays = "loop";
  followAddress();
}
