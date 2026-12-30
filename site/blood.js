// The blood on the icons. The panel beside the gallery changes it on all of them at once, and what is copied follows.
// The icons are in the page as they were drawn. Everything else is drawn here, from where each says its blood hangs.
const AS_DRAWN = { kind: "original", amount: 1, colour: "currentColor", seed: 0 };
const blood = { ...AS_DRAWN };
/** Whether the blood has another shape than in the files. Those shapes only exist here, so only SVG can be copied. */
const reshaped = () => ["kind", "amount", "seed"].some((key) => blood[key] !== AS_DRAWN[key]);

const PAINT = "var(--drop,currentColor)";
/** The lowest blood goes. */
const LOW = 22.7;
const trim = (n) => String(+n.toFixed(2));

/** The pieces of the blood in a file, each with where it starts and the rest of its path. */
function pieces(run) {
  let x = 0, y = 0;
  return (run.match(/ d="([^"]*)"/)?.[1].match(/[Mm][^Mm]*/g) ?? []).map((part) => {
    const [place, dx, dy] = part.match(/^[Mm]\s*(-?\d*\.?\d+)[\s,]*(-?\d*\.?\d+)/), more = part[0] === "m";
    x = +dx + (more ? x : 0);
    y = +dy + (more ? y : 0);
    return { x, y, rest: part.slice(place.length) };
  });
}

/** What the page says about each icon: its shapes, its box, and where blood hangs from. */
const drawings = new Map(items.map((item, at) => {
  const svg = item.querySelector("svg"), run = svg.querySelector("[fill^=var]");
  const [l, t, r, b] = item.dataset.box.split(" ").map(Number);
  const [x0, x1, top, seat] = item.dataset.hang.split(" ").map(Number);
  const parts = pieces(run?.outerHTML ?? "");
  return [item.querySelector(".tile").dataset.name, {
    at, l, t, r, b, x0, x1, top, seat,
    run: run ? run.outerHTML : "", parts,
    // An icon without a wide, thick edge bleeds from the places in its file: the middle, the width and the top of each drip,
    // and how far it flows out to the sides, which is half a unit for those with a curve.
    spots: parts.length > 1 || x1 - x0 < 4.5 ? parts.map(({ x, y, rest }) => {
      const half = +rest.match(/[Aa]\s*(\d*\.?\d+)/)[1], flow = /q/i.test(rest) ? .5 : 0;
      return [x + flow + half, half * 2, y, flow];
    }) : null,
    art: [...svg.children].filter((shape) => shape !== run).map((shape) => shape.outerHTML).join(""),
  }];
}));

/** The blood of the files, longer or shorter. Drips side by side share an edge. Those apart each keep the place they start from. */
function shortened(icon, much) {
  const from = (y) => `matrix(1 0 0 ${trim(much)} 0 ${trim(y * (1 - much))})`;
  if (icon.parts.length === 1) return `<g transform="${from(icon.seat)}">${icon.run}</g>`;
  return icon.parts.map(({ x, y, rest }) => `<g transform="${from(y)}"><path fill="${PAINT}" d="M${trim(x)} ${trim(y)}${rest}"/></g>`).join("");
}

/** Drips side by side, each [left, width, end], joined by round arches at `seat`. */
function drips(top, seat, runs) {
  // Where the round end of each begins. The arches stay above it, so a short drip has no gap beside it.
  const lows = runs.map(([, wide, end]) => Math.max(end, seat + wide / 2 + .2) - wide / 2);
  let d = `M${trim(runs[0][0])} ${trim(top)}`;
  runs.forEach(([x, wide], i) => {
    const low = trim(lows[i]), r = trim(wide / 2);
    d += `V${low}A${r} ${r} 0 0 0 ${trim(x + wide)} ${low}`;
    if (!runs[i + 1]) return;
    const next = runs[i + 1][0], half = (next - x - wide) / 2, tall = Math.min(half, lows[i] - seat, lows[i + 1] - seat), arch = trim(seat + tall);
    d += `V${arch}A${trim(half)} ${trim(tall)} 0 0 1 ${trim(next)} ${arch}`;
  });
  return `${d}V${trim(top)}Z`;
}

/** The three drips of bloodtrail, fitted between two ends. Narrow icons get two, or one. */
function three({ x0, x1, seat }, turn, end) {
  const wide = x1 - x0, k = Math.min(1, wide / 13), low = seat + (end - seat) * .6;
  if (wide < 4.5) return [[x0 + wide / 2 - Math.min(wide, 2.8) / 2, Math.min(wide, 2.8), end]];
  if (wide < 8) return [[x0 + wide * .04, wide * .4, turn % 2 ? end : low], [x0 + wide * .56, wide * .4, turn % 2 ? low : end]];
  const ends = [[.5, 1, .3], [1, .35, .65], [.35, .6, 1], [.75, .4, 1], [.3, 1, .7]][turn % 5], left = (x0 + x1) / 2 - 6.5 * k;
  return [[0, 3], [4.8, 3.4], [10, 3]].map(([x, w], i) => [left + x * k, w * k, seat + (end - seat) * ends[i]]);
}

