// The signature: a move of its own for every icon. What each does is in moves.js. Here that is made into CSS inside the SVG, so a copy needs no script.
// An icon is cut into the parts that move. A hole that moves, such as an eye, is cut out by a mask. The blood hangs from the part it is on:
// where it swings and how far it stretches is worked out from how that part moves, and written down in the keyframes.

/** What a move does at `t`, from 0 to 1: [right, down, degrees, width, height, slant, opacity]. At both ends the part is as it was drawn. */
const VERBS = (() => {
  const { min, max, sin, cos, abs, exp, PI } = Math;
  const ease = (v) => (v = max(0, min(1, v))) * v * (3 - 2 * v);
  /** Up from `a` to `b`, and down again until `c`. */
  const beat = (t, a, b, c) => t <= a || t >= c ? 0 : t < b ? ease((t - a) / (b - a)) : 1 - ease((t - b) / (c - b));
  const during = (t, ramp = .15) => ease(t / ramp) * ease((1 - t) / ramp);
  const swing = (t) => sin(4.9 * PI * t) * exp(-2.45 * t) * during(t);
  /** Out, a short stay, and back with a little too much. */
  const out = (t) => t < .3 ? 1.06 * ease(t / .3) : t < .5 ? 1.06 - .06 * ease((t - .3) / .2) : 1 - ease((t - .5) / .24) - .1 * beat(t, .7, .8, 1);
  /** Pulls back, shoots out and comes back. */
  const shot = (t) => -.45 * beat(t, 0, .2, .38) + beat(t, .28, .46, .76) - .1 * beat(t, .72, .83, 1);
  const hit = (t) => -.7 * beat(t, 0, .3, .44) + beat(t, .38, .5, .8);
  const ripple = (t, n) => sin(2 * PI * n * t) * during(t);
  const at = (x = 0, y = 0, r = 0, w = 1, h = 1, slant = 0, seen = 1) => [x, y, r, w, h, slant, seen];
  const squash = (k) => at(0, 0, 0, 1 + k * .65, 1 - k);
  // Each with how long it takes, where it turns around unless told otherwise, and what it does.
  return {
    hop: [.85, "b", (t, high = 2) => { const k = .1 * beat(t, 0, .13, .28) - .08 * beat(t, .2, .36, .56) + .12 * beat(t, .54, .65, .82) - .03 * beat(t, .78, .88, 1); return at(0, -high * beat(t, .16, .38, .6), 0, 1 + k * .65, 1 - k); }],
    bounce: [1.2, "b", (t, high = 2.4) => { const arc = (a, b) => t > a && t < b ? 4 * (t - a) * (b - t) / (b - a) ** 2 : 0, k = .12 * beat(t, 0, .07, .15) + .13 * beat(t, .42, .47, .55) + .08 * beat(t, .71, .75, .81) + .04 * beat(t, .9, .94, 1); return at(0, -high * (arc(.1, .46) + .42 * arc(.47, .74) + .14 * arc(.75, .92)), 0, 1 + k * .6, 1 - k); }],
    press: [.7, "b", (t, k = .12) => squash(k * (beat(t, 0, .22, .48) - .45 * beat(t, .4, .58, .78) + .15 * beat(t, .74, .85, 1)))],
    jiggle: [1, "c", (t, k = .14) => squash(k * swing(t) * 1.3)],
    pop: [.6, "c", (t, k = .18) => { const s = 1 + k * (beat(t, 0, .35, .66) - .28 * beat(t, .6, .76, 1)); return at(0, 0, 0, s, s); }],
    pulse: [.95, "c", (t, k = .12) => { const s = 1 + k * (beat(t, 0, .15, .34) - .2 * beat(t, .28, .36, .46) + .8 * beat(t, .4, .55, .85)); return at(0, 0, 0, s, s); }],
    stretch: [.75, "c", (t, k = .15) => { const s = k * (-.6 * beat(t, 0, .2, .4) + beat(t, .3, .48, .78) - .15 * beat(t, .74, .86, 1)); return at(0, 0, 0, 1 + s, 1 - s * .5); }],
    narrow: [.9, "c", (t, k = .3) => at(0, 0, 0, 1 - k * out(t), 1)],
    rise: [.95, "b", (t, k = .5) => { const s = -k * beat(t, 0, .22, .58) + k * .16 * beat(t, .5, .66, .84); return at(0, 0, 0, 1 - s * .25, 1 + s); }],
    growx: [.8, "l", (t, from = 0) => at(0, 0, 0, max(.001, 1 - (1 - from) * (t < .16 ? ease(t / .16) : 1 - ease((t - .2) / .56)) + .05 * beat(t, .7, .84, 1)), 1)],
    growy: [.8, "b", (t, from = 0) => at(0, 0, 0, 1, max(.001, 1 - (1 - from) * (t < .16 ? ease(t / .16) : 1 - ease((t - .2) / .56)) + .05 * beat(t, .7, .84, 1)))],
    grow: [.8, "c", (t, from = 0) => { const s = max(.001, 1 - (1 - from) * (t < .16 ? ease(t / .16) : 1 - ease((t - .2) / .42)) + .16 * beat(t, .54, .7, .96)); return at(0, 0, 0, s, s); }],
    ring: [1.3, "t", (t, a = 14) => at(0, 0, a * swing(t))],
    wave: [1.2, "c", (t, a = 10) => at(0, 0, a * sin(5 * PI * t) * during(t, .3))],
    wag: [.9, "c", (t, a = 8) => at(0, 0, a * sin(8 * PI * t) * during(t, .2))],
    buzz: [.8, "c", (t, a = 5) => at(.35 * sin(t * 61) * during(t), 0, a * sin(t * 47) * during(t))],
    seesaw: [1.3, "c", (t, a = 9) => at(0, 0, a * ripple(t, 1))],
    sweep: [1.3, "c", (t, x = 2, y = 0) => at(x * ripple(t, 1), y * ripple(t, 1))],
    turn: [.95, "c", (t, a = 30) => at(0, 0, a * out(t))],
    strike: [.85, "c", (t, a = 22) => at(0, 0, a * (beat(t, 0, .32, .48) - .42 * beat(t, .42, .52, .78) + .08 * beat(t, .74, .85, 1)))],
    snip: [.9, "c", (t, a = 14) => at(0, 0, -a * abs(sin(3 * PI * t)) * during(t))],
    spin: [1, "c", (t, turns = 1) => at(0, 0, 360 * turns * (-.05 * beat(t, 0, .14, .3) + ease((t - .1) / .64) + .03 * beat(t, .66, .8, 1)))],
    flip: [1.05, "c", (t) => { const c = cos(2 * PI * ease((t - .08) / .78)); return at(0, -1.2 * beat(t, .08, .45, .86), 0, abs(c) < .02 ? .02 : c, 1); }],
    push: [.85, "c", (t, x = 0, y = 0) => at(x * out(t), y * out(t))],
    dash: [.85, "c", (t, x = 0, y = 0) => at(x * shot(t), y * shot(t))],
    stab: [.8, "c", (t, x = 0, y = 0) => at(x * hit(t), y * hit(t))],
    knock: [.75, "c", (t, x = 0, y = 0) => { const k = beat(t, 0, .18, .42) + beat(t, .42, .6, .96); return at(x * k, y * k); }],
    chomp: [.95, "c", (t, y = 1.2) => at(0, y * abs(sin(4 * PI * t)) * during(t, .1))],
    saw: [.95, "c", (t, x = 1.4, y = 0) => at(x * sin(8 * PI * t) * during(t), y * sin(8 * PI * t) * during(t))],
    shake: [.7, "c", (t, x = .8) => at(x * sin(9 * PI * t) * exp(-1.6 * t) * during(t, .1))],
    orbit: [1.15, "c", (t, r = 1.7) => at(r * sin(2 * PI * ease(t)) * 1.2, r * (cos(2 * PI * ease(t)) - 1) * .7)],
    look: [1.2, "c", (t, x = 1.5, y = 0) => { const k = -beat(t, 0, .2, .48) + beat(t, .36, .6, .95); return at(x * k, y * k); }],
    float: [1.5, "c", (t, high = 1.8, a = 0) => at(0, -high * beat(t, 0, .42, 1), a * ripple(t, 1))],
    drift: [1.5, "c", (t, x = 1.8) => at(x * ripple(t, 1), 0, 0, 1 + .03 * ripple(t, 2), 1 - .03 * ripple(t, 2))],
    lean: [1, "b", (t, a = 10) => at(0, 0, a * out(t))],
    fly: [1, "c", (t, x = 0, y = 0) => { const k = t < .46 ? -.1 * beat(t, 0, .14, .28) + (max(0, t - .16) / .3) ** 2 : -.75 * (1 - ease((t - .48) / .36)) + .04 * beat(t, .8, .88, 1); return at(x * k, y * k, 0, 1, 1, 0, t < .46 ? 1 - ease((t - .34) / .11) : ease((t - .5) / .14)); }],
    blink: [.75, "c", (t, k = .9) => { const s = k * (beat(t, 0, .13, .32) + beat(t, .42, .56, .78)); return at(0, 0, 0, 1 + s * .12, 1 - s); }],
    blip: [.8, "c", (t, least = 0) => at(0, 0, 0, 1, 1, 0, 1 - (1 - least) * (beat(t, 0, .1, .3) + beat(t, .4, .52, .78)))],
    flap: [1, "c", (t, k = .3) => at(0, 0, 0, 1 - k * sin(3 * PI * t) ** 2 * during(t, .1), 1)],
    flicker: [1.1, "b", (t, k = .16) => at(0, 0, 0, 1 - k * .5 * sin(t * 23) * during(t), 1 + k * (.6 * sin(t * 19) + .4 * sin(t * 37)) * during(t), 9 * k * 4 * sin(t * 15) * during(t) * .5)],
    wriggle: [1.1, "b", (t, a = 8) => at(0, 0, 0, 1, 1 + .004 * a * beat(t, 0, .3, .8), a * sin(5 * PI * t) * during(t, .25))],
    scribble: [1.1, "c", (t) => at(1.5 * sin(6 * PI * t) * during(t), .9 * sin(3 * PI * t) * during(t), 7 * sin(6 * PI * t + .6) * during(t))],
    // From one corner of its foot to the other. `half` is half as wide as that foot.
    waddle: [1.15, "b", (t, a = 13, half = 6.8) => { const r = -a * beat(t, .02, .18, .36) + .8 * a * beat(t, .36, .5, .66) - .35 * a * beat(t, .66, .77, .9), v = r * PI / 180, side = r < 0 ? -half : half; return at(side * (1 - cos(v)), -side * sin(v), r); }],
  };
})();

