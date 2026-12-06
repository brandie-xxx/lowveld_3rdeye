# Lowveld Events × Third Eye Africa

Static website for **Lowveld Events** (primary brand), in partnership with **Third Eye Africa Consulting Group**.

No build step. Open `index.html`, or deploy the folder as-is (Vercel, Netlify, GitHub Pages).

## Structure

```
index.html            single-page site
css/styles.css        styles + brand colours
js/main.js            mobile nav, contact form
assets/favicon.svg
assets/logos/         vector logos (see below)
assets/logos/source/  original PDFs supplied
```

## Logos (`assets/logos/`)

The supplied PDFs were scans (raster JPEGs). These SVGs were traced from them into true vector paths.

| File | Use |
|---|---|
| `lowveld-events-logo.svg` | Primary stacked logo (icon + wordmark) |
| `lowveld-events-logo-horizontal.svg` | Header / wide spaces |
| `lowveld-events-icon.svg` | Tree icon only (favicon, avatars) |
| `lowveld-events-wordmark.svg` | "Lowveld EVENTS" text only |
| `*-white.svg` | Versions for dark backgrounds |
| `third-eye-africa-logo.svg` | Partner logo (secondary) |
| `third-eye-africa-icon.svg` | Partner mark only |

Brand colours: dark green `#134630`, green `#58A746`, Third Eye orange gradient `#FF8A5B → #FF4A00`.

## TODO

- Replace placeholder events in the "What's on" section of `index.html`.
- Set `CONTACT_EMAIL` in `js/main.js` so the enquiry form works.
