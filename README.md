# Oat & Ember

A small-batch coffee roastery website for the fictional brand **Oat & Ember**.

The site is plain HTML, CSS and JavaScript. There is no build step and no framework.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home: splash, scroll film, 3D tags and the six-bag ring carousel |
| `process.html` | Sourcing, roasting, resting, cupping, packing and roast-day schedule |
| `products.html` | Six single-origin coffees with filters and bag cards |
| `roastery.html` | Tasting bar hours, menu, roast-day visits and directions |
| `about.html` | Story, values, team and key numbers |

## Shared files

- `site.css` — shared styles for subpages, header and footer.
- `site.js` — footer year, signup form, product filters and scroll reveal.
- `fonts.css` — embedded brand fonts (Fraunces, Manrope, Anton).
- `assets/` — local coffee photos in two sizes, used by the subpages.

The home page keeps its own inline styles and module script so the film and 3D carousel stay in one file.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8080
```

Then open <http://localhost:8080>.

## Notes

- The brand, address, prices, hours, team and story are placeholders.
- “Order by email” and “Join” open the visitor's mail app. There is no order or signup backend.
- Photos are stored locally in `assets/`.
- The home page loads Three.js and the GLB models from a CDN only when needed.

## Deploy

The site is deployed on Vercel's free Hobby plan from this repository.