/** Cuts a path into the pieces that each start with an M, and says where those start on the grid. */
function cutPath(d) {
  const TAKES = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 }, out = [];
  let x = 0, y = 0, startX = 0, startY = 0;
  for (const [, letter, rest] of d.matchAll(/([a-z])([^a-z]*)/gi)) {
    const kind = letter.toUpperCase(), own = letter !== kind;
    // The two flags of an arc may stand against what follows them.
    const n = kind === "A" ? [...rest.matchAll(/([\d.]+)[\s,]*([\d.]+)[\s,]*(-?[\d.]+)[\s,]*([01])[\s,]*([01])[\s,]*(-?(?:\d+\.?\d*|\.\d+))[\s,]*(-?(?:\d+\.?\d*|\.\d+))/g)].flatMap((arc) => arc.slice(1).map(Number)) : (rest.match(/-?(?:\d+\.?\d*|\.\d+)/g) ?? []).map(Number);
    if (kind === "M") {
      [x, y] = [n[0] + (own ? x : 0), n[1] + (own ? y : 0)];
      [startX, startY] = [x, y];
      out.push(`M${trim(x)} ${trim(y)}`);
      // More pairs after the first are lines.
      if (n.length > 2) out[out.length - 1] += (own ? "l" : "L") + n.slice(2).join(" ");
      n.splice(0, 2);
    } else out[out.length - 1] += letter + rest.trim();
    const takes = TAKES[kind];
    if (kind === "Z") [x, y] = [startX, startY];
    for (let i = 0; takes && i + takes <= n.length; i += takes) {
      if (kind === "H") x = n[i] + (own ? x : 0);
      else if (kind === "V") y = n[i] + (own ? y : 0);
      else [x, y] = [n[i + takes - 2] + (own ? x : 0), n[i + takes - 1] + (own ? y : 0)];
    }
  }
  return out;
}

