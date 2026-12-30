// What stays for the next visit: the package manager, the format and the blood. Only what is picked here is kept, not what a link brings.
// The blood is written the same way in this browser and in the address of an open icon, see icon.js.

/** The blood as it is now, for an address. What is as it was drawn is left out. */
function bloodAsked() {
  const asked = new URLSearchParams();
  if (blood.kind !== AS_DRAWN.kind) asked.set("blood", blood.kind);
  if (blood.amount !== AS_DRAWN.amount) asked.set("much", Math.round(blood.amount * 100));
  if (blood.colour !== AS_DRAWN.colour) asked.set("colour", blood.colour.slice(1));
  if (blood.seed !== AS_DRAWN.seed) asked.set("shuffle", blood.seed);
  return asked;
}

let lent = false;
/** Shows the blood that an address asks for. It goes into what is copied, so whatever is not known is as it was drawn. */
function lend(asked) {
  const kind = asked.get("blood"), much = Number(asked.get("much")), colour = asked.get("colour"), seed = Number(asked.get("shuffle"));
  lent = true;
  setBlood({
    kind: [...document.querySelectorAll("[data-kind]")].some((button) => button.dataset.kind === kind) ? kind : AS_DRAWN.kind,
    amount: Number.isInteger(much) && much > 0 && much <= 100 ? much / 100 : AS_DRAWN.amount,
    colour: /^[\da-f]{6}$/i.test(colour) ? `#${colour.toLowerCase()}` : AS_DRAWN.colour,
    seed: Number.isInteger(seed) && seed > 0 && seed < 10000 ? seed : AS_DRAWN.seed,
  });
  lent = false;
}

(() => {
  const press = (group, key, value) => [...$(group).children].find((button) => button.dataset[key] === value)?.click();
  const FORMAT = "copy-as", BLOOD = "blood";

  // The docs keep what you install with under the same name.
  press("managers", "manager", kept(INSTALL_WITH));
  $("managers").addEventListener("click", ({ target }) => {
    const { manager } = target.closest("button")?.dataset ?? {};
    if (manager) keep(INSTALL_WITH, manager);
  });

  // Before the blood, which may leave only SVG and brings the format back later.
  press("formats", "format", kept(FORMAT));
  $("formats").addEventListener("click", ({ target }) => {
    const { format } = target.closest("button")?.dataset ?? {};
    if (format && !reshaped()) keep(FORMAT, format);
  });

  const last = kept(BLOOD);
  if (last) lend(new URLSearchParams(last));
  document.addEventListener("blood", () => { if (!lent) keep(BLOOD, String(bloodAsked())); });
})();
