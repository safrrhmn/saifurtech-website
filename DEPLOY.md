# Deploying `saifur.tech` on GitHub Pages

This project is pre-configured with `CNAME` (`saifur.tech`), `.nojekyll`, `robots.txt`, and `sitemap.xml` so it works out of the box with zero build step.

---

## Step 1: Add your LinkedIn & GitHub links (optional, recommended)

Edit [`site-config.js`](site-config.js) and paste your exact URLs:

```js
linkedinUrl: "https://www.linkedin.com/in/your-handle",
githubUrl: "https://github.com/your-username",
```

Commit that change before or after pushing.

---

## Step 2: Create a GitHub repository & push

1. Create a **public** repository on GitHub:
   - Recommended name: `your-username.github.io` (serves at your user root and works seamlessly with `saifur.tech`), **or**
   - Any repo name such as `saifur-tech-site` (works identically once the custom domain is configured).
2. From this folder, push the `main` branch:

```bash
git add .
git commit -m "Initial commit: saifur.tech profile website"
git branch -M main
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
3. Under **Custom domain**, verify `saifur.tech` is populated (loaded automatically from `CNAME`). If blank, enter `saifur.tech` and click **Save**.

---

## Step 4: Configure DNS records at your domain registrar

Add these records for **`saifur.tech`** (remove any conflicting parking `A`, `AAAA`, or `CNAME` records for `@` and `www`):

### Apex domain (`saifur.tech`) — IPv4 `A` records
| Type | Host / Name | Value | TTL |
| --- | --- | --- | --- |
| `A` | `@` | `185.199.108.153` | Auto / 3600 |
| `A` | `@` | `185.199.109.153` | Auto / 3600 |
| `A` | `@` | `185.199.110.153` | Auto / 3600 |
| `A` | `@` | `185.199.111.153` | Auto / 3600 |

### Apex domain (`saifur.tech`) — IPv6 `AAAA` records *(optional, recommended)*
| Type | Host / Name | Value | TTL |
| --- | --- | --- | --- |
| `AAAA` | `@` | `2606:50c0:8000::153` | Auto / 3600 |
| `AAAA` | `@` | `2606:50c0:8001::153` | Auto / 3600 |
| `AAAA` | `@` | `2606:50c0:8002::153` | Auto / 3600 |
| `AAAA` | `@` | `2606:50c0:8003::153` | Auto / 3600 |

### `www` subdomain redirect — `CNAME` record
| Type | Host / Name | Value | TTL |
| --- | --- | --- | --- |
| `CNAME` | `www` | `<YOUR-USERNAME>.github.io.` | Auto / 3600 |

> **Tip:** If your registrar uses Cloudflare DNS, set the proxy status to **DNS only (grey cloud)** while GitHub issues the initial TLS certificate.

---

## Step 5: Verify DNS & enforce HTTPS

Check propagation from your terminal:

```bash
dig saifur.tech +noall +answer -t A
dig www.saifur.tech +noall +answer -t CNAME
```

Once DNS resolves to GitHub's IPs:
1. Return to **Settings → Pages** on GitHub.
2. Confirm the green checkmark says **"DNS check successful"**.
3. Check **Enforce HTTPS** (certificate provisioning can take a few minutes to an hour).
4. Visit `https://saifur.tech` and `https://www.saifur.tech` to verify both serve over HTTPS.
