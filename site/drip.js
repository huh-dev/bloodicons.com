// Blood that drips, for an icon that is copied that way. Each drip grows, lets a drop fall and springs back, in its own time.
// It is only CSS inside the SVG, so it also moves in an <img>. In a page the icon is as it was drawn where less motion is asked for.
// Chrome does not tell an <img> about that, so there it always moves.

// An icon that is pasted into a page brings its CSS along. It is the same for all of them, so they can stand side by side.
const DRIP_CSS = "@media (prefers-reduced-motion:no-preference){"
  + ".bloodicons-run{animation:bloodicons-run var(--time) var(--wait) infinite}"
  + ".bloodicons-fall{animation:bloodicons-fall var(--time) var(--wait) infinite}}"
  + "@keyframes bloodicons-run{0%,to{transform:scaleY(.7);animation-timing-function:cubic-bezier(.5,0,.6,1)}"
  + "56%{transform:scaleY(1);animation-timing-function:ease-out}66%{transform:scaleY(.63);animation-timing-function:ease-in-out}"
  + "75%{transform:scaleY(.75);animation-timing-function:ease-in-out}84%{transform:scaleY(.7)}}"
  + "@keyframes bloodicons-fall{0%,55.9%{opacity:0;transform:none}56%{opacity:1;transform:none;animation-timing-function:cubic-bezier(.5,0,.9,.6)}"
  + "76%{opacity:1;transform:translateY(var(--fall))}76.1%,to{opacity:0;transform:translateY(var(--fall))}}";

/** Cuts a path of blood into its drips, at the top of the arches between them, where nothing moves. Blood is only drawn with these commands. */
function cutDrips(d) {
  const NUMBER = "-?(?:\\d+\\.?\\d*|\\.\\d+)", NEXT = "[\\s,]*";
  const TAKES = { M: [NUMBER, NUMBER], V: [NUMBER], Q: Array(4).fill(NUMBER), A: [NUMBER, NUMBER, NUMBER, "[01]", "[01]", NUMBER, NUMBER], Z: [] };
  const out = [];
  let x = 0, y = 0, whole = null, drip = null;
  const begin = (at) => {
    drip = { x: at, d: `M${trim(at)} ${trim(whole.top)}`, mid: at, half: 0, end: whole.top, from: whole.top };
    whole.drips.push(drip);
  };
  for (const [, letter, rest] of d.matchAll(/([a-z])([^a-z]*)/gi)) {
    const kind = letter.toUpperCase(), own = letter !== kind;
    if (kind === "Z") {
      drip.d += "Z";
      [x, y] = [whole.drips[0].x, whole.top];
      continue;
    }
    for (const [, ...found] of rest.matchAll(new RegExp(TAKES[kind].map((part) => `(${part})`).join(NEXT), "g"))) {
      const n = found.map(Number), dx = own ? x : 0, dy = own ? y : 0;
      if (kind === "M") {
        [x, y] = [n[0] + dx, n[1] + dy];
        out.push(whole = { top: y, drips: [] });
        begin(x);
      } else if (kind === "V") {
        y = n[0] + dy;
        drip.d += `V${trim(y)}`;
      } else if (kind === "Q") {
        [x, y] = [n[2] + dx, n[3] + dy];
        drip.d += `Q${trim(n[0] + dx)} ${trim(n[1] + dy)} ${trim(x)} ${trim(y)}`;
      } else {
        const toX = n[5] + dx, toY = n[6] + dy, half = (toX - x) / 2, mid = x + half, grown = Math.max(1, half / n[0]);
        const arc = (sweep, ...to) => `A${trim(n[0] * grown)} ${trim(n[1] * grown)} 0 0 ${sweep} ${to.map(trim).join(" ")}`;
        if (n[4]) {
          const high = y - n[1] * grown;
          drip.d += `${arc(1, mid, high)}V${trim(whole.top)}Z`;
          drip.from = high;
          begin(mid);
          drip.from = high;
          drip.d += `V${trim(high)}${arc(1, toX, toY)}`;
        } else {
          drip.d += arc(0, toX, toY);
          Object.assign(drip, { mid, half, end: y + n[1] * grown });
        }
        [x, y] = [toX, toY];
      }
    }
  }
  return out;
}

