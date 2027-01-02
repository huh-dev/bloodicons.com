// An icon of the gallery reacts: it plays its signature when it is pointed at or gets the focus, and is squashed when it is pressed.
// What each of them does is in moves.js, and how that is made into CSS in signature.js.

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

{
  const style = document.createElement("style");
  style.textContent = SIGNATURE_CSS;
  document.head.append(style);
  // Safari on an iPhone only says that a button is pressed when something listens for a touch.
  document.addEventListener("touchstart", () => {}, { passive: true });
}
/** Whether an icon is in the middle of its signature. Parts that begin later end later, but the last moment of each is at rest. */
const playing = (svg) => svg.getAnimations({ subtree: true }).some(({ animationName, currentTime, effect }) => animationName && currentTime < effect.getTiming().duration);
/** Has an icon that is on the page play its signature from the start, also when nothing points at it. */
const playOnce = (svg) => svg.querySelector(".bloodicons-signature")?.classList.add("bloodicons-go");
/** Makes an icon of the gallery play its signature. Only once somebody gets to it, as there are hundreds of them. One that has begun is not started over. */
function wakeTile(tile) {
  const svg = tile.querySelector("svg");
  if (still.matches || playing(svg)) return;
  const fresh = drawing(tile.dataset.name);
  fresh.innerHTML = signing(tile.dataset.name, fresh.innerHTML, undefined, { css: false });
  playOnce(fresh);
  svg.replaceWith(fresh);
}
