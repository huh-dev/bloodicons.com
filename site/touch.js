// An icon of the gallery reacts: its blood runs out when it is pointed at, shoots back when it is pressed and bounces when it is let go.
// It is never copied: what an open icon can do is in drip.js and motion.js.

const TOUCH_CSS = (() => {
  // Springs past where it goes, and comes back.
  const spring = "linear(0,.42 11%,1.08 28%,1.17 36%,1.1 46%,.97 62%,.99 76%,1)";
  const when = (state, part) => `.tile${state} .bloodicons-touch${part}`;
  const all = " .bloodicons-all", stem = " .bloodicons-stem", tip = " .bloodicons-tip", press = "transition:transform .09s ease-out";
  const run = (state) => `${when(state, all)}{transform:translateY(-.5px) scale(1.06)}`
    + `${when(state, tip)}{transform:translateY(calc(var(--more)*1px))}`
    + `${when(state, stem)}{transform:scaleY(calc(1 + var(--more)/var(--long)))}`
    + `${when(state, " .bloodicons-drop")}{animation:bloodicons-let-go 1.7s var(--wait) infinite}`;
  return "@media (prefers-reduced-motion:no-preference){"
    + `.bloodicons-all{transform-origin:12px 10px;transition:transform .55s ${spring}}`
    + `.bloodicons-stem,.bloodicons-tip{transition:transform var(--time,.7s) ${spring} var(--late)}`
    // A finger that is gone would leave the icon pointed at.
    + `@media (hover:hover){${run(":hover")}}${run(":focus-visible")}`
    + `${when(":active", all)}{transform:translateY(.6px) scale(1.12,.8);${press}}`
    + `${when(":active", tip)}{transform:translateY(calc(var(--long)*-.8px));${press}}`
    + `${when(":active", stem)}{transform:scaleY(.2);${press}}}`
    + "@keyframes bloodicons-let-go{0%,18%{opacity:0;transform:translateY(calc(var(--more)*1px))}"
    + "19%{opacity:1;transform:translateY(calc(var(--more)*1px));animation-timing-function:cubic-bezier(.5,0,.9,.6)}"
    + "46%,to{opacity:0;transform:translateY(calc(var(--fall)*1px))}}";
})();

/** Cuts a drip in three: where it leaves the icon, a stem that stretches, and a round tip that only moves, so that it stays round. */
function cutTip({ d, mid, half, end }, top) {
  const parts = [...d.matchAll(/([MVQAZ])([^MVQAZ]*)/g)].map(([, kind, rest]) => ({ kind, n: (rest.match(/-?\d*\.?\d+/g) ?? []).map(Number) }));
  // The round end is the one arc that turns this way.
  const round = parts.find(({ kind, n }) => kind === "A" && !n[4]), low = round.n[6], tall = round.n[1];
  const heights = parts.flatMap(({ kind, n }) => kind === "V" ? n : kind === "Q" ? [n[1], n[3]] : kind === "A" ? [n[6]] : []);
  // As far down as the drip has another shape than its stem. A short one has next to no stem.
  const neck = Math.min(low - .05, Math.max(top, ...heights.filter((y) => y < low - .01)));
  const left = trim(mid - half), right = trim(mid + half), edge = trim(neck + .05), under = trim(low - .35);
  // The root goes on a little behind the tip, or a line shows between it and the stem that stretches. Not further than where a press leaves the tip.
  const behind = `V${edge}H${trim(mid - half * .9)}V${trim(neck + (low - neck) * .2 + tall * .4)}H${trim(mid + half * .9)}V${edge}H${right}`;
  const root = parts.map((part, i) => part === round ? behind
    : parts[i + 1] === round && part.kind === "V" ? "" : part.kind + part.n.join(" ")).join("");
  return {
    long: low - neck, low, neck, end, root,
    // The pieces lie over each other, so that no line shows between them.
    stem: `M${left} ${trim(neck)}H${right}V${trim(low)}H${left}Z`,
    tip: `M${left} ${under}V${trim(low)}A${trim(half)} ${trim(tall)} 0 0 0 ${right} ${trim(low)}V${under}Z`,
  };
}

/** The shapes of an icon from blood.js, so that they can react. */
function touchable(name, shapes) {
  const puddle = blood.kind === "puddle", floor = puddle ? 21 : 22.9, lands = overPuddle(name);
  const pace = { thick: "--time:1s", fine: "--time:.45s" }[blood.kind];
  let count = 0;
  const reacts = (d, tall = 1, down = 0) => {
    let runs = "", drops = "";
    for (const { top, drips } of cutDrips(d)) {
      const from = Math.max(...drips.map((drip) => drip.from));
      if (drips.length > 1) runs += `<path fill="${PAINT}" d="M${trim(drips[0].mid)} ${trim(top)}V${trim(from)}H${trim(drips.at(-1).mid)}V${trim(top)}Z"/>`;
      for (const drip of drips) {
        const { long, neck, root, stem, tip } = cutTip(drip, top), low = drip.end * tall + down, room = floor - low;
        // Down to where the lowest blood goes. One that is there already draws back, so that they change places.
        const more = room > 1 ? Math.min(room, 4) : -.42 * long * tall;
        const late = trim(count * ({ thick: .12, fine: .02 }[blood.kind] ?? .05));
        runs += `<g style="--more:${trim(more / tall)};--long:${trim(long)};--late:${late}s"><path fill="${PAINT}" d="${root}"/>`
          + `<g class="bloodicons-stem" style="transform-origin:0 ${trim(neck)}px"><path fill="${PAINT}" d="${stem}"/></g>`
          + `<g class="bloodicons-tip"><path fill="${PAINT}" d="${tip}"/></g></g>`;
        // Of many thin drips only some let go, or it rains.
        if (++count > 4 && count % 3) continue;
        const r = Math.min(drip.half * .8, 1.15), x = drip.mid, fall = (puddle && lands(x) ? 22.6 : 24.5 + 3 * r) - low;
        drops += `<g class="bloodicons-drop" opacity="0" style="--more:${trim(more)};--fall:${trim(Math.max(more, fall))};--wait:${trim(.2 + count * .46 % 1.2)}s">${dropOf(x, low - .1, r)}</g>`;
      }
    }
    return drops + (tall === 1 ? runs : `<g transform="matrix(1 0 0 ${tall} 0 ${down})">${runs}</g>`);
  };
  return `<g class="bloodicons-touch"${pace ? ` style="${pace}"` : ""}><g class="bloodicons-all">${withBlood(shapes, reacts)}</g></g>`;
}

{
  const style = document.createElement("style");
  style.textContent = TOUCH_CSS;
  document.head.append(style);
  // Safari on an iPhone only says that a button is pressed when something listens for a touch.
  document.addEventListener("touchstart", () => {}, { passive: true });
}
/** Makes an icon of the gallery react. Only once somebody gets to it, as there are hundreds of them. */
function wakeTile(tile) {
  const svg = tile.querySelector("svg");
  if (still.matches || svg.querySelector(".bloodicons-all")) return;
  const fresh = drawing(tile.dataset.name);
  fresh.innerHTML = touchable(tile.dataset.name, fresh.innerHTML);
  // It is pointed at already, and must be seen at rest first to move from there.
  const icon = fresh.firstElementChild;
  icon.classList.remove("bloodicons-touch");
  svg.replaceWith(fresh);
  fresh.getBoundingClientRect();
  icon.classList.add("bloodicons-touch");
}
