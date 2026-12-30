// The about page: the three icons, and the sign with the visits. Without this the icons play once and the sign is blank.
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

/** Turns from 0 up to the right digit. */
async function roll(tile, late) {
  const end = Number(tile.dataset.digit);
  await wait(late);
  for (let digit = 1; digit <= end && !still.matches; digit++) await turn(tile, digit);
  tile.innerHTML = halves(end);
}

/** The sign. It stands at 0 and turns once, when it is seen. */
function show(total) {
  const text = total.toLocaleString("en"), flaps = $("flaps");
  flaps.setAttribute("aria-label", text);
  flaps.innerHTML = [...text].map((c) => c === "," ? "<u>,</u>" : `<span class="flap" data-digit="${c}">${halves(still.matches ? c : 0)}</span>`).join("");
  if (still.matches) return;
  new IntersectionObserver(([entry], watch) => {
    if (!entry.isIntersecting) return;
    watch.disconnect();
    flaps.querySelectorAll(".flap").forEach((tile, i) => roll(tile, 350 + i * 70));
  }, { threshold: .9 }).observe(flaps);
}

// A visit that could not be counted, as in a browser that does not say where a request comes from, is no reason to leave out the total.
visit.catch(() => {})
  .then((counted) => counted?.ok ? counted : fetch("/api/visits"))
  .then((answer) => answer.json())
  .then(({ total }) => show(total))
  .catch(() => {
    // The sign stays, blank, and never has a made up number.
    $("flaps").setAttribute("aria-label", "Not known");
    $("visits").textContent = "The number of visits could not be loaded. Reload the page to try again.";
  });