/** Drips that each hang from their own place. A thin one is short, or it looks like a thread. */
function apart(spots, turn, much, { wider = (w) => w, split = false, most = 1 } = {}) {
  const reach = [[1], [.55, 1], [.5, 1, .35], [.45, 1, .35, .65]][Math.min(spots.length, 4) - 1];
  return spots.map(([mid, wide, top, flow], i) => {
    const w = wider(wide), count = split ? Math.max(1, Math.floor((wide + .5) / 1.35)) : 1, step = wide / count;
    return Array.from({ length: count }, (_, j) => {
      const long = (2.4 + 3.1 * wide) * reach[(i + j + turn) % reach.length] * much * most, x = mid - wide / 2 + step * (j + .5) - w / 2;
      const end = Math.min(LOW, Math.max(top + .35 + w / 2 + long, top + w + flow * 3));
      if (!flow || split) return drips(top, top + .7, [[x, w, end]]);
      const edge = trim(top + .35), neck = trim(top + .35 + flow * 1.6), low = trim(end - w / 2), r = trim(w / 2), left = trim(x), right = trim(x + w);
      return `M${trim(x - flow)} ${trim(top)}V${edge}Q${left} ${edge} ${left} ${neck}V${low}A${r} ${r} 0 0 0 ${right} ${low}V${neck}Q${right} ${edge} ${trim(x + w + flow)} ${edge}V${trim(top)}Z`;
    }).join("");
  }).join("");
}

