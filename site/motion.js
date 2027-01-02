// The motions of an open icon, besides the dripping of drip.js. Each is a loop, and only CSS inside the SVG, so it also moves in an <img>.
// The blood is cut with the cuts of drip.js and touch.js. In a page the icon is as it was drawn where less motion is asked for.

const allowed = (css) => `@media (prefers-reduced-motion:no-preference){${css}}`;
/** Keyframes of a drip that gets longer and shorter: the stem stretches, the round tip only moves. [percent, length, easing] */
const lengths = (name, steps) => {
  const all = (draw) => steps.map(([at, k, ease]) => `${at}%{transform:${draw(k)}${ease ? `;animation-timing-function:${ease}` : ""}}`).join("");
  return `@keyframes bloodicons-${name}-stem{${all((k) => `scaleY(${k})`)}}@keyframes bloodicons-${name}-tip{${all((k) => `translateY(calc(var(--long)*${trim(k - 1)}px))`)}}`;
};
/** Has a part of the icon play its keyframes. */
const plays = (name, part) => `.bloodicons-${name}-${part}{animation:bloodicons-${name}-${part} var(--time) var(--wait,0s) infinite}`;
const FALL = "cubic-bezier(.5,0,.9,.6)", SINE = "cubic-bezier(.45,0,.55,1)", CREEP = "cubic-bezier(.12,.7,.2,1)";
/** The CSS of each, how long it takes, and when each drip and drop begins. */
const LOOPS = {
  ooze: { css: allowed(plays("ooze", "stem") + plays("ooze", "tip")) + lengths("ooze", [[0, .22, SINE], [55, 1.06, SINE], [100, .22]]),
    time: 4.6, pace: (i) => [4.6 + i * 1.7 % 1.2, -i * 1.35] },
  // It runs out, lets go of everything at once and stands dry for a moment.
  pour: { css: allowed(plays("pour", "drip") + plays("pour", "stem") + plays("pour", "tip") + plays("pour", "drop"))
      + "@keyframes bloodicons-pour-drip{0%,82%,to{transform:scaleY(0)}8%,70%{transform:scaleY(1)}}"
      + lengths("pour", [[0, .2], [6, .2, CREEP], [50, 1], [60, 1.04, "cubic-bezier(.3,0,.2,1)"], [72, .2], [100, .2]])
      + `@keyframes bloodicons-pour-drop{0%,60%{opacity:0;transform:none}60.1%{opacity:1;transform:none;animation-timing-function:${FALL}}78%{opacity:1;transform:translateY(var(--fall))}78.1%,to{opacity:0;transform:translateY(var(--fall))}}`,
    time: 4.4, pace: (i) => [4.4, (i * 2 % 3) * .16 - 1.1], drops: (i, at) => [4.4, (at * 2 % 3) * .16 - 1.1] },
  beat: { css: allowed(plays("beat", "all") + ".bloodicons-beat-all{transform-origin:12px 10px}" + plays("beat", "stem") + plays("beat", "tip") + plays("beat", "drop"))
      + `@keyframes bloodicons-beat-all{0%,48%,to{transform:scale(1);animation-timing-function:ease-out}10%{transform:scale(1.075);animation-timing-function:ease-in-out}22%{transform:scale(.985);animation-timing-function:ease-out}31%{transform:scale(1.05);animation-timing-function:ease-in-out}}`
      + lengths("beat", [[0, .55, "ease-out"], [13, 1.08, "ease-in-out"], [24, .78, "ease-out"], [34, 1.02, "ease-in-out"], [100, .55]])
      + `@keyframes bloodicons-beat-drop{0%,6%{opacity:0;transform:none}6.1%{opacity:1;transform:none;animation-timing-function:${FALL}}34%{opacity:1;transform:translateY(var(--fall))}34.1%,to{opacity:0;transform:translateY(var(--fall))}}`,
    time: 1.5, pace: (i) => [1.5, i * .05], drops: (i) => i < 2 && [3, i * 1.5 + .05] },
  swing: { css: allowed(plays("swing", "all") + ".bloodicons-swing-all{transform-origin:12px 1px}" + plays("swing", "run"))
      + `@keyframes bloodicons-swing-all{0%,to{transform:scale(.94) rotate(8deg);animation-timing-function:${SINE}}50%{transform:scale(.94) rotate(-8deg);animation-timing-function:${SINE}}}`
      + `@keyframes bloodicons-swing-run{0%,to{transform:skewX(13deg);animation-timing-function:${SINE}}50%{transform:skewX(-13deg);animation-timing-function:${SINE}}}`,
    time: 2.6, pace: () => [2.6, 0], run: [2.6, .24 - 2.6] },
  shiver: { css: allowed(plays("shiver", "all") + ".bloodicons-shiver-all{transform-origin:12px 11px}" + plays("shiver", "stem") + plays("shiver", "tip") + plays("shiver", "drop"))
      + "@keyframes bloodicons-shiver-all{0%,54%,82%,to{transform:none}"
      + [[57, -.5, -3], [60, .6, 3.4], [63, -.6, -3.4], [66, .5, 3], [69, -.4, -2.4], [72, .35, 1.8], [75, -.2, -1.1], [78, .1, .5]].map(([at, x, a]) => `${at}%{transform:translateX(${x}px) rotate(${a}deg)}`).join("") + "}"
      + lengths("shiver", [[0, .42, "ease-in"], [54, 1.04, "ease-out"], [62, .25, "ease-out"], [70, .55, "ease-in-out"], [80, .36, "ease-in-out"], [100, .42]])
      + `@keyframes bloodicons-shiver-drop{0%,57%{opacity:0;transform:none}57.1%{opacity:1;transform:none;animation-timing-function:${FALL}}80%{opacity:1;transform:translate(var(--side),var(--fall))}80.1%,to{opacity:0;transform:translate(var(--side),var(--fall))}}`,
    time: 2.8, pace: (i) => [2.8, i * .03], drops: (i) => i < 5 && [2.8, i * .05] },
  slam: { css: allowed(plays("slam", "all") + ".bloodicons-slam-all{transform-origin:12px 17px}" + plays("slam", "drip") + plays("slam", "stem") + plays("slam", "tip") + plays("slam", "splash"))
      + `@keyframes bloodicons-slam-all{0%{transform:translateY(-26px);animation-timing-function:cubic-bezier(.6,0,.9,.5)}11%{transform:none;animation-timing-function:ease-out}14%{transform:translateY(.8px) scale(1.08,.78);animation-timing-function:ease-out}21%{transform:translateY(-.4px) scale(.96,1.05);animation-timing-function:ease-in-out}28%{transform:scale(1.015,.985)}33%,78%{transform:none;animation-timing-function:ease-out}82%{transform:translateY(-.9px);animation-timing-function:${FALL}}97%,to{transform:translateY(27px)}}`
      + "@keyframes bloodicons-slam-drip{0%,11%{transform:scaleY(0)}15%,to{transform:scaleY(1)}}"
      + lengths("slam", [[0, .2], [12, .2, "ease-out"], [19, .8, "ease-in-out"], [26, .6, CREEP], [66, 1], [100, 1]])
      + `@keyframes bloodicons-slam-splash{0%,11%{opacity:0;transform:none}11.1%{opacity:1;transform:none;animation-timing-function:ease-out}19%{opacity:1;transform:translate(calc(var(--side)*.62),var(--up));animation-timing-function:ease-in}34%{opacity:1;transform:translate(var(--side),var(--fall))}34.1%,to{opacity:0;transform:translate(var(--side),var(--fall))}}`,
    time: 3.6, pace: (i) => [3.6, 0], splash: true },
};
/** Makes the shapes of an icon play one of the loops. */
const looping = (kind) => (name, shapes) => {
  const loop = LOOPS[kind], c = (part) => `class="bloodicons-${kind}-${part}"`, pace = ([time, wait]) => `--time:${trim(time)}s;--wait:${trim(wait)}s`;
  const lands = overPuddle(name);
  let count = 0, blooded = "", drops = "", pool = "";
  const ends = [];
  let rest = withBlood(shapes, (d, tall = 1, down = 0) => {
    let runs = "";
    for (const { top, drips } of cutDrips(d)) {
      const from = Math.max(...drips.map((drip) => drip.from));
      let one = "";
      if (drips.length > 1) one += `<path ${c("drip")} style="${pace(loop.pace(0))};transform-origin:0 ${trim(top)}px" fill="${PAINT}" d="M${trim(drips[0].mid)} ${trim(top)}V${trim(from)}H${trim(drips.at(-1).mid)}V${trim(top)}Z"/>`;
      for (const drip of drips) {
        const { long, neck, root, stem, tip } = cutTip(drip, top);
        one += `<g ${c("drip")} style="${pace(loop.pace(count))};--long:${trim(long)};transform-origin:0 ${trim(top)}px"><path fill="${PAINT}" d="${root}"/>`
          + `<path ${c("stem")} style="transform-origin:0 ${trim(neck)}px" fill="${PAINT}" d="${stem}"/><path ${c("tip")} fill="${PAINT}" d="${tip}"/></g>`;
        ends.push({ at: count, x: drip.mid, low: drip.end * tall + down, r: Math.min(drip.half * .8, 1.15), top });
        count++;
      }
      runs += loop.run ? `<g ${c("run")} style="${pace(loop.run)};transform-origin:0 ${trim(from)}px">${one}</g>` : one;
    }
    blooded += tall === 1 ? runs : `<g transform="matrix(1 0 0 ${tall} 0 ${down})">${runs}</g>`;
    return "";
  });
  // A puddle lies on the ground, so it does not move along.
  rest = rest.replace(/<g fill="[^"]*"><path d="[^"]*"\/><\/g>/, (puddle) => {
    if (!puddle.startsWith(`<g fill="${PAINT}">`)) return puddle;
    pool = puddle;
    return "";
  });
  // The longest let go first.
  if (loop.drops) [...ends].sort((a, b) => b.low - a.low).forEach(({ x, low, r, at }, i) => {
    const when = loop.drops(i, at);
    if (when) drops += dropOf(x, low - .1, r, ` ${c("drop")} opacity="0" style="${pace(when)};--side:${trim((x - 12) * .35 + (i % 2 ? -.8 : .8))}px;--fall:${trim(Math.max(0, lands(x) ? 22.6 - low : 24.4 - low + 3.2 * r))}px"`);
  });
  if (loop.splash && ends.length) {
    const left = Math.min(...ends.map((end) => end.x)), right = Math.max(...ends.map((end) => end.x)), y = Math.max(...ends.map((end) => end.top)) + 1;
    drops = [[0, -7.6, -4.6, 1], [0, -4.6, -6.6, .7], [0, -5.4, -1.6, .75], [1, 4.8, -2, .7], [1, 4.4, -6.2, .8], [1, 7.4, -4.2, 1.05]].map(([at, side, up, r]) =>
      `<circle ${c("splash")} opacity="0" style="${pace(loop.pace(0))};--side:${side}px;--up:${up}px;--fall:${trim(25.5 - y)}px" cx="${trim(left + (right - left) * at)}" cy="${trim(y)}" r="${r}" fill="${PAINT}"/>`).join("");
  }
  return `<style>${loop.css}</style>${pool}${loop.splash ? drops : ""}<g ${c("all")} style="${pace([loop.time, 0])}">${loop.splash ? "" : drops}${blooded}${rest}</g>`;
};
