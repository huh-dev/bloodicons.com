# bloodicons

Icons for Blood projects, and the site that shows them.

Every icon is a solid shape on a 24 by 24 grid. All of them bleed. The blood takes the text colour unless you set `--drop`.

On the site you can change the blood on all icons at once and copy them that way, as SVG. The packages and files have them as they were drawn.

## Use

**Blood**

```blood
let html = bloodicons.Icon.Arena.svg()
let large = bloodicons.Icon.Arena.sized(48)
```

The package is in `lib/`. Once this repository is pushed and tagged `v0.1.0`:

```sh
blood pkg add github:huh-dev/bloodicons.com@v0.1.0 --name bloodicons --path lib
```

**JavaScript**, once published to npm. Each icon is a string of SVG, so any framework can use it and unused icons are left out of your bundle.

```js
import { iconArena } from "bloodicons";
```

**Plain files**: `dist/svg/`, or all of them in `dist/sprite.svg`:

```html
<svg width="24" height="24" style="--drop: #f23652"><use href="sprite.svg#arena"/></svg>
```

The files in `dist/svg/` use one colour, because an image file cannot see the CSS of the page.

The logos in the group Brands belong to their owners, who have their own rules for using them.

## Add an icon

You need Blood 0.0.26.

1. Copy a file in `icons/`, rename it and draw between the first and last line. The blood is one path with `class="drop" fill="currentColor"`, on a line of its own and before the rest.
2. Add its name, group and search words to `icons/icons.json`. The gallery follows that order. `hang` is where the site hangs other blood: `[left, right, top, edge]`, where `top` is hidden behind the icon and `edge` is where the blood leaves it.
3. Run `blood run build.main`.

The build shortens the paths, so draw them as you like. It refuses an icon that is empty, uses its own colours or reaches into the outer unit of the grid.

## Work on it

```sh
blood run build.main             # write dist/, lib/bloodicons.blood and the pages in site/
blood run build.main -- --check  # fail if any of them is out of date
blood check && blood test && blood lint
blood run serve.main             # show the site on http://localhost:4321
```

The site is plain files in `site/`; put that folder on any static host. Only the sign with the visits on the about page needs more, and it stays away without it: `serve.main` counts them.
To have the sign, run that server behind one with the certificate that sends on all requests and sets `X-Real-IP`. It keeps only a total, in `visits.txt`, or in the file that `VISITS` names. Keep that file when you deploy.

 Edit its pages in `build/`: `page.html` is the front page, with the header and footer of all three, and `docs.html` and `about.html` are the text of the other two.
Generated files are committed, so using or hosting the icons does not need Blood.
