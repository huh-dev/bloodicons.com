// The blocks of code in the docs and on the page of an icon: their colours, and a button to copy each.
// Strings, keywords and signs. Comments and strings with something picked in them are marked up by hand.
const WORDS = /("[^"\n]*"|#[\da-f]{6}\b)|\b(import|from|let)\b|([^\w\s$@'"`]+)/g;
const COMMANDS = /()^(npm|pnpm|yarn|bun|blood|cp)\b/gm;
function tint(code, words) {
  for (const node of [...code.childNodes]) {
    if (node.nodeType !== Node.TEXT_NODE) continue;
    const parts = [];
    let end = 0;
    for (const found of node.data.matchAll(words)) {
      const span = document.createElement("span");
      span.className = found[1] ? "s" : found[2] ? "k" : "p";
      span.textContent = found[0];
      parts.push(node.data.slice(end, found.index), span);
      end = found.index + found[0].length;
    }
    node.replaceWith(...parts, node.data.slice(end));
  }
}

for (const block of document.querySelectorAll(".block")) {
  const code = block.querySelector("code"), name = block.querySelector("figcaption"), button = document.createElement("button");
  tint(code, block.matches(".shell") ? COMMANDS : WORDS);
  let reset;
  button.type = "button";
  button.textContent = "copy";
  button.setAttribute("aria-label", `Copy the code, ${name.textContent}`);
  button.addEventListener("click", async () => {
    if (!await copy(code.textContent)) return say(BLOCKED);
    button.textContent = "copied";
    button.classList.add("stamped");
    $("said").textContent = "copied";
    clearTimeout(reset);
    reset = setTimeout(() => {
      button.textContent = "copy";
      button.classList.remove("stamped");
      $("said").textContent = "";
    }, 2000);
  });
  block.append(button);
}