/** The parts of an icon, numbered as they are drawn: the outline of each, its box, and for a hole or what stands in one, what it is in. */
const partsOf = (() => {
  const known = new Map();
  const inside = ([x, y], dots) => {
    let odd = false;
    dots.forEach(([ax, ay], i) => {
      const [bx, by] = dots.at(i - 1);
      if (ay > y !== by > y && x < (bx - ax) * (y - ay) / (by - ay) + ax) odd = !odd;
    });
    return odd;
  };
  return (art) => {
    if (known.has(art)) return known.get(art);
    const holder = document.createElementNS("http://www.w3.org/2000/svg", "svg"), parts = [];
    holder.innerHTML = art;
    for (const path of holder.querySelectorAll("path")) {
      const line = path.getAttribute("fill") === "none", first = parts.length;
      const look = [...path.attributes].filter(({ name }) => name !== "d").map(({ name, value }) => ` ${name}="${value}"`).join("");
      for (const d of cutPath(path.getAttribute("d"))) {
        const shape = document.createElementNS("http://www.w3.org/2000/svg", "path");
        shape.setAttribute("d", d);
        const long = shape.getTotalLength();
        const dots = Array.from({ length: 64 }, (_, i) => { const { x, y } = shape.getPointAtLength(long * i / (line ? 63 : 64)); return [x, y]; });
        const xs = dots.map(([x]) => x), ys = dots.map(([, y]) => y);
        const [l, t, r, b] = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
        parts.push({ n: parts.length, d, look, line, dots, l, t, r, b, size: (r - l) * (b - t), depth: 0, within: null });
      }
      if (line) continue;
      for (const part of parts.slice(first)) {
        // A little towards the middle, as a hole may start at the edge of what it is in, such as the door of a house.
        const [mx, my] = [(part.l + part.r) / 2, (part.t + part.b) / 2], some = part.dots.filter((_, i) => i % 8 === 0).map(([x, y]) => [x + (mx - x) * .06, y + (my - y) * .06]);
        const around = parts.slice(first).filter((other) => other !== part && other.size > part.size && some.filter((dot) => inside(dot, other.dots)).length > 5);
        part.depth = around.length;
        part.within = around.sort((a, b) => a.size - b.size)[0] ?? null;
      }
    }
    for (const part of parts) part.has = ([x, y]) => part.line ? part.dots.some(([ax, ay]) => Math.hypot(ax - x, ay - y) < 1.2) : inside([x, y], part.dots);
    known.set(art, parts);
    return parts;
  };
})();

