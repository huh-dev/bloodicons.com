<div align="center">

<img src=".github/banner.png" alt="bloodicons: solid icons that bleed, for Blood, JavaScript and anything that shows an SVG." width="100%">

[Website](https://bloodicons.com) · [Docs](https://bloodicons.com/docs/) · [About](https://bloodicons.com/about/) · [Request an icon](https://github.com/huh-dev/bloodicons.com/issues/new)

[![License: MIT](https://img.shields.io/badge/license-MIT-DC1F3A)](LICENSE)
![Icons: 500+](https://img.shields.io/badge/icons-500+-DC1F3A)
![Dependencies: none](https://img.shields.io/badge/dependencies-none-DC1F3A)

</div>

Over 500 solid icons, and all of them bleed. They were made for projects written in [Blood](https://blood-lang.org), and work anywhere that can show an SVG. An icon takes the colour of your text, and its blood can have [a colour of its own](#colour-and-size).

> [!NOTE]
> The packages are not released yet. Until they are, take the icons from [`dist`](dist).

## Quick start

This is for Blood. For anything else, see [other formats](#other-formats).

**1. Add the package.**

```sh
blood pkg add github:huh-dev/bloodicons.com@v0.1.0 --name bloodicons --path lib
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

## Other formats

| | | Blood in its own colour |
| --- | --- | --- |
| **[Blood](#quick-start)** | A package with every icon as a value | Yes |
| **[JavaScript](#javascript)** | A package with every icon as a string, for any framework | Yes |
| **[Sprite](#sprite)** | One file with every icon in it | Yes |
| **[SVG files](#svg-files)** | One file for each icon | No |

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
| **JavaScript** | `color` and `--drop` around the icon | `width` and `height` on the `svg`, in CSS |
| **Sprite** | `color` and `--drop` on the `svg` or around it | `width` and `height` on the `svg` |
| **SVG files** | Black | `width` and `height` on the `img` |

Without `--drop` the blood has the colour of the icon. Without a size an icon is 24 by 24.

On [the site](https://bloodicons.com) you can give every icon another kind of blood, such as drips or a puddle, and copy them that way as SVG. The packages and files have them as they were drawn.

## Names

An icon has one name, spelled the way each format needs it:

| | |
| --- | --- |
| **Gallery** | `drop-off` |
| **Blood** | `Icon.DropOff` |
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

Hide an icon that stands beside a word. When a button has only an icon, name the button.

```html
<span class="icon" aria-hidden="true">…</span> Search

<button aria-label="Search"><span class="icon" aria-hidden="true">…</span></button>
```

## Run it locally

You need [Blood](https://blood-lang.org) 0.0.26.

```sh
git clone https://github.com/huh-dev/bloodicons.com.git
cd bloodicons.com
blood run serve.main
```

The site is now at [localhost:4321](http://localhost:4321). After a change, build and check it:

```sh
blood run build.main             # write dist/, lib/bloodicons.blood and the pages in site/
blood run build.main -- --check  # fail if any of them is out of date
blood check && blood test && blood lint
```

| | |
| --- | --- |
| [`icons`](icons) | The drawings, and `icons.json` with their names, groups and search words |
| [`build`](build) | What makes the rest from them, and the text of the pages: `page.html` is the front page with the header and footer of all three, `docs.html` and `about.html` the other two |
| [`site`](site) | The styles and scripts of the site, and its built pages |
| [`serve`](serve) | Shows the site and counts its visits |
| [`lib`](lib), [`dist`](dist) | The Blood package, and what goes to npm |

Do not edit `dist`, `lib/bloodicons.blood` or an `index.html` in `site`. They are built, and committed so that using the icons does not need Blood.

### Hosting

`site` is plain files, so any static host will do. Only the sign with the visits on the about page needs more, and without it the sign stays hidden. To have it, run `serve.main` behind a server that has the certificate, sends on all requests and sets `X-Real-IP`. It keeps only a total, in `visits.txt` or in the file that `VISITS` names. Keep that file when you deploy.

## Contributing

**Is an icon missing?** [Request it](https://github.com/huh-dev/bloodicons.com/issues/new), or add it yourself.

**Found a bug?** [Open an issue](https://github.com/huh-dev/bloodicons.com/issues) with the icon, the format you use and what it looks like.

### Add an icon

1. **Draw it.** Copy a file in `icons`, rename it and draw between the first and last line. An icon is a solid shape on a 24 by 24 grid, with the details cut out and nothing in the outer unit.
2. **Let it bleed.** The blood is one path with `class="drop" fill="currentColor"`, on a line of its own and before the rest.
3. **List it.** Add its name, group and search words to `icons/icons.json`. The gallery follows that order. `hang` is where the site hangs other blood: `[left, right, top, edge]`, where `top` is hidden behind the icon and `edge` is where the blood leaves it.
4. **Build it** with `blood run build.main`, and run the checks above.

The build shortens the paths, so draw them as you like. It refuses an icon that is empty, uses its own colours or reaches into the outer unit of the grid.

## License

[MIT](LICENSE). The logos in the group Brands are not covered by it: they belong to their owners, who have their own rules for using them. The fonts of the site, Anton and OpenMono, have [their licences](site/fonts) beside them.

bloodicons is from the maker of [bloodtrail](https://github.com/huh-dev/bloodtrail.dev), session replay for your own app.
