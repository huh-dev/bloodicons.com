// The motion of an open icon as a GIF, for where an SVG cannot go: emoji, slides, posts. It is made here in the browser, without a library.
// Each picture is the SVG held still at one moment, drawn by the browser as a .png is. One round is enough, as the motions are loops.

/** What an emoji may weigh on Discord. */
const EMOJI = { px: 128, most: 256 * 1024 };
/** The times between two pictures to choose from, in hundredths of a second: browsers slow down what is faster than 2. */
const PACES = [4, 5, 6, 8, 10];

/** A moving SVG, ready to be held still: how long one round takes, and its text at a moment of it. */
function rounds(text) {
  // Each drip has its own time, so they never all start again together. Here they get times that fit in the longest one.
  const times = [...text.matchAll(/--(?:time|all):([\d.]+)s/g)].map(([, time]) => Number(time)), long = Math.max(...times);
  const even = text.replace(/--time:([\d.]+)s;--wait:(-?[\d.]+)s/g, (_, time, wait) => {
    const fits = long / Math.round(long / time);
    return `--time:${fits}s;--wait:${wait * fits / time}s`;
  });
  // A picture is the same for everyone, so it does not ask who wants less motion. That is for the one who shows it.
  const held = even.replaceAll("(prefers-reduced-motion:no-preference)", "all").replace("<style>", "<style>*{animation-play-state:paused!important}");
  return {
    long,
    at(part) {
      // From the second round on, as in the first some have not begun.
      const t = long * (1 + part), less = (_, name, wait) => `--${name}:${(wait - t).toFixed(4)}s`;
      return held.replace(/--(wait|late):(-?[\d.]+)s/g, less).replace(/--all:/g, `--late:${-t.toFixed(4)}s;--all:`);
    },
  };
}

/** Draws an SVG of `box` units, [left, top, size], on a canvas of `px` wide and gives its pixels. */
async function pixels(pen, text, px, [x, y, size], behind) {
  const image = new Image();
  image.src = `data:image/svg+xml,${encodeURIComponent(text.replace(/width="\d+" height="\d+" viewBox="[^"]*"/, `width="${px}" height="${px}" viewBox="${x} ${y} ${size} ${size}"`))}`;
  await image.decode();
  pen.clearRect(0, 0, px, px);
  if (behind) {
    pen.fillStyle = behind;
    pen.fillRect(0, 0, px, px);
  }
  pen.drawImage(image, 0, 0, px, px);
  return new Uint32Array(pen.getImageData(0, 0, px, px).data.buffer);
}
const penOf = (px) => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = px;
  return canvas.getContext("2d", { willReadFrequently: true });
};

/** At most 255 colours out of those that were counted. What is much alike becomes the one that is there most, so flat colours stay as they are. */
function paletteOf(counted) {
  for (let bits = 8; ; bits--) {
    const near = new Map(), mask = 0x010101 * (0xff00 >> bits & 0xff);
    for (const [colour, count] of counted) if (!(near.get(colour & mask)?.[1] >= count)) near.set(colour & mask, [colour, count]);
    if (near.size < 256) return [...near.values()].map(([colour]) => colour);
  }
}

/** The pixels of a part of a picture, in the packing of a GIF: LZW, in blocks of at most 255 bytes. */
function packed(dots, bits) {
  const out = [bits], clear = 1 << bits;
  let block = [], held = 0, filled = 0, wide = bits + 1, next = clear + 2, known = new Map();
  const put = (code) => {
    held |= code << filled;
    for (filled += wide; filled >= 8; filled -= 8) {
      block.push(held & 255);
      held >>>= 8;
      if (block.length === 255) {
        out.push(255, ...block);
        block = [];
      }
    }
  };
  put(clear);
  let run = dots[0];
  for (let i = 1; i < dots.length; i++) {
    const key = run << 8 | dots[i], found = known.get(key);
    if (found !== undefined) {
      run = found;
      continue;
    }
    put(run);
    if (next < 4096) {
      if (next === 1 << wide) wide++;
      known.set(key, next++);
    } else {
      put(clear);
      [wide, next, known] = [bits + 1, clear + 2, new Map()];
    }
    run = dots[i];
  }
  put(run);
  // The reader has made one more by now, which may need another bit.
  if (next === 1 << wide && wide < 12) wide++;
  put(clear + 1);
  if (filled) block.push(held & 255);
  if (block.length) out.push(block.length, ...block);
  out.push(0);
  return out;
}