let masks = 0;
/** The shapes of an icon with this blood, for a 24 by 24 grid. Names of masks start with `id`. */
function bleeding(name, { kind, amount, seed } = blood, id = `m${masks++}`) {
  const icon = drawings.get(name), much = Math.max(.12, amount), turn = icon.at + seed;
  if (kind === "original") {
    if (!icon.run || amount === 1) return icon.run + icon.art;
    return shortened(icon, much) + icon.art;
  }
  /** Makes the icon `tall`, at most `wide` and `most` times its own size, from the top of the grid or around `mid`. */
  const fit = (tall, most, mid, wide = 21) => {
    const k = Math.min(most, tall / (icon.b - icon.t), wide / (icon.r - icon.l));
    const dx = 12 - (icon.l + icon.r) / 2 * k, dy = (mid ? mid - (icon.b - icon.t) * k / 2 : 1.4) - icon.t * k;
    const x = (v) => dx + v * k, y = (v) => dy + v * k;
    return {
      art: `<g transform="translate(${trim(dx)} ${trim(dy)}) scale(${+k.toFixed(3)})">${icon.art}</g>`,
      l: x(icon.l), r: x(icon.r), x0: x(icon.x0), x1: x(icon.x1), t: y(icon.t), b: y(icon.b), top: y(icon.top), seat: y(icon.seat),
      spots: icon.spots?.map(([mid, wide, top, flow]) => [x(mid), wide * k, y(top), flow * k]),
    };
  };
  const run = (d) => `<path fill="${PAINT}" d="${d}"/>`;
  const mask = (part, inside) => `<mask id="${id}${part}" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">${inside}</mask>`;
  const ALL = '<path fill="#fff" d="M0 0h24v24H0z"/>';

  if (kind === "none") return icon.run ? fit(18, 1.05, 12).art : icon.art;
  if (kind === "drips") {
    const p = fit(14.4, 1.25);
    return run(p.spots ? apart(p.spots, turn, much) : drips(p.top, p.seat, three(p, turn, p.seat + (LOW - p.seat) * much))) + p.art;
  }
  if (kind === "thick") {
    const p = fit(14, 1.25), wide = p.x1 - p.x0, end = p.seat + (LOW - p.seat) * much;
    let runs = [[p.x0 + wide / 2 - Math.min(wide, 3.6) / 2, Math.min(wide, 3.6), end]];
    if (wide >= 5.5) {
      const big = Math.min(5.6, wide * .5), small = Math.min(3.9, wide * .32), gap = Math.min(2.4, wide - big - small);
      const x = p.x0 + (wide - big - small - gap) * [.5, .5, .1, .9][turn % 4], low = p.seat + (end - p.seat) * .5;
      runs = turn % 2 ? [[x, small, low], [x + small + gap, big, end]] : [[x, big, end], [x + big + gap, small, low]];
    }
    return `${run(p.spots ? apart(p.spots, turn, much, { wider: (w) => Math.min(w * 1.35, w + .6) }) : drips(p.top, p.seat, runs))}<g stroke="currentColor" stroke-width=".55" stroke-linejoin="round">${p.art}</g>`;
  }
  if (kind === "fine") {
    const p = fit(14, 1.25), wide = 1.25, step = wide + .8, count = Math.max(1, Math.floor((p.x1 - p.x0 + .8) / step));
    const ends = Array.from({ length: count }, (_, i) => [.5, .95, .3, .7, 1, .4, .8, .25, .6][(i + turn * 2) % 9]), most = Math.max(...ends);
    const left = (p.x0 + p.x1 - (count * step - .8)) / 2;
    if (p.spots) return run(apart(p.spots, turn, much, { wider: (w) => Math.min(1.05, w * .8), split: true })) + p.art;
    return run(drips(p.top, p.seat, ends.map((end, i) => [left + i * step, wide, p.seat + 1 + (LOW - p.seat - 1) * much * end / most]))) + p.art;
  }
  if (kind === "dipped") {
    // More blood stands higher on the icon and runs further off it.
    const p = fit(14.4, 1.25), y = trim(p.t + (p.b - p.t) * (.95 - .58 * much)), w = (p.r - p.l) / 4, swing = turn % 2 ? 2.1 : -2.1;
    const wave = [0, 1, 2, 3].map((i) => `Q${trim(p.l + w * (i + .5))} ${trim(+y + (i % 2 ? swing : -swing))} ${trim(p.l + w * (i + 1))} ${y}`).join("");
    const hanging = p.spots ? apart(p.spots, turn, .35 + .65 * much) : drips(p.top, p.seat, three(p, turn, p.seat + (LOW - p.seat) * (.35 + .65 * much)));
    // In one colour the edge of the coat would only be a hairline.
    if (blood.colour === AS_DRAWN.colour) return run(hanging) + p.art;
    const coat = `M${trim(p.l - 1)} ${y}H${trim(p.l)}${wave}H${trim(p.r + 1)}V25H${trim(p.l - 1)}Z`;
    return mask("a", `<path fill="#fff" d="${coat}"/>`) + mask("b", `${ALL}<path fill="#000" d="${coat}"/>`)
      + `<g mask="url(#${id}b)">${p.art}</g><g mask="url(#${id}a)">${run(hanging)}<g color="${PAINT}" fill="${PAINT}">${p.art}</g></g>`;
  }
  if (kind === "puddle") {
    const p = fit(12.6, 1.15), half = 3.4 + 6 * much, side = turn % 2 ? 1 : -1, x = (v) => trim(12 + side * v), sweep = turn % 2 ? 1 : 0;
    const pool = `M${x(1.2 - half)} 20.3H${x(half - 3.4)}Q${x(half - 2.6)} 20.3 ${x(half - 2)} 20.8T${x(half - .8)} 21.2A.8 .8 0 0 ${sweep} ${x(half - .8)} 22.8H${x(1.2 - half)}A1.25 1.25 0 0 ${sweep} ${x(1.2 - half)} 20.3Z`;
    return run(p.spots ? apart(p.spots, turn, .4 + .6 * much, { most: .4 }) : drips(p.top, p.seat, three(p, turn, p.seat + 1.6 + 2.2 * much))) + `<g fill="${PAINT}"><path d="${pool}"/></g>${p.art}`;
  }
  // A slab of blood with the icon cut out of it.
  const p = fit(11.6, .9, 9.7, 17), end = (v) => 18.3 + (v - 18.3) * much;
  const runs = [[[4.6, 3, 20.6], [9.6, 3.8, LOW], [15.6, 2.8, 20.2]], [[5.2, 2.8, 20.2], [10, 3, 21.2], [14.8, 3.8, LOW]], [[4.4, 3.8, LOW], [10.4, 2.8, 20.2], [15.4, 3, 21.4]]][turn % 3];
  return run(drips(16, 18.1, runs.map(([x, w, low]) => [x, w, end(low)])))
    + mask("a", `${ALL}<g fill="#000" color="#000">${p.art}</g>`) + `<g fill="${PAINT}" mask="url(#${id}a)"><path d="M6.4 1.4H17.6A4.4 4.4 0 0 1 22 5.8V13.6A4.4 4.4 0 0 1 17.6 18H6.4A4.4 4.4 0 0 1 2 13.6V5.8A4.4 4.4 0 0 1 6.4 1.4Z"/></g>`;
}

/** An icon to put on the page, with the blood of the panel unless told otherwise. */
function drawing(name, set) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "currentColor");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = bleeding(name, set);
  return svg;
}
/** Whether there is any blood on an icon now. */
const bleeds = (name) => blood.kind === "original" ? !!drawings.get(name).run : blood.kind !== "none";

/** Shapes to be copied, with the colours in them. */
const coloured = (shapes, line = "currentColor") => shapes.replaceAll(PAINT, blood.colour).replaceAll("currentColor", line);