/** Reads what moves.js says about an icon: moves with the parts they are for. Without parts, all of the icon moves. */
function readMoves(text, parts) {
  const boxOf = (some) => ({ l: Math.min(...some.map((p) => p.l)), t: Math.min(...some.map((p) => p.t)), r: Math.max(...some.map((p) => p.r)), b: Math.max(...some.map((p) => p.b)) });
  const spot = (where, { l, t, r, b }) => {
    if (where === "star") return [(l + r) / 2, t + (b - t) * .5528];
    if (/^\d+$/.test(where)) return spot("c", parts[where]);
    if (where.includes(",")) return where.split(",").map(Number);
    return [where.includes("l") ? l : where.includes("r") ? r : (l + r) / 2, where.includes("t") ? t : where.includes("b") ? b : (t + b) / 2];
  };
  return text.split(";").flatMap((one) => {
    const [, which, apart, verb, args, where, late, long] = one.trim().match(/^(?:([\d,-]+)(?:~([\d.]+))? )?([a-z]+)(?:\(([^)]*)\))?(?:@([\w.,]+))?(?:\+([\d.]+))?(?::([\d.]+))?$/);
    const [time, origin, pose] = VERBS[verb], given = args ? args.split(",").map(Number) : [];
    const move = (some, delay) => ({
      some, delay, verb, time: Number(long ?? time), pose: (t) => pose(t, ...given), at: spot(where ?? origin, boxOf(some ?? parts)),
      // Blood does not go along with what turns this far, as it would end up above the icon.
      dry: Array.from({ length: 60 }, (_, i) => Math.abs(pose(i / 59, ...given)[2])).some((turned) => turned > 40),
    });
    if (!which) return [move(null, Number(late ?? 0))];
    const numbers = which.split(",").flatMap((range) => { const [from, to = from] = range.split("-").map(Number); return Array.from({ length: to - from + 1 }, (_, i) => from + i); });
    const some = numbers.map((n) => parts[n]);
    return apart ? some.map((part, i) => move([part], Number(late ?? 0) + i * Number(apart))) : [move(some, Number(late ?? 0))];
  });
}