/** Makes a GIF of a moving SVG, `px` wide. Without `behind`, a colour, it is see-through. `tell` hears how far it is, from 0 to 1. */
async function gifOf(text, px, behind, tell) {
  const round = rounds(text), jumps = text.includes("bloodicons-signature");
  // First small, to see which colours there are, and how far a signature jumps out of its box. A drop may fall out of the picture.
  const first = penOf(192), counted = new Map(), wide = jumps ? [-12, -12, 48] : [0, 0, 24], looks = Math.ceil(round.long * 25);
  const colourOf = (dot) => dot & 0xffffff;
  /** A GIF has no soft edges: on nothing, a pixel is there or not. */
  const seen = (dot) => dot >>> 24 > 127;
  let over = 0;
  for (let i = 0; i < looks; i++) {
    let still = round.at(i / looks);
    if (jumps) still = still.replace("<style>", '<style>[style*="-drop"]{animation:none!important}');
    (await pixels(first, still, 192, wide, behind)).forEach((dot) => {
      if (!seen(dot)) return;
      const colour = colourOf(dot);
      counted.set(colour, (counted.get(colour) ?? 0) + 1);
    });
    if (jumps) {
      const dots = behind ? await pixels(first, still, 192, wide) : new Uint32Array(first.getImageData(0, 0, 192, 192).data.buffer);
      dots.forEach((dot, at) => {
        if (!seen(dot)) return;
        const x = at % 192 / 4 - 12, y = Math.floor(at / 192) / 4 - 12;
        over = Math.max(over, -x, -y, x + .25 - 24, y + .25 - 24);
      });
    }
    tell(.3 * i / looks);
  }
  const box = [-over, -over, 24 + 2 * over];
  const palette = paletteOf(counted), none = palette.length, nearest = new Map(palette.map((colour, i) => [colour, i]));
  const indexOf = (dot) => {
    if (!behind && !seen(dot)) return none;
    const colour = colourOf(dot);
    let index = nearest.get(colour);
    if (index === undefined) {
      let least = Infinity;
      palette.forEach((other, i) => {
        const r = (colour & 255) - (other & 255), g = (colour >> 8 & 255) - (other >> 8 & 255), b = (colour >> 16) - (other >> 16), off = r * r + g * g + b * b;
        if (off < least) [least, index] = [off, i];
      });
      nearest.set(colour, index);
    }
    return index;
  };
  const bits = Math.max(2, Math.ceil(Math.log2(none + 1))), two = (n) => [n & 255, n >> 8];
  const head = new Uint8Array([...new TextEncoder().encode("GIF89a"), ...two(px), ...two(px), 0xf0 | bits - 1, none, 0,
    ...Array.from({ length: 1 << bits }, (_, i) => palette[i] ?? 0).flatMap((c) => [c & 255, c >> 8 & 255, c >> 16]),
    // Again and again.
    0x21, 0xff, 11, ...new TextEncoder().encode("NETSCAPE2.0"), 3, 1, 0, 0, 0]);

  const pen = penOf(px);
  const made = async (pace) => {
    const count = Math.max(2, Math.round(round.long * 100 / pace)), parts = [head];
    let before = null, waiting = null, size = head.length + 1;
    /** Writes a picture down, once it is known how long it stays. */
    const write = () => {
      const { l, t, w, h, dots, stays } = waiting;
      // See-through pictures are wiped before the next one. The others stay, and the next only has what changed.
      const part = new Uint8Array([0x21, 0xf9, 4, (behind ? 1 : 2) << 2 | 1, ...two(stays), none, 0, 0x2c, ...two(l), ...two(t), ...two(w), ...two(h), 0].concat(packed(dots, bits)));
      parts.push(part);
      size += part.length;
    };
    for (let i = 0; i < count; i++) {
      const now = Uint8Array.from(await pixels(pen, round.at(i / count), px, box, behind), indexOf);
      tell(.3 + .7 * i / count);
      const has = (at) => behind ? !before || now[at] !== before[at] : now[at] !== none;
      let l = px, t = px, r = -1, b = -1, same = !!before;
      for (let at = 0; at < now.length; at++) {
        if (same && now[at] !== before[at]) same = false;
        if (!has(at)) continue;
        const x = at % px, y = (at - x) / px;
        if (x < l) l = x;
        if (x > r) r = x;
        if (y < t) t = y;
        if (y > b) b = y;
      }
      if (same) {
        waiting.stays += pace;
        continue;
      }
      if (waiting) write();
      // An empty picture still has a pixel.
      if (r < 0) [l, t, r, b] = [0, 0, 0, 0];
      const w = r - l + 1, h = b - t + 1;
      waiting = { l, t, w, h, stays: pace, dots: Uint8Array.from({ length: w * h }, (_, at) => { const from = (t + Math.floor(at / w)) * px + l + at % w; return has(from) ? now[from] : none; }) };
      before = now;
    }
    write();
    return { size, file: new Blob([...parts, new Uint8Array([0x3b])], { type: "image/gif" }) };
  };
  // One that is too heavy for an emoji gets fewer pictures.
  for (const pace of PACES) {
    const { size, file } = await made(pace);
    if (px !== EMOJI.px || size <= EMOJI.most || pace === PACES.at(-1)) return file;
  }
}
