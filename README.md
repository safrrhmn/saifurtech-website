# saifur.tech — Personal Profile Website

Personal engineering profile and resume site for **Saifur Rahman** (`https://saifur.tech`), built as a fast, zero-build static site ready for **GitHub Pages** with a custom domain.

## Quick Customization

Open [`site-config.js`](site-config.js) to update:
- `linkedinUrl` — your LinkedIn profile URL (hidden automatically while blank)
- `githubUrl` — your GitHub profile URL (hidden automatically while blank)
- `showPhone` — set to `true` only if you want your phone number shown publicly and on the printable CV

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Semantic markup, SEO/Open Graph meta tags, and JSON-LD `Person` schema |
| `styles.css` | Dark/light theme design system, responsive layout, and print-to-PDF CV styles |
| `script.js` | Theme toggle, terminal tabs, interactive architecture explorer, timeline accordion, live skill search/filter, copy-email toast, scroll reveal |
| `site-config.js` | Single-file config for LinkedIn, GitHub, email, and optional phone |
| `CNAME` | Custom domain declaration (`saifur.tech`) for GitHub Pages |
| `.nojekyll` | Tells GitHub Pages to serve static files verbatim without Jekyll |
| `assets/favicon.svg` | Vector monogram favicon (`SR`) |
| `assets/og-image.svg` | Social preview card image |
| `robots.txt` / `sitemap.xml` | Search engine indexing metadata for `https://saifur.tech/` |
| `DEPLOY.md` | Step-by-step GitHub Pages + custom domain DNS setup guide |

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.
