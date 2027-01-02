// The search: a dialog over the page, in the manner of the one in the docs of bloodtrail.dev. The icon that is picked
// unfolds and shows what each format gives, and from there its own dialog opens. Uses the helpers of site.js, blood.js and icon.js.
(() => {
  const box = $("search"), input = $("find"), list = $("hits");
  const make = (tag, className, ...inside) => {
    const made = document.createElement(tag);
    made.className = className;
    made.append(...inside);
    return made;
  };
  const button = (className, ...inside) => {
    const made = make("button", className, ...inside);
    made.type = "button";
    return made;
  };

  // One row for each icon, made when the search first opens. What a row says about the search is written in it again for every letter.
  const formats = [...$("formats").children].map((b) => ({ id: b.dataset.format, label: b.textContent, button: b }));
  let icons = [], vocabulary = [];
  const row = (item) => {
    const [name, ...tags] = item.dataset.find.split(" ");
    const icon = { name, tags, group: item.dataset.group.toLowerCase() };
    icon.title = make("b", "");
    icon.words = make("span", "");
    icon.head = button("hit-head", make("svg", ""), make("span", "hit-text", icon.title, icon.words), make("i", "", "customise"));
    // For the pointer only: the head does the same.
    icon.large = button("hit-large");
    icon.large.tabIndex = -1;
    icon.large.setAttribute("aria-hidden", "true");
    icon.ways = formats.map((format) => {
      const way = button("way", make("span", "", format.label), make("code", ""), make("i", ""));
      way.dataset.way = format.id;
      return way;
    });
    icon.row = make("li", "hit", icon.head, make("div", "hit-body", make("div", "", make("div", "hit-inside", icon.large, make("div", "", ...icon.ways)))));
    return icon;
  };
  /** The blood may have changed since the last search. */
  function redraw() {
    if (!icons.length) {
      icons = items.map(row);
      vocabulary = [...new Set(icons.flatMap((icon) => [icon.name, ...icon.tags]))];
    }
    for (const icon of icons) {
      icon.head.querySelector("svg").replaceWith(drawing(icon.name));
      for (const way of icon.ways) way.hidden = reshaped() && way.dataset.way !== "svg";
    }
  }
  const iconOf = (node) => icons.find((icon) => icon.row === node.closest(".hit"));

  const asked = () => input.value.toLowerCase().split(/\s+/).filter(Boolean);
  /** How well a word of an icon fits, from 1. Zero is not at all. */
  function fit(icon, word) {
    if (icon.name === word) return 1;
    if (icon.name.startsWith(word)) return 2;
    if (icon.name.includes(word)) return 3;
    // A whole word before a part of one, and then the first words of an icon, because those say best what it is.
    const fits = icon.tags.map((tag, i) => (tag === word ? 4 : tag.startsWith(word) ? 5 : tag.includes(word) ? 6 : Infinity) + i / 100);
    const best = Math.min(...fits, icon.group.includes(word) ? 7 : Infinity);
    return best < Infinity ? best : 0;
  }
  /** The icons that have every word, names first. Equal ones stay in the order of the gallery. */
  function search(words) {
    return icons
      .map((icon) => ({ icon, fits: words.map((word) => fit(icon, word)) }))
      .filter(({ fits }) => fits.every(Boolean))
      .map(({ icon, fits }) => ({ icon, sum: fits.reduce((a, b) => a + b, 0) }))
      .sort((a, b) => a.sum - b.sum)
      .map(({ icon }) => icon);
  }

  /** How many letters must change to get from one word to the other. */
  function apart(a, b) {
    let row = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) {
      const next = [i];
      for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] !== b[j - 1]));
      row = next;
    }
    return row[b.length];
  }
  /** The search word that was probably meant, or nothing. */
  function meant(word) {
    if (word.length < 4) return "";
    let best = "", least = word.length > 5 ? 3 : 2;
    for (const known of vocabulary) {
      const far = apart(word, known);
      if (far < least) [best, least] = [known, far];
    }
    return best;
  }

  /** The form for a new icon on GitHub, with the word filled in. `word` is a field of `.github/ISSUE_TEMPLATE/icon.yml`. */
  function request(text) {
    // A pasted page would make an address that GitHub refuses. Cut by character, because half an emoji cannot be in an address.
    const word = [...text].slice(0, 80).join("");
    return `https://github.com/huh-dev/bloodicons.com/issues/new?${new URLSearchParams({ template: "icon.yml", title: `Icon: ${word}`, word })}`;
  }

  /** The word, with what was typed marked in it. */
  function marked(word, words) {
    const typed = words.filter((w) => word.includes(w)).sort((a, b) => b.length - a.length)[0];
    if (!typed) return [word];
    const start = word.indexOf(typed), end = start + typed.length;
    return [word.slice(0, start), make("mark", "", typed), word.slice(end)];
  }

  let found = [], at = -1, resting;
  const say = (text) => { $("search-said").textContent = text; };
  /** Every copy button back to what it does. The chosen format is what Enter copies. */
  function rest() {
    clearTimeout(resting);
    $("search-trouble").textContent = "";
    if (!found[at]) return;
    const { format } = chosen("formats").dataset;
    for (const way of found[at].ways) {
      const first = way.dataset.way === format;
      way.classList.toggle("first", first);
      way.lastChild.className = "";
      way.lastChild.textContent = first ? "enter" : "copy";
    }
  }

  // A row grows while it unfolds, so it is kept in view until it is done.
  const grown = new ResizeObserver(([entry]) => entry.target.scrollIntoView({ block: "nearest" }));
  function unfold(to) {
    grown.disconnect();
    at = to;
    for (const icon of icons) {
      const on = icon === found[at];
      icon.row.classList.toggle("unfolded", on);
      icon.head.setAttribute("aria-expanded", on);
      if (on) icon.head.setAttribute("aria-keyshortcuts", "Shift+Enter");
      else icon.head.removeAttribute("aria-keyshortcuts");
    }
    if (!found[at]) return;
    const { name, ways, row, large } = found[at];
    large.replaceChildren(drawing(name));
    for (const way of ways) way.children[1].textContent = code(name, FIRST, false, way.dataset.way);
    rest();
    grown.observe(row);
  }

  function show() {
    const words = asked();
    found = search(words);
    for (const icon of found) {
      icon.title.replaceChildren(...marked(icon.name, words));
      const hit = (tag) => words.some((word) => tag.includes(word));
      const tags = [...icon.tags];
      // The group is only a reason when nothing else is.
      if (words.some((word) => icon.group.includes(word) && !icon.name.includes(word) && !icon.tags.some((tag) => tag.includes(word)))) tags.push(icon.group);
      // What was found comes first, since the end is cut on a narrow screen.
      tags.sort((a, b) => hit(b) - hit(a));
      icon.words.replaceChildren(...tags.flatMap((tag) => [...marked(tag, words), " "]));
    }
    list.replaceChildren(...found.map((icon) => icon.row));
    list.hidden = !found.length;
    list.scrollTop = 0;
    const word = found.length ? "" : meant(words.join(" "));
    $("missed").hidden = found.length > 0;
    $("missed-what").textContent = `no icon matches “${input.value.trim()}”.`;
    $("missed-meant").hidden = !word;
    $("missed-meant").value = word;
    $("missed-meant").textContent = `search ${word}`;
    if (!found.length) $("missed-ask").href = request(input.value.trim());
    unfold(found.length ? 0 : -1);
    say(!words.length ? "" : !found.length ? $("missed-what").textContent : found.length === 1 ? "1 icon" : `${found.length} icons`);
  }

  function open() {
    if (box.open) return;
    redraw();
    show();
    box.showModal();
    input.select();
    list.scrollTop = 0;
  }

  async function take(icon) {
    const { format } = chosen("formats").dataset;
    const done = await copy(code(icon.name, FIRST));
    // Something else may have been picked while the browser asked for permission.
    if (icon !== found[at]) return;
    rest();
    if (!done) {
      $("search-trouble").textContent = BLOCKED;
      return;
    }
    const label = icon.ways.find((way) => way.dataset.way === format).lastChild;
    label.className = "stamped";
    label.textContent = "copied";
    say(`copied ${icon.name} as ${formatName()}`);
    answer(icon.large);
    resting = setTimeout(rest, 1600);
  }

  /** Opens the dialog of the icon over the search, which waits under it. This `open` is the one of icon.js. */
  const customise = (icon) => window.open(icon.name, found.map(({ name }) => name));
  $("icon").addEventListener("close", () => {
    if (!box.open) return;
    redraw();
    // It may have gone on to another icon, or picked another format.
    unfold(found.findIndex(({ name }) => name === now.name));
    if (document.activeElement !== input) found[at].head.focus();
  });

  function type(text) {
    input.value = text;
    show();
    input.focus();
  }

  input.addEventListener("input", show);
  input.addEventListener("keydown", (event) => {
    if (event.isComposing) return;
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step && found.length) {
      event.preventDefault();
      unfold((at + step + found.length) % found.length);
      say(`${found[at].name}, ${at + 1} of ${found.length}`);
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (found[at]) (event.shiftKey ? customise : take)(found[at]);
    }
  });
  list.addEventListener("click", (event) => {
    const pressed = event.target.closest("button");
    if (!pressed) return;
    const icon = iconOf(pressed);
    // With a mouse the arrows and Enter go on from here. A finger would only get the keyboard in its way.
    if (event.detail && matchMedia("(hover: hover)").matches) input.focus({ preventScroll: true });
    if (pressed.dataset.way) {
      formats.find(({ id }) => id === pressed.dataset.way).button.click();
      take(icon);
    } else if (icon === found[at]) customise(icon);
    else unfold(found.indexOf(icon));
  });
  $("missed-meant").addEventListener("click", () => type($("missed-meant").value));
  $("missed-clear").addEventListener("click", () => type(""));
  $("search-open").addEventListener("click", open);
  $("search-shut").addEventListener("click", () => box.close());
  box.addEventListener("pointerdown", (event) => { if (event.target === box) box.close(); });

  addEventListener("keydown", (event) => {
    if (event.defaultPrevented || event.isComposing || event.altKey || $("icon").open) return;
    const command = event.metaKey || event.ctrlKey;
    const k = event.key.toLowerCase() === "k" && command && !event.shiftKey;
    if (!k && (event.key !== "/" || command || event.target === input)) return;
    event.preventDefault();
    if (box.open) input.focus();
    else open();
  });

  // The other pages lead here with their search.
  if (location.hash === "#search") {
    history.replaceState(null, "", location.pathname + location.search);
    open();
  }
})();