(() => {
  const panel = $("side"), grid = $("icons");
  const within = (selector) => [...panel.querySelectorAll(selector)];
  const kinds = within("[data-kind]"), much = $("much"), own = $("own-blood");
  const sample = items[0].querySelector(".tile").dataset.name;
  let wet = "drips", format = "", settle, drawn = "";

  /** Draws every icon again. `run` lets the blood come down. */
  function redraw(run) {
    clearTimeout(settle);
    grid.classList.toggle("fresh", !!run);
    if (run) settle = setTimeout(() => grid.classList.remove("fresh"), 600);
    for (const item of items) {
      const tile = item.querySelector(".tile");
      tile.querySelector("svg").replaceWith(drawing(tile.dataset.name));
    }
    if (run) window.wobbleAll?.();
  }

  /** The other formats come from the files, which have the blood as it was drawn. */
  function lock() {
    const buttons = [...$("formats").children], svg = buttons.find((button) => button.dataset.format === "svg");
    const locked = reshaped();
    if (locked && !format) {
      format = chosen("formats").dataset.format;
      svg.click();
    }
    for (const button of buttons) button.disabled = locked && button !== svg;
    if (!locked && format) {
      buttons.find((button) => button.dataset.format === format).click();
      format = "";
    }
    $("only-svg").hidden = !locked;
  }

  function show() {
    const percent = Math.round(blood.kind === "none" ? 0 : blood.amount * 100);
    document.documentElement.style.setProperty("--blood", blood.colour);
    for (const button of kinds) button.setAttribute("aria-pressed", button.dataset.kind === blood.kind);
    const key = `${blood.amount} ${blood.seed} ${blood.colour === AS_DRAWN.colour}`;
    if (key !== drawn) {
      drawn = key;
      // Little blood is hard to see this small.
      for (const button of kinds) button.querySelector("i").replaceChildren(drawing(sample, { ...blood, kind: button.dataset.kind, amount: Math.max(.4, blood.amount) }));
    }
    much.value = percent;
    much.style.setProperty("--at", `calc(${percent}% + ${11 - percent * .22}px)`);
    much.setAttribute("aria-valuetext", `${percent} percent`);
    $("much-now").textContent = `${percent} %`;
    let known = "";
    for (const button of within("[data-colour]")) {
      const on = button.dataset.colour === blood.colour;
      button.setAttribute("aria-pressed", on);
      if (on) known = button.title;
    }
    $("colour-now").textContent = known || blood.colour;
    own.parentElement.classList.toggle("own", !known);
    own.parentElement.style.setProperty("--c", known ? "" : blood.colour);
    $("shuffle").hidden = blood.kind === "original" || blood.kind === "none";
    $("start-over").hidden = Object.keys(AS_DRAWN).every((k) => blood[k] === AS_DRAWN[k]);
  }

  /** Changes the blood everywhere. */
  window.setBlood = (change, run) => {
    const before = { ...blood };
    Object.assign(blood, change);
    if (blood.kind !== "none") wet = blood.kind;
    lock();
    show();
    // A colour is only CSS, but the coat of a dipped icon shows in another colour than its own.
    const coat = blood.kind === "dipped" && (blood.colour === AS_DRAWN.colour) !== (before.colour === AS_DRAWN.colour);
    if (coat || ["kind", "amount", "seed"].some((key) => blood[key] !== before[key])) redraw(run);
    document.dispatchEvent(new Event("blood"));
  };

  panel.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const { kind, colour } = button.dataset;
    if (kind) setBlood({ kind }, true);
    else if (colour) setBlood({ colour });
    else if (button.id === "shuffle") setBlood({ seed: blood.seed + 1 }, true);
    else if (button.id === "start-over") {
      setBlood(AS_DRAWN, true);
      // The button is gone now, so the focus needs a place.
      $("copy-all").focus({ preventScroll: true });
    } else if (button.id === "copy-all") {
      const symbols = [...drawings.keys()].map((name) => `<symbol id="${name}" viewBox="0 0 24 24" fill="currentColor">${coloured(bleeding(name, blood, `${name}-`))}</symbol>`);
      copyAndSay(`<svg xmlns="http://www.w3.org/2000/svg">\n${symbols.join("\n")}\n</svg>\n`, `all ${symbols.length} icons as one sprite`);
    }
  });

  // A slider can move many times between two frames. Without blood it starts the last kind again.
  let to = null;
  much.addEventListener("input", () => {
    if (to === null) requestAnimationFrame(() => {
      const amount = to / 100;
      to = null;
      setBlood(amount ? { amount, kind: blood.kind === "none" ? wet : blood.kind } : { kind: "none" });
    });
    to = Number(much.value);
  });
  own.addEventListener("input", () => setBlood({ colour: own.value }));
  show();
})();