/** Tells whether a drop that falls at `x` lands in the puddle, where it is gone. The puddle is that of blood.js. */
function overPuddle(name) {
  const reach = 3.4 + 6 * Math.max(.12, blood.amount), side = (drawings.get(name).at + blood.seed) % 2 ? 1 : -1;
  return (x) => blood.kind === "puddle" && (x - 12) * side > 1.8 - reach && (x - 12) * side < reach - 1.2;
}

/** The shape of a drop `r` wide each way, with its lowest point at `low`. */
function dropOf(x, low, r, more = "") {
  const y = low - r, place = (right, up) => `${trim(x + right * r)} ${trim(low - up * r)}`;
  return `<path${more} fill="${PAINT}" d="M${place(0, 3.2)}C${place(.3, 2.3)} ${place(1, 1.8)} ${trim(x + r)} ${trim(y)}A${trim(r)} ${trim(r)} 0 0 1 ${trim(x - r)} ${trim(y)}C${place(-1, 1.8)} ${place(-.3, 2.3)} ${place(0, 3.2)}Z"/>`;
}

/** Draws every path of blood in the shapes again. `redraw` gets the path, and how its group makes it longer or shorter. */
function withBlood(shapes, redraw) {
  const path = `<path fill="${PAINT.replace(/[()]/g, "\\$&")}" d="([^"]*)"(?:/>|></path>)`;
  const blooded = new RegExp(`<g transform="matrix\\(1 0 0 ([\\d.]+) 0 (-?[\\d.]+)\\)">${path}</g>|${path}`, "g");
  return shapes.replace(blooded, (_, tall, down, inside, d) => inside ? redraw(inside, Number(tall), Number(down)) : redraw(d));
}

/** The shapes of an icon from blood.js, with its blood running. */
function dripping(name, shapes) {
  const { at } = drawings.get(name), lands = overPuddle(name);
  let count = 0;
  const animated = (d, tall = 1, down = 0) => {
    let runs = "", drops = "";
    for (const { top, drips } of cutDrips(d)) {
      // Behind the drips, so that no line shows between them.
      const from = Math.max(...drips.map((drip) => drip.from));
      if (drips.length > 1) runs += `<path fill="${PAINT}" d="M${trim(drips[0].mid)} ${trim(top)}V${trim(from - .1)}H${trim(drips.at(-1).mid)}V${trim(top)}Z"/>`;
      for (const drip of drips) {
        const turn = at + 2 * count, time = 3.4 + turn % 5 * .35;
        const pace = `--time:${trim(time)}s;--wait:-${trim(time * (count * .38 % 1))}s`;
        runs += `<g class="bloodicons-run" style="${pace};transform-origin:0 ${trim(from)}px"><path fill="${PAINT}" d="${drip.d}"/></g>`;
        // Of many thin drips only some let go, or it rains.
        if (++count > 4 && count % 3) continue;
        const pool = lands(drip.mid), r = Math.min(drip.half * .78, pool ? .7 : 1.1), x = drip.mid, low = drip.end * tall + down - .1;
        const fall = pool ? 22.6 - low : 24.4 - (low - 3.2 * r);
        drops += dropOf(x, low, r, ` class="bloodicons-fall" opacity="0" style="${pace};--fall:${trim(Math.max(0, fall))}px"`);
      }
    }
    return drops + (tall === 1 ? runs : `<g transform="matrix(1 0 0 ${tall} 0 ${down})">${runs}</g>`);
  };
  return `<style>${DRIP_CSS}</style>${withBlood(shapes, animated)}`;
}
