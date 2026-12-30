// The icons are jelly. They dent where the pointer touches them, deeper while it is pressed, and wobble back.
// An icon lies in a grid of springs that are tied to their neighbours, and its shapes follow the grid. At rest it is exactly
// as it was drawn. What is copied is drawn afresh in blood.js, so a dent is never in it.
(() => {
  const { min, max, abs, sin, cos, tan, atan2, sqrt, exp, hypot, ceil, floor, PI } = Math;
  const clamp = (v, low, high) => max(low, min(high, v));

  // The grid: SIDE by SIDE points, GAP apart, the first at FROM. It reaches past the icon, as a curve needs four points each way.
  const GAP = 4, FROM = -5, SIDE = 10;
  // How firm it is, how strongly neighbours pull each other, and how soon it is still.
  const FIRM = 300, TIED = 950, CALM = 7.5;
  // How far the pointer pushes and how wide, over the icon and pressed.
  const TOUCH = [6.6, 4], PRESS = [10.2, 5];
  const STEP = 1 / 120;

  /** The parts of a path as cubic curves: its points as [x, y, x, y, ...] and its commands. Lines are cut up, so that they can bend. */
  function curves(d) {
    const points = [], commands = [];
    let x = 0, y = 0, startX = 0, startY = 0;
    // The control point before, for S and T.
    let nearX = 0, nearY = 0, before = "";
    const curve = (...to) => {
      points.push(...to);
      commands.push("C");
      [nearX, nearY, x, y] = to.slice(2);
    };
    const line = (toX, toY) => {
      const far = hypot(toX - x, toY - y), parts = ceil(far / 2.4), dx = (toX - x) / parts, dy = (toY - y) / parts;
      if (far < 1e-6) return;
      for (let i = 0; i < parts; i++) curve(x + dx / 3, y + dy / 3, x + dx * 2 / 3, y + dy * 2 / 3, x + dx, y + dy);
    };
    const quad = (cx, cy, toX, toY) => {
      curve(x + (cx - x) * 2 / 3, y + (cy - y) * 2 / 3, toX + (cx - toX) * 2 / 3, toY + (cy - toY) * 2 / 3, toX, toY);
      nearX = cx;
      nearY = cy;
    };
    // From the notes on arcs in the SVG standard.
    const arc = (rx, ry, turn, large, sweep, toX, toY) => {
      if (!rx || !ry) return line(toX, toY);
      const c = cos(turn * PI / 180), s = sin(turn * PI / 180), dx = (x - toX) / 2, dy = (y - toY) / 2;
      const u = c * dx + s * dy, v = c * dy - s * dx, short = sqrt(max(1, (u / rx) ** 2 + (v / ry) ** 2));
      rx *= short;
      ry *= short;
      const under = (rx * v) ** 2 + (ry * u) ** 2;
      if (!under) return;
      const q = (large === sweep ? -1 : 1) * sqrt(max(0, ((rx * ry) ** 2 - under) / under)), cu = q * rx * v / ry, cv = -q * ry * u / rx;
      const midX = c * cu - s * cv + (x + toX) / 2, midY = s * cu + c * cv + (y + toY) / 2;
      const first = atan2((v - cv) / ry, (u - cu) / rx);
      let angle = atan2((-v - cv) / ry, (-u - cu) / rx) - first;
      if (sweep && angle < 0) angle += 2 * PI;
      if (!sweep && angle > 0) angle -= 2 * PI;
      const parts = ceil(abs(angle) / (PI / 3)), part = angle / parts, pull = 4 / 3 * tan(part / 4);
      const at = (a, b) => [midX + c * rx * a - s * ry * b, midY + s * rx * a + c * ry * b];
      for (let i = 0; i < parts; i++) {
        const a = first + i * part, b = a + part;
        curve(...at(cos(a) - pull * sin(a), sin(a) + pull * cos(a)), ...at(cos(b) + pull * sin(b), sin(b) - pull * cos(b)), ...at(cos(b), sin(b)));
      }
    };
    const NUMBER = "[-+]?(?:\\d+\\.?\\d*|\\.\\d+)", NEXT = "[\\s,]*";
    // The two flags of an arc may stand against what follows them.
    const ARC = new RegExp([NUMBER, NUMBER, NUMBER, "[01]", "[01]", NUMBER, NUMBER].map((part) => `(${part})`).join(NEXT), "g");
    const TAKES = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
    for (const [, letter, rest] of d.matchAll(/([a-z])([^a-z]*)/gi)) {
      let kind = letter.toUpperCase();
      const own = letter !== kind;
      if (kind === "Z") {
        line(startX, startY);
        commands.push("Z");
        before = kind;
        continue;
      }
      const numbers = (kind === "A" ? [...rest.matchAll(ARC)].flatMap((arc) => arc.slice(1)) : rest.match(new RegExp(NUMBER, "g"))).map(Number);
      for (let i = 0; i < numbers.length; i += TAKES[kind]) {
        if (kind === "M" && i) kind = "L";
        const n = numbers.slice(i, i + TAKES[kind]), dx = own ? x : 0, dy = own ? y : 0;
        const p = kind === "A" ? n : n.map((v, at) => v + ((kind === "V" || at % 2) ? dy : dx));
        const again = (kinds) => kinds.includes(before) ? [2 * x - nearX, 2 * y - nearY] : [x, y];
        if (kind === "M") {
          [x, y] = [startX, startY] = p;
          points.push(x, y);
          commands.push("M");
        } else if (kind === "L") line(...p);
        else if (kind === "H") line(p[0], y);
        else if (kind === "V") line(x, p[0]);
        else if (kind === "C") curve(...p);
        else if (kind === "S") curve(...again("CS"), ...p);
        else if (kind === "Q") quad(...p);
        else if (kind === "T") quad(...again("QT"), ...p);
        else arc(...n.slice(0, 5), n[5] + dx, n[6] + dy);
        before = kind;
      }
    }
    return { points, commands };
  }

  /** How much each of four grid points in a row counts for something `f` of the way between the middle two. */
  const shares = (f) => [(1 - f) ** 3 / 6, (3 * f ** 3 - 6 * f ** 2 + 4) / 6, (-3 * f ** 3 + 3 * f ** 2 + 3 * f + 1) / 6, f ** 3 / 6];

  /** The icons that were touched, each by its SVG. */
  const bodies = new Map();
  function bodyOf(svg) {
    if (bodies.has(svg)) return bodies.get(svg);
    // A dent may push a shape over the edge of the grid, and a mask would cut it off there.
    for (const mask of svg.querySelectorAll("mask")) {
      for (const [key, value] of Object.entries({ x: -8, y: -8, width: 40, height: 40 })) mask.setAttribute(key, value);
    }
    let low = 0;
    const shapes = [];
    for (const path of svg.querySelectorAll("path")) {
      const d = path.getAttribute("d");
      if (d === "M0 0h24v24H0z") {
        path.setAttribute("d", "M-8-8h40v40h-40z");
        continue;
      }
      // Icons are only moved and scaled, never turned.
      let matrix = new DOMMatrix();
      for (let node = path; node !== svg; node = node.parentNode) {
        const own = node.transform?.baseVal.consolidate();
        if (own) matrix = DOMMatrix.fromMatrix(own.matrix).multiply(matrix);
      }
      const { points, commands } = curves(d), places = [];
      for (let i = 0; i < points.length; i += 2) {
        const x = matrix.a * points[i] + matrix.e, y = matrix.d * points[i + 1] + matrix.f;
        const gx = (x - FROM) / GAP, gy = (y - FROM) / GAP, column = clamp(floor(gx), 1, SIDE - 3), row = clamp(floor(gy), 1, SIDE - 3);
        const across = shares(gx - column);
        low = max(low, y);
        places.push({ x, y, first: (row - 1) * SIDE + column - 1, share: shares(gy - row).flatMap((v) => across.map((h) => h * v)) });
      }
      shapes.push({ path, d, commands, points, places, scaleX: matrix.a, scaleY: matrix.d });
    }
    // `at` and `speed` are of the grid, as [x, y, x, y, ...]. `squash` is of the whole icon.
    const body = { svg, shapes, low, at: new Float32Array(SIDE * SIDE * 2), speed: new Float32Array(SIDE * SIDE * 2), squash: 0, squashing: 0, over: false, down: false, x: 0, y: 0, awake: false };
    bodies.set(svg, body);
    return body;
  }

  function step(body) {
    const { at, speed } = body, [push, wide] = body.down ? PRESS : TOUCH;
    body.squashing += (-420 * body.squash - 8.5 * body.squashing) * STEP;
    body.squash += body.squashing * STEP;
    for (let row = 0, n = 0; row < SIDE; row++) for (let column = 0; column < SIDE; column++) {
      let away = 0, dx = 0, dy = 0;
      if (body.over) {
        dx = FROM + column * GAP - body.x;
        dy = FROM + row * GAP - body.y;
        away = push / wide * exp(.5 - (dx * dx + dy * dy) / (2 * wide * wide));
      }
      for (const to of [dx * away, dy * away]) {
        const here = at[n];
        const pull = (column ? at[n - 2] : here) + (column < SIDE - 1 ? at[n + 2] : here) + (row ? at[n - 2 * SIDE] : here) + (row < SIDE - 1 ? at[n + 2 * SIDE] : here) - 4 * here;
        speed[n] += (FIRM * (to - here) + TIED * pull - CALM * speed[n]) * STEP;
        n++;
      }
    }
    for (let n = 0; n < at.length; n++) at[n] += speed[n] * STEP;
  }

  function paint({ shapes, at, squash, low }) {
    const tall = clamp(1 + squash, .55, 1.6), wide = tall ** -.7, foot = low - 4;
    for (const { path, commands, points, places, scaleX, scaleY } of shapes) {
      const moved = places.map(({ x, y, first, share }, i) => {
        let dx = (x - 12) * (wide - 1), dy = (y - foot) * (tall - 1);
        for (let n = 0; n < 16; n++) {
          const from = 2 * (first + (n >> 2) * SIDE + (n & 3));
          dx += share[n] * at[from];
          dy += share[n] * at[from + 1];
        }
        return `${(points[2 * i] + dx / scaleX).toFixed(2)} ${(points[2 * i + 1] + dy / scaleY).toFixed(2)}`;
      });
      let next = 0;
      path.setAttribute("d", commands.map((c) => c === "Z" ? c : c + moved.slice(next, next += c === "M" ? 1 : 3).join(" ")).join(""));
    }
  }

  const isStill = ({ over, squash, squashing, at, speed }) => !over && abs(squash) < .002 && abs(squashing) < .03
    && at.every((v) => abs(v) < .01) && speed.every((v) => abs(v) < .15);
  /** Puts an icon back as it was drawn. */
  function settle(body) {
    body.over = body.down = body.awake = false;
    body.squash = body.squashing = 0;
    body.at.fill(0);
    body.speed.fill(0);
    for (const { path, d } of body.shapes) path.setAttribute("d", d);
  }

  let frame = 0, last = 0, left = 0;
  function tick(now) {
    // After a pause it goes on where it was.
    left += min(.05, (now - last) / 1000);
    last = now;
    const steps = floor(left / STEP);
    left -= steps * STEP;
    frame = 0;
    for (const body of bodies.values()) {
      // Another blood or another icon draws a new SVG.
      if (!body.svg.isConnected) bodies.delete(body.svg);
      else if (body.awake) {
        for (let i = 0; i < steps; i++) step(body);
        if (isStill(body)) settle(body);
        else {
          paint(body);
          frame ||= requestAnimationFrame(tick);
        }
      }
    }
  }
  function wake(body) {
    body.awake = true;
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  const PLACES = ".tile, .stage, .hit-large";
  const svgIn = (place) => place.querySelector(":scope > svg, .big > svg");
  /** Knocks an icon, so that it wobbles without being touched. */
  window.wobble = (place, much = 1) => {
    if (still.matches) return;
    const body = bodyOf(svgIn(place));
    body.squashing -= 2.2 * much;
    for (let n = 0; n < body.speed.length; n += 2) body.speed[n + 1] += 18 * much * sin(n * .31);
    wake(body);
  };
  /** Knocks every icon in view, one after the other. */
  window.wobbleAll = () => {
    const seen = items.map((item) => item.querySelector(".tile")).filter((tile) => {
      const { top, bottom, height } = tile.getBoundingClientRect();
      return height && bottom > 0 && top < innerHeight;
    });
    seen.forEach((tile, i) => setTimeout(wobble, i * 25, tile, .8));
  };

  /** The icon under the pointer. */
  let touched = null, before = { x: 0, y: 0, time: 0 };
  function leave() {
    if (touched) touched.over = touched.down = false;
    touched = null;
  }
  function touch(event) {
    const place = event.target.closest?.(PLACES), svg = place && !event.target.closest(".on") && svgIn(place);
    const body = svg ? bodyOf(svg) : null;
    if (body !== touched) leave();
    if (!body) return;
    const box = svg.getBoundingClientRect();
    touched = body;
    body.over = true;
    body.x = (event.clientX - box.x) / box.width * 24;
    body.y = (event.clientY - box.y) / box.height * 24;
    wake(body);
  }
  addEventListener("pointermove", (event) => {
    const { clientX: x, clientY: y, timeStamp: time } = event, past = max(8, time - before.time);
    const speedX = clamp((x - before.x) / past, -4, 4), speedY = clamp((y - before.y) / past, -4, 4);
    before = { x, y, time };
    if (still.matches || (event.pointerType === "touch" && !touched)) return;
    touch(event);
    if (!touched || past > 120) return;
    // The jelly is dragged along a little.
    for (let row = 0, n = 0; row < SIDE; row++) for (let column = 0; column < SIDE; column++, n += 2) {
      const near = 9 * exp(-((FROM + column * GAP - touched.x) ** 2 + (FROM + row * GAP - touched.y) ** 2) / 40);
      touched.speed[n] += speedX * near;
      touched.speed[n + 1] += speedY * near;
    }
  }, { passive: true });
  addEventListener("pointerdown", (event) => {
    if (still.matches) return;
    touch(event);
    if (touched) touched.down = true;
  }, { passive: true });
  for (const type of ["pointerup", "pointercancel"]) addEventListener(type, (event) => {
    if (touched) touched.down = false;
    // A finger is gone when it lets go.
    if (event.pointerType === "touch") leave();
  });
  document.documentElement.addEventListener("pointerleave", leave);
  still.addEventListener("change", () => {
    leave();
    for (const body of bodies.values()) settle(body);
  });
})();