/** The CSS that all signatures share. `when` says in which state they play. */
const SIGNATURE_CSS = (() => {
  const when = (state) => `:is(a,button,label,summary,[role=button]):not(:disabled)${state} .bloodicons-signature,svg${state}>.bloodicons-signature`;
  const back = "transform .4s cubic-bezier(.3,1.9,.5,1)", starts = `{--bloodicons-play:normal;transition:${back}}`;
  return "@media (prefers-reduced-motion:no-preference){"
    // `no no` makes the animation of every part one that cannot be read, so there is none. With `normal` it can be.
    // That is kept until the move is at its end, also when the pointer is gone. A browser that cannot do so stops halfway.
    + `.bloodicons-signature{--bloodicons-play:no no;transition:--bloodicons-play 0s var(--all) allow-discrete,${back};transform-origin:12px 15px}`
    + `@media (hover:hover){${when(":hover")}${starts}}`
    + `${when(":focus-visible")},.bloodicons-signature:is(.bloodicons-go,.bloodicons-over)${starts}`
    // A finger does not point, so a press starts it as well.
    + `${when(":active")}{--bloodicons-play:normal;transform:scale(1.09,.86);transition:transform .09s ease-out}`
    + ".bloodicons-move{animation:var(--bloodicons-play) var(--move) var(--all) linear var(--late,0s)}"
    + ".bloodicons-over .bloodicons-move{animation-iteration-count:infinite}}"
    + "@keyframes bloodicons-flush{12%,62%{color:#f23652}}";
})();

