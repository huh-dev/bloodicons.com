<div align="center">

<img src=".github/banner.png" alt="bloodicons: solid icons that bleed, for Blood, JavaScript and anything that shows an SVG." width="100%">

[Website](https://bloodicons.com) · [Docs](https://bloodicons.com/docs/) · [About](https://bloodicons.com/about/) · [Request an icon](https://github.com/huh-dev/bloodicons.com/issues/new)

[![License: MIT](https://img.shields.io/badge/license-MIT-DC1F3A)](LICENSE)
![Icons: 500+](https://img.shields.io/badge/icons-500+-DC1F3A)
![Dependencies: none](https://img.shields.io/badge/dependencies-none-DC1F3A)

</div>

Over 500 solid icons, and all of them bleed. They were made for projects written in [Blood](https://blood-lang.org), and work anywhere that can show an SVG. An icon takes the colour of your text, and its blood can have [a colour of its own](#colour-and-size).

## Quick start

This is for Blood. For anything else, see [other formats](#other-formats).

**1. Add the package.**

```sh
blood pkg add github:huh-dev/bloodicons.com@v0.2.0 --name bloodicons --path lib
```

**2. Use an icon.** Every icon is a value of `Icon`, and `svg()` gives it to you as text.

```blood
let html = bloodicons.Icon.Arena.svg()
```

**3. Colour the blood**, on the element around the icon.

```css
.icon { color: #fff; --drop: #f23652; }
```

Find the icons and their names in [the gallery](https://bloodicons.com).

## AI agents

Point your agent at [bloodicons.com/llms.txt](https://bloodicons.com/llms.txt). It has every icon with its search words, and how to use one. The same list as data is [icons.json](https://bloodicons.com/icons.json), and each drawing is at `https://bloodicons.com/svg/arena.svg`.

## Other formats

| | | Blood in its own colour |
| --- | --- | --- |
| **[Blood](#quick-start)** | A package with every icon as a value | Yes |
| **[React, Vue and Svelte](#react-vue-and-svelte)** | A package with every icon as a component | Yes |
| **[JavaScript](#javascript)** | The same package, with every icon as a string | Yes |
| **[Sprite](#sprite)** | One file with every icon in it | Yes |
| **[SVG files](#svg-files)** | One file for each icon | No |

### React, Vue and Svelte

```sh
npm install bloodicons
```

```jsx
import { Arena } from 'bloodicons/react';

<Arena size={32} drop="#f23652" />
```

For Vue 3 import from `bloodicons/vue`, and for Svelte 5 from `bloodicons/svelte`. In Vue a number is written `:size="32"`.

It is the `<svg>` itself, so it takes everything an `<svg>` takes, such as a class and a click. It works on the server, types are included, and icons you do not import are left out of your bundle.

Some names are also something in JavaScript, such as `Map` and `Error`. Give those another name: `import { Map as MapIcon }`.

### JavaScript

```sh
npm install bloodicons
```

```js
import { iconArena } from 'bloodicons';

element.innerHTML = iconArena;
```

Icons you do not import are left out of your bundle. Types are included.

### Sprite

Copy [`dist/sprite.svg`](dist/sprite.svg) to the folder your site serves files from, and point at an icon by its name:

```html
<svg class="icon" width="24" height="24"><use href="/sprite.svg#arena"/></svg>
```

### SVG files

They are in [`dist/svg`](dist/svg). Use one like any other image:

```html
<img src="/arena.svg" width="24" height="24" alt="">
```

These have one colour, because an image cannot see the CSS of your page.

## Colour and size

| | Colour | Size |
| --- | --- | --- |
| **Blood** | `color` and `--drop` around the icon | `Icon.Arena.sized(48)` |
| **React, Vue, Svelte** | `color` around the icon, and `drop` or `--drop` | `size` |
| **JavaScript** | `color` and `--drop` around the icon | `width` and `height` on the `svg`, in CSS |
| **Sprite** | `color` and `--drop` on the `svg` or around it | `width` and `height` on the `svg` |
| **SVG files** | Black | `width` and `height` on the `img` |

Without `--drop` the blood has the colour of the icon. Without a size an icon is 24 by 24.

On [the site](https://bloodicons.com) you can give every icon another kind of blood, such as drips or a puddle, and copy them that way as SVG. An icon you open there can also move. Each has a signature, a move made for that icon that plays when somebody points at it, and there are seven others, such as dripping, beating or swinging. Paste that SVG into your page, as it has its own CSS. The packages and files have the icons as they were drawn.

## Names

An icon has one name, spelled the way each format needs it:

| | |
| --- | --- |
| **Gallery** | `drop-off` |
| **Blood** | `Icon.DropOff` |
| **React, Vue, Svelte** | `DropOff` |
| **JavaScript** | `iconDropOff` |
| **Sprite** | `sprite.svg#drop-off` |
| **SVG file** | `drop-off.svg` |

## Blood functions

| | |
| --- | --- |
| `icon.svg()` | The whole icon, 24 by 24 |
| `icon.sized(48)` | The whole icon, in the size you give |
| `icon.body()` | Only the shapes, to put in an `<svg>` of your own |
| `icon.name()` | The name used in the gallery |
| `Icon.by_name("arena")` | The icon with that name, if there is one |
| `Icon.names()` | Every name, in the order of the gallery |

## Screen readers

The components are hidden from screen readers, unless you give them an `aria-label`. Hide any other icon that stands beside a word. When a button has only an icon, name the button.

```html
<span class="icon" aria-hidden="true">…</span> Search

<button aria-label="Search"><span class="icon" aria-hidden="true">…</span></button>
```

## License

[MIT](LICENSE). The logos in the group Brands are not covered by it: they belong to their owners, who have their own rules for using them. The fonts of the site, Anton and OpenMono, have [their licences](site/fonts) beside them.

bloodicons is from the maker of [bloodtrail](https://github.com/huh-dev/bloodtrail.dev), session replay for your own app.
