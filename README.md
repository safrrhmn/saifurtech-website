# saifur.tech — Personal Profile Website

Personal engineering profile and resume site for **Saifur Rahman** (`https://saifur.tech`), built as a fast, zero-build static site ready for **GitHub Pages** with a custom domain.

## Quick Customization

Open [`site-config.js`](site-config.js) to update:
- `linkedinUrl` — your LinkedIn profile URL (hidden automatically while blank)
- `githubUrl` — your GitHub profile URL (hidden automatically while blank)
- `showPhone` / `phone` — fill in both only if you want your number public; this file is readable by anyone, so keep `phone` blank otherwise

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Semantic markup, SEO/Open Graph meta tags, and JSON-LD `Person` schema |
| `styles.css` | Light/dark theme (palette and fonts shared with inferencetech.ai), responsive layout, and print-to-PDF CV styles |
| `script.js` | Theme toggle, role details, copy email, print, links from `site-config.js` |
| `site-config.js` | Single-file config for LinkedIn, GitHub, email, and optional phone |
| `CNAME` | Custom domain declaration (`saifur.tech`) for GitHub Pages |
| `.nojekyll` | Tells GitHub Pages to serve static files verbatim without Jekyll |
| `assets/logo.svg` | `SR` logo with the AI spark; also inlined in the header of `index.html` so it follows the theme |
| `assets/favicon.svg` | Browser tab icon; `favicon-32.png` and `apple-touch-icon.png` (180×180, square corners) are exported from it |
| `assets/og-image.png` | Social preview card image (1200×630), exported from `og-image.svg`; re-export after editing the SVG |
| `robots.txt` / `sitemap.xml` | Search engine indexing metadata for `https://saifur.tech/` |
| `DEPLOY.md` | Step-by-step GitHub Pages + custom domain DNS setup guide |

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.
