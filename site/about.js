// The about page: the three icons, and the sign with the visits. Without this the icons play once and there is no sign.
const huddle = $("huddle");
/** Out of .play the icons answer the pointer again. */
const rest = () => Promise.all(huddle.getAnimations({ subtree: true }).map((a) => a.finished)).then(() => huddle.classList.remove("play"), () => {});
rest();
huddle.addEventListener("click", () => {
  huddle.classList.remove("play");
  huddle.getBoundingClientRect();
  huddle.classList.add("play");
  rest();
});

const TURNS = 6;
const wait = (ms) => new Promise((done) => setTimeout(done, ms));
const halves = (digit) => `<i class="upper">${digit}</i><i class="lower">${digit}</i>`;

/** Turns a tile to its next digit: the old upper half falls away, and the new lower half lands. */
async function turn(tile, to) {
  const [upper, lower] = tile.children;
  const falls = upper.cloneNode(true), lands = lower.cloneNode(true);
  upper.textContent = lands.textContent = to;
  tile.append(falls);
  await falls.animate({ transform: ["rotateX(0)", "rotateX(-90deg)"] }, { duration: 55, easing: "ease-in" }).finished;
  falls.replaceWith(lands);
  await lands.animate({ transform: ["rotateX(90deg)", "rotateX(0)"] }, { duration: 60, easing: "ease-out" }).finished;
  lower.textContent = to;
  lands.remove();
}

/** Starts a few digits back and turns to the right one. */
async function roll(tile, late) {
  const end = Number(tile.dataset.digit);
  tile.innerHTML = halves((end - TURNS + 10) % 10);
  await wait(late);
  for (let left = TURNS - 1; left >= 0 && !still.matches; left--) await turn(tile, (end - left + 10) % 10);
  tile.innerHTML = halves(end);
}

/** The sign. It turns once, when it is seen. */
function show(total) {
  const text = total.toLocaleString("en"), flaps = $("flaps");
  flaps.setAttribute("aria-label", text);
  flaps.innerHTML = [...text].map((c) => c === "," ? "<u>,</u>" : `<span class="flap" data-digit="${c}">${halves(c)}</span>`).join("");
  $("visits").hidden = false;
  if (still.matches) return;
  new IntersectionObserver(([entry], watch) => {
    if (!entry.isIntersecting) return;
    watch.disconnect();
    flaps.querySelectorAll(".flap").forEach((tile, i) => roll(tile, 350 + i * 70));
  }, { threshold: .9 }).observe(flaps);
}

// Where nothing counts the visits, the sign stays away.
visit.then((counted) => counted ?? fetch("/api/visits"))
  .then((answer) => answer.ok && answer.json())
  .then((got) => { if (got?.total > 0) show(got.total); })
  .catch(() => {});
