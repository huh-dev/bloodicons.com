// The word at the top, in dots. Red soaks in from the left, and the blood runs down to the floor. It plays once in about
// four seconds, and again when clicked. Taken from bleed.js of bloodtrail.dev. Without it the word stands there in type.
(() => {
  const holder = document.getElementById("bleed");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const { min, max, abs, sin, exp, sqrt, round, floor, PI } = Math;
  const clamp = (v) => min(1, max(0, v));
  // The same number for the same n, so the word bleeds the same way every time.
  const chance = (n) => { const x = sin(n * 127.1 + 311.7) * 43758.5453; return x - floor(x); };
  const sheet = (w, h) => {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    return canvas.getContext("2d", { willReadFrequently: true });
  };

  // The blood comes slowly, then all at once, as in the visit it follows on bloodtrail.dev.
  const START = 4, END = 22, SPEED = 4.5;
  const BREAKS = [[17, .035], [19.5, .07], [19.9, .16], [20.3, .735]];
  const reach = (t) => t / END + .5 * BREAKS.reduce((sum, [at, much]) => t > at ? sum + much * (1 - exp((at - t) * 2.6)) : sum, 0);

  // How light it is goes in the red channel. Green says it is red ink.
  const tone = (light, red) => `rgb(${round(light * 255)}, ${red ? 255 : 0}, 0)`;
  const PATTERN = [0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21].map((n) => (n + .5) / 64);
  const ink = (r, g, b) => (255 << 24 | b << 16 | g << 8 | r) >>> 0;
  const BONE = ink(239, 233, 221), BLOOD = ink(220, 31, 58), DEEP = ink(78, 14, 26), BLACK = ink(10, 10, 10);
  const DOTS = new Uint32Array(2 * 64 * 256);
  PATTERN.forEach((limit, at) => {
    for (let l = 0; l < 256; l++) {
      DOTS[at << 8 | l] = l / 255 > limit ? BONE : BLACK;
      DOTS[1 << 14 | at << 8 | l] = l / 255 > .8 * limit ? BLOOD : DEEP;
    }
  });

  const screen = document.createElement("canvas"), output = screen.getContext("2d");
  let W = 0, H = 0, cap = 0, ground = 0, scene, light, clean, soaked, drops = [], time = START, frame = 0;

  /** Draws the word and finds where the blood can run from. `cap` is how high a letter is, `ground` where the floor is. */
  function set() {
    H = holder.clientHeight;
    cap = H / 1.86;
    ground = round(cap * 1.68);
    const font = `400 ${cap / .86}px Anton`, probe = sheet(1, 1);
    probe.font = font;
    W = round(probe.measureText("BLEED").width) + 6;
    screen.width = W;
    screen.height = H;
    scene = sheet(W, H);

    const word = sheet(W, H);
    word.fillStyle = "#fff";
    word.font = font;
    word.fillText("BLEED", 3, cap);
    const paint = (from, to, red) => {
      const p = sheet(W, H), shade = p.createLinearGradient(0, 0, cap * .12, cap);
      p.drawImage(word.canvas, 0, 0);
      p.globalCompositeOperation = "source-in";
      shade.addColorStop(0, tone(from, red));
      shade.addColorStop(.45, tone(from + (to - from) * .2, red));
      shade.addColorStop(1, tone(to, red));
      p.fillStyle = shade;
      p.fillRect(0, 0, W, H);
      return p.canvas;
    };
    clean = paint(1, .62);
    soaked = paint(.88, .6, true);

    const l = sheet(W, H), glow = l.createRadialGradient(0, 0, 0, 0, 0, 1);
    l.setTransform(W * .5, 0, 0, cap * .2, W * .5, ground);
    glow.addColorStop(0, tone(.24));
    glow.addColorStop(1, tone(0));
    l.fillStyle = glow;
    l.fillRect(-1, -1, 2, 2);
    light = l.canvas;

    // The lowest inked dot of every column. Blood runs only where the foot of a letter is level.
    const { data } = word.getImageData(0, 0, W, H), foot = [];
    for (let x = 0; x < W; x++) {
      let y = H - 1;
      while (y >= 0 && data[(y * W + x) * 4 + 3] < 128) y--;
      foot.push(y + 1);
    }
    const level = (x, y, by) => abs((foot[round(x)] ?? -99) - y) <= by;
    drops = [];
    for (let n = 0, x = cap * .1; x < W; x += cap * (.075 + chance(n + 40) * .085), n++) {
      const y = foot[round(x)], r = max(1.2, cap * (.017 + chance(n) * .026));
      if (!y || !level(x - r - 1, y, cap * .04) || !level(x + r + 1, y, cap * .04)) continue;
      const falls = chance(n + 90) < .36;
      drops.push({
        x, y, r, falls,
        to: falls ? ground : min(ground - cap * .1, y + cap * (.14 + chance(n + 7) ** 1.5 * .5)),
        late: chance(n + 21) * .03,
        slow: .035 + chance(n + 60) * .05,
        left: level(x - r * 2.4, y, 2) ? r * 2.4 : r,
        right: level(x + r * 2.4, y, 2) ? r * 2.4 : r,
      });
    }
  }

  function pool(s, pools) {
    const wet = (x) => pools.reduce((sum, [at, much, r]) => {
      const u = (x - at) / (cap * (.08 + much * .95) * (.7 + r / cap * 9));
      return abs(u) < 1 ? sum + (1 - u * u) ** 2 * (.15 + much * .85) : sum;
    }, 0);
    const shade = s.createLinearGradient(0, ground - cap * .1, 0, ground + cap * .14);
    shade.addColorStop(0, tone(.34, true));
    shade.addColorStop(1, tone(.8, true));
    s.fillStyle = shade;
    for (let x = 0; x < W; x++) {
      const deep = cap * .15 * sqrt(clamp(min(x, W - x) / (cap * .7))) * (1 - exp(-1.6 * sqrt(wet(x))));
      if (deep > .5) s.fillRect(x, round(ground - deep * .7), 1, max(1, round(deep * 1.7)));
    }
  }

  function run(s, d) {
    const long = d.now - d.y;
    if (long < 1) return;
    const thin = d.r * .82, tip = d.r * 1.12, neck = d.y + min(d.r * 2.8, long * .7), end = max(d.y, min(d.now, ground) - tip);
    const shade = s.createLinearGradient(d.x - tip, 0, d.x + tip, 0);
    shade.addColorStop(0, tone(.8, true));
    shade.addColorStop(.6, tone(.8, true));
    shade.addColorStop(1, tone(.42, true));
    s.fillStyle = shade;
    s.beginPath();
    s.moveTo(d.x - d.left, d.y - 1);
    s.quadraticCurveTo(d.x - thin, d.y, d.x - thin, neck);
    s.lineTo(d.x - tip, end);
    s.arc(d.x, end, tip, PI, 0, true);
    s.lineTo(d.x + thin, neck);
    s.quadraticCurveTo(d.x + thin, d.y, d.x + d.right, d.y - 1);
    s.fill();
  }

  function show() {
    const s = scene, far = reach(time), pools = [];
    s.clearRect(0, 0, W, H);
    s.drawImage(light, 0, 0);
    for (const d of drops) {
      const age = far - d.x / W - d.late;
      d.now = age <= 0 ? 0 : d.y + (d.to - d.y) * (1 - exp(-age / d.slow)) * (d.falls ? 1.06 : 1);
      if (d.falls && d.now >= d.to) pools.push([d.x, 1 - exp(-(age - d.slow * 2.87) / .16), d.r]);
    }
    if (pools.length) pool(s, pools);
    s.drawImage(clean, 0, 0);
    s.save();
    s.beginPath();
    s.moveTo(0, 0);
    for (let y = 0; y <= H; y += 2) s.lineTo(far * W + (sin(y / cap * 9) * .035 + sin(y / cap * 23 + 2) * .015) * cap * clamp(far * 8), y);
    s.lineTo(0, H);
    s.clip();
    s.drawImage(soaked, 0, 0);
    s.restore();
    for (const d of drops) run(s, d);

    const image = s.getImageData(0, 0, W, H), dots = new Uint32Array(image.data.buffer);
    for (let y = 0, n = 0; y < H; y++) for (let x = 0; x < W; x++, n++) {
      const d = dots[n];
      dots[n] = d >>> 31 ? DOTS[((d >>> 8 & 255) > 100 ? 1 << 14 : 0) | ((y & 7) << 3 | x & 7) << 8 | d & 255] : 0;
    }
    output.putImageData(image, 0, 0);
  }

  function play() {
    cancelAnimationFrame(frame);
    time = still.matches ? END : START;
    show();
    if (still.matches) return;
    let before = performance.now();
    const step = (now) => {
      time = min(END, time + clamp((now - before) / 40) * .04 * SPEED);
      before = now;
      show();
      if (time < END) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  }

  document.fonts.load("400 100px Anton", "BLEED").then((faces) => {
    if (!faces.length) return;
    const again = document.createElement("button");
    again.type = "button";
    again.title = "let it bleed again";
    again.append(...holder.childNodes, screen);
    again.addEventListener("click", play);
    screen.setAttribute("aria-hidden", "true");
    holder.append(again);
    holder.classList.add("drawn");
    let tall = holder.clientHeight;
    set();
    play();
    new ResizeObserver(() => {
      if (holder.clientHeight === tall) return;
      tall = holder.clientHeight;
      set();
      show();
    }).observe(holder);
    still.addEventListener("change", () => { if (still.matches) play(); });
  }, () => {});
})();