/** The shapes of an icon that moves in its own way. `over` has it go on and on, with a pause. `css` is left out where the page has it. */
function signing(name, shapes, id = `m${masks++}`, { over = false, css = true } = {}) {
  const { art } = drawings.get(name), parts = partsOf(art), moves = readMoves(MOVES[name], parts);
  const moving = Math.max(...moves.map(({ delay, time }) => delay + time)), all = moving + (over ? 1.5 : .35);
  const frames = [], names = new Map();
  // With other blood, or played in another way, the same icon has other keyframes. In one page they must not have the same name.
  const mine = `bloodicons-${name}${over ? "-over" : ""}${["kind", "amount", "seed"].every((key) => blood[key] === AS_DRAWN[key]) ? "" : `-${blood.kind}${Math.round(blood.amount * 100)}-${blood.seed}`}`;
  /** A number as short as it can be, as there are many of them. */
  const few = (v, places = 2) => String(+v.toFixed(places)).replace(/^(-?)0\./, "$1.");
  /** Writes keyframes down and gives their name. `at` gives numbers for a moment in seconds, `text` makes them into CSS. What lies on a line between two others is left out. */
  const keyframes = (at, most, text, until) => {
    const count = Math.ceil(until * 60), all60 = Array.from({ length: count + 1 }, (_, i) => at(i / 60));
    const keep = new Set([0, count]);
    const split = (a, b) => {
      let worst = 1, where = 0;
      for (let i = a + 1; i < b; i++) for (let c = 0; c < most.length; c++) {
        const off = Math.abs(all60[i][c] - all60[a][c] - (all60[b][c] - all60[a][c]) * (i - a) / (b - a)) / most[c];
        if (off > worst) [worst, where] = [off, i];
      }
      if (!where) return;
      keep.add(where);
      split(a, where);
      split(where, b);
    };
    split(0, count);
    const body = [...keep].sort((a, b) => a - b).map((i) => `${i === count ? `${few(until / all * 100, 1)}%${until < all ? ",to" : ""}` : `${few(i / 60 / all * 100, 1)}%`}{${text(all60[i])}}`).join("");
    if (!names.has(body)) {
      names.set(body, `${mine}-${names.size + 1}`);
      frames.push(`@keyframes ${names.get(body)}{${body}}`);
    }
    return names.get(body);
  };
  const posed = (pose) => {
    const used = [0, 1, 2, 3, 4, 5, 6].map((c) => Array.from({ length: 60 }, (_, i) => pose(i / 59)[c]).some((v) => Math.abs(v - (c > 2 && c !== 5 ? 1 : 0)) > .002));
    return ([x, y, r, w, h, slant, seen]) => {
      const does = [];
      if (used[0] && used[1]) does.push(`translate(${few(x)}px,${few(y)}px)`);
      else if (used[0]) does.push(`translateX(${few(x)}px)`);
      else if (used[1]) does.push(`translateY(${few(y)}px)`);
      if (used[2]) does.push(`rotate(${few(r, 1)}deg)`);
      if (used[5]) does.push(`skewX(${few(-slant, 1)}deg)`);
      if (used[3] && used[4]) does.push(few(w, 3) === few(h, 3) ? `scale(${few(w, 3)})` : `scale(${few(w, 3)},${few(h, 3)})`);
      else if (used[3]) does.push(`scaleX(${few(w, 3)})`);
      else if (used[4]) does.push(`scaleY(${few(h, 3)})`);
      return [does.length && `transform:${does.join(" ")}`, used[6] && `opacity:${few(seen)}`].filter(Boolean).join(";");
    };
  };
  const group = (key, [x, y], inner, late = 0) => `<g class="bloodicons-move" style="--move:${key};${late ? `--late:${trim(late)}s;` : ""}transform-origin:${trim(x)}px ${trim(y)}px">${inner}</g>`;
  const NEAR = [.035, .035, .4, .006, .006, .4, .03];
  for (const move of moves) {
    move.key = keyframes((t) => move.pose(Math.min(1, t / move.time)), NEAR, posed(move.pose), move.time);
    // Whether it only slides and turns. What is on it can then go along in the same group, and keeps its shape. What flips takes its blood along as it is.
    move.stiff = move.verb === "flip" || Array.from({ length: 60 }, (_, i) => move.pose(i / 59)).every(([, , , w, h, slant]) => w === 1 && h === 1 && slant === 0);
  }
  const wrapped = (inner, some) => some.reduceRight((within, move) => group(move.key, move.at, within, move.delay), inner);

  const own = (part) => moves.filter(({ some }) => some?.includes(part));
  const inPart = (part) => parts.filter(({ within }) => within === part);
  let holes = 0;
  /** Shapes next to each other that move alike are one path. */
  const joined = (some, draw) => {
    const alike = new Map();
    for (const part of some) {
      const key = own(part).map((move) => moves.indexOf(move)).join() + part.look;
      alike.set(key, [...alike.get(key) ?? [], part]);
    }
    return [...alike.values()].map((same) => wrapped(draw(same), own(same[0]))).join("");
  };
  /** Solid parts, with their holes. What moves by itself inside them is drawn apart. */
  const solid = (edge) => (same) => {
    const lone = [], cut = [];
    const rest = (part) => part.d + inPart(part).map((inner) => {
      if (!own(inner).length) return rest(inner);
      (inner.depth % 2 ? cut : lone).push(inner);
      return "";
    }).join("");
    const d = same.map(rest).join(""), islands = [];
    let shape = `<path${same[0].look} d="${d}"/>`;
    if (cut.length) {
      const key = `${id}cut${holes++}`;
      const hole = (group) => {
        const gone = (part) => part.d + inPart(part).map((inner) => { if (!own(inner).length) return gone(inner); islands.push([inner, group]); return ""; }).join("");
        return `<path fill="#000" fill-rule="evenodd" stroke="${edge ? "#fff" : "none"}" d="${group.map(gone).join("")}"/>`;
      };
      shape = `<mask id="${key}" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48"><path fill="#fff" stroke="none" d="M-12-12h48v48h-48z"/>${joined(cut, hole)}</mask><g mask="url(#${key})">${shape}</g>`;
    }
    return shape + (lone.length ? joined(lone, solid(edge)) : "") + islands.map(([inner, around]) => wrapped(joined([inner], solid(edge)), own(around[0]))).join("");
  };
  const everywhere = moves.filter(({ some }) => !some), dry = everywhere.filter((move) => move.dry), wet = everywhere.filter((move) => !move.dry);
  const drawn = (edge) => wrapped(joined(parts.filter(({ within }) => !within), solid(edge)), dry);

  // The blood. First where it is, so that it knows which part it hangs from.
  const [, dx = 0, dy = 0, k = 1] = (shapes.match(/<g transform="translate\((-?[\d.]+) (-?[\d.]+)\) scale\(([\d.]+)\)">/) ?? []).map(Number);
  const swings = new Map();
  /** How blood at `x`, `y` is carried by the moves of its part, and how it swings and stretches from that. */
  const hanging = (x, y, some) => {
    // Two drips of a stiff part swing much the same, so they share it.
    const stiff = some.every((move) => move.stiff), near = stiff ? 5 : 1;
    const key = `${some.map((move) => moves.indexOf(move)).join()} ${Math.round(x / near)} ${Math.round(y / near)}`;
    if (swings.has(key)) return swings.get(key);
    const steps = [], until = moving + (over ? .5 : .35), STEP = 1 / 120;
    let sway = 0, swaying = 0, long = 0, growing = 0, before = null, longest = 0, lets = 0;
    for (let i = 0; i <= until * 120; i++) {
      const t = i * STEP;
      let px = x, py = y, turned = 0, seen = 1;
      for (const { verb, pose, at: [ox, oy], time, delay } of [...some].reverse()) {
        const [mx, my, r, wide, h, slant, o] = pose(Math.max(0, Math.min(1, (t - delay) / time))), a = r * Math.PI / 180, w = verb === "flip" ? 1 : wide;
        const ax = (px - ox) * w, ay = (py - oy) * h, sx = ax - ay * Math.tan(slant * Math.PI / 180);
        [px, py] = [ox + mx + sx * Math.cos(a) - ay * Math.sin(a), oy + my + sx * Math.sin(a) + ay * Math.cos(a)];
        turned += r;
        seen *= o;
      }
      const vx = before ? (px - before[0]) / STEP : 0, vy = before ? (py - before[1]) / STEP : 0;
      before = [px, py];
      const hold = (v, most) => Math.max(-most, Math.min(most, v));
      swaying += (230 * (hold(-vx * .055, 2.2) - sway) - 10 * swaying) * STEP;
      sway += swaying * STEP;
      // Every move shakes some loose, also of a part that stands still.
      const more = 1.1 * Math.sin(Math.PI * Math.min(1, t / moving)) ** 2;
      growing += (300 * (more + Math.max(-1.6, Math.min(2.6, -vy * .05)) - long) - 14 * growing) * STEP;
      long += growing * STEP;
      if (long > longest && t < moving * .8) [longest, lets] = [long, t];
      // At the end it is as it was drawn, whatever is left of the swing.
      const calm = Math.min(1, (until - t) / .2);
      if (i % 2 === 0) steps.push([px - x, py - y, turned, sway * 7 * calm, long * calm, seen]);
    }
    const last = (t) => steps[Math.min(steps.length - 1, Math.round(t * 60))];
    const turns = steps.some((step) => Math.abs(step[2]) > .3);
    const fades = steps.some((step) => step[5] < .99), moved = steps.some((step) => Math.hypot(step[0], step[1]) > .01 || Math.abs(step[2]) > .1);
    const swing = {
      stiff,
      carry: !stiff && (moved || fades) && keyframes((t) => last(t), [.05, .05, .6, 99, 99, .03], ([mx, my, r, , , o]) => `transform:translate(${few(mx)}px,${few(my)}px)${turns ? ` rotate(${few(r, 1)}deg)` : ""}${fades ? `;opacity:${few(o)}` : ""}`, until),
      sway: moved && keyframes((t) => last(t), [99, 99, .9, .9, 99, 99], ([, , r, s]) => `transform:${turns ? `rotate(${few(-r * .85, 1)}deg) ` : ""}skewX(${few(-s, 1)}deg)`, until),
      stem: keyframes((t) => last(t), [99, 99, 99, 99, .07, 99], ([, , , , l]) => `transform:scaleY(max(.3,1 + ${few(l)}/var(--long)))`, until),
      tip: keyframes((t) => last(t), [99, 99, 99, 99, .07, 99], ([, , , , l]) => `transform:translateY(max(var(--long)*-.7px,${few(l)}px))`, until),
      lets, most: longest,
    };
    swings.set(key, swing);
    return swing;
  };
  const lands = overPuddle(name);
  let blooded = "", pool = "", fallen = 0;
  let rest = withBlood(shapes, (d, tall = 1, down = 0) => {
    let runs = "";
    for (const { top, drips } of cutDrips(d)) {
      const x = (drips[0].mid + drips.at(-1).mid) / 2, y = top * tall + down, main = drips.reduce((a, b) => b.end > a.end ? b : a);
      // On the grid of the art, a little way into the icon.
      const on = [.2, .6, 0].map((deep) => [(main.mid - dx) / k, (top - dy) / k + deep]);
      const holder = on.map((dot) => parts.findLast((part) => !part.within && part.has(dot))).find(Boolean);
      // Of a slab only the icon in it moves.
      const some = blood.kind === "slab" ? [] : [...wet, ...holder ? own(holder).filter((move) => !move.dry) : []], swing = hanging(x, y, some);
      const from = Math.max(...drips.map((drip) => drip.from));
      let one = drips.length > 1 ? `<path fill="${PAINT}" d="M${trim(drips[0].mid)} ${trim(top)}V${trim(from)}H${trim(drips.at(-1).mid)}V${trim(top)}Z"/>` : "";
      for (const drip of drips) {
        const { long, neck, root, stem, tip } = cutTip(drip, top);
        const hangs = `<path fill="${PAINT}" d="${root}"/>${group(swing.stem, [0, neck], `<path fill="${PAINT}" d="${stem}"/>`)}${group(swing.tip, [0, 0], `<path fill="${PAINT}" d="${tip}"/>`)}`;
        one += `<g style="--long:${trim(long * tall)}">${swing.sway ? group(swing.sway, [drip.mid, top], hangs) : hangs}</g>`;
        if (drip !== main || fallen > 1) continue;
        const low = drip.end, r = Math.min(drip.half * .8, 1.1), ends = ((lands(drip.mid) ? 22.6 : 25 + 2 * r) - down) / tall - low, starts = swing.lets / all * 100, stops = Math.min(98, (swing.lets + .42) / all * 100);
        const key = `${mine}-drop${fallen++}`;
        frames.push(`@keyframes ${key}{0%,${trim(starts)}%{opacity:0;transform:translateY(${trim(swing.most)}px)}${trim(starts + .1)}%{opacity:1;transform:translateY(${trim(swing.most)}px);animation-timing-function:cubic-bezier(.5,0,.9,.6)}${trim(stops)}%,to{opacity:0;transform:translateY(${trim(Math.max(swing.most, ends))}px)}}`);
        one = `<g opacity="0" class="bloodicons-move" style="--move:${key}">${dropOf(drip.mid, low - .1, r)}</g>${one}`;
      }
      runs += swing.stiff ? wrapped(one, some) : swing.carry ? group(swing.carry, [x, y], one) : one;
    }
    blooded += tall === 1 ? runs : `<g transform="matrix(1 0 0 ${tall} 0 ${down})">${runs}</g>`;
    return "\0";
  });
  // A puddle lies on the ground, so it does not move along.
  rest = rest.replace(/<g fill="[^"]*"><path( d="[^"]*")\/><\/g>/, (_, path) => {
    if (blood.kind !== "puddle") return _;
    pool = `<path fill="${PAINT}"${path}/>`;
    return "";
  });
  const red = blooded && `<g class="bloodicons-move" style="--move:bloodicons-flush">${blooded}</g>`;
  // A coat reaches as far as the icon jumps.
  if (blood.kind === "dipped") rest = rest.replaceAll('x="0" y="0" width="24" height="24"', 'x="-12" y="-12" width="48" height="48"').replaceAll("M0 0h24v24H0z", "M-12-12h48v48h-48z");
  // Where the blood was, so that it stays behind the icon, or inside its mask.
  rest = rest.replace("\0", () => "\x01").replaceAll("\0", "");
  rest = rest.replaceAll(art, () => wrapped(drawn(blood.kind === "thick"), wet)).replace("\x01", () => red);
  return `${css ? `<style>${SIGNATURE_CSS}${frames.join("")}</style>` : `<style>${frames.join("")}</style>`}<g class="bloodicons-signature${over ? " bloodicons-over" : ""}" style="--all:${trim(all)}s">${pool}${rest}</g>`;
}
