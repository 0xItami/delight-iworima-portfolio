# Delight Iworima, portfolio

The site at [delight-iworima.netlify.app](https://delight-iworima.netlify.app/).

| File | What it is |
| --- | --- |
| `index.html` | Home page: selected work, services, about, experience, contact form |
| `cv.html` | CV, which also prints cleanly on A4 |
| `assets/delight-iworima-cv.pdf` | The same CV as a PDF |
| `thanks.html`, `404.html` | Shown after the form is sent, and for unknown addresses |
| `assets/css/site.css` | All the styles. The colours are `--ink` and `--tint` on `.page` |
| `assets/js/site.js` | The floating nav, the globe lines, and pausing the small movements while they are off screen (home page only) |
| `data/data.json` | Profile facts as data |
| `netlify.toml` | Hosting, security headers, and redirects from the old pages |

It is plain HTML and CSS with one small script, no libraries and no build step. The pages still work with JavaScript turned off.

## Run it

```bash
python -m http.server 4173
```

Then open http://localhost:4173. The contact form and the redirects only work on Netlify.

## When you change something

- Keep `cv.html`, the PDF and `data/data.json` in step.
- To remake the PDF, open `cv.html` in Chrome and print it to PDF on A4 with headers and footers off.
- To remake `assets/images/share.png`, take a 1200x630 picture of the top of the home page.
