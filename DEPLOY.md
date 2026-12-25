# Deploying `saifur.tech` on GitHub Pages (Squarespace Domains)

This project is pre-configured with `CNAME` (`saifur.tech`), `.nojekyll`, `robots.txt`, and `sitemap.xml` so it deploys with zero build step.

> **Private repository note:** Publishing GitHub Pages from a **private** repository requires a paid GitHub plan (**GitHub Pro, Team, or Enterprise**). On **GitHub Free**, the repo must be **public** (or you can push to a private repo and connect it to Cloudflare Pages / Netlify for free custom-domain hosting with HTTPS). Either way, the live site at `https://saifur.tech` is publicly accessible.

---

## Step 1: Add your LinkedIn & GitHub URLs *(optional)*

Open [`site-config.js`](site-config.js) and fill in your URLs:

```js
linkedinUrl: "https://www.linkedin.com/in/your-handle",
githubUrl: "https://github.com/your-username",
```

---

## Step 2: Create a GitHub repository & push

1. Go to https://github.com/new and create a new repository (e.g., `saifurtech-website`).
2. Choose **Private** (on GitHub Pro/Team/Enterprise) or **Public** (on GitHub Free).
3. Leave README, `.gitignore`, and license **unchecked**.
4. Run from this folder (`/Users/safrrhmn/antigravity/saifurtech-website`):

```bash
cd /Users/safrrhmn/antigravity/saifurtech-website
git remote add origin https://github.com/<YOUR-USERNAME>/<YOUR-REPO>.git
git push -u origin main
```

---

## Step 3: Enable GitHub Pages

1. On GitHub, open your repository → **Settings** → **Pages**.
2. Under **Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)`
   - Click **Save**.
3. Under **Custom domain**, confirm `saifur.tech` is populated (read automatically from `CNAME`). If blank, enter `saifur.tech` and click **Save**.

---

## Step 4: Configure DNS in Squarespace Domains

1. Log in to **Squarespace** → go to **Domains** → click **`saifur.tech`**.
2. Open **DNS** → **DNS Settings**.
3. **Remove conflicting default records**:
   - Delete the **Squarespace Defaults** / **Squarespace Parking** preset (click the trash/delete icon next to it) so old `A` records (e.g., `198.185.159.x` / `198.49.23.x`) and any default `www` `CNAME` (`ext-cust.squarespace.com`) don't conflict.
   - *(Keep any email/MX, SPF, or DKIM records you already use.)*
4. Under **Custom Records**, click **Add Record** and add each of the following:

### Apex domain (`saifur.tech`) — IPv4 `A` records *(required)*
| Host | Type | Data |
| --- | --- | --- |
| `@` | `A` | `185.199.108.153` |
| `@` | `A` | `185.199.109.153` |
| `@` | `A` | `185.199.110.153` |
| `@` | `A` | `185.199.111.153` |

### `www` subdomain (`www.saifur.tech`) — `CNAME` record *(recommended)*
| Host | Type | Data |
| --- | --- | --- |
| `www` | `CNAME` | `<YOUR-USERNAME>.github.io` |

### Apex domain IPv6 `AAAA` records *(optional)*
| Host | Type | Data |
| --- | --- | --- |
| `@` | `AAAA` | `2606:50c0:8000::153` |
| `@` | `AAAA` | `2606:50c0:8001::153` |
| `@` | `AAAA` | `2606:50c0:8002::153` |
| `@` | `AAAA` | `2606:50c0:8003::153` |

---

## Step 5: Verify DNS & enforce HTTPS

Check propagation (usually 5–30 minutes in Squarespace, occasionally longer):

```bash
dig saifur.tech +noall +answer -t A
dig www.saifur.tech +noall +answer -t CNAME
```

Then return to GitHub → **Settings → Pages**:
1. Wait for the green checkmark: **"DNS check successful"**.
2. Check **Enforce HTTPS** (TLS certificate issuance can take a few minutes to an hour).
3. Open `https://saifur.tech` and `https://www.saifur.tech` to confirm both work over HTTPS.
