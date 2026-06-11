# Deploying to GitHub Pages

This project is configured to deploy to GitHub Pages as a **project site**, served at:

```
https://<your-github-username>.github.io/2mm-care-website/
```

The following has already been set up in this repo:

- `vite.config.ts` → `base: '/2mm-care-website/'` (so all asset URLs resolve correctly under the subpath)
- `src/main.tsx` → `<BrowserRouter basename={import.meta.env.BASE_URL}>` (so React Router matches routes under `/2mm-care-website/`)
- `public/404.html` + a small script in `index.html` (the [SPA GitHub Pages trick](https://github.com/rafgraph/spa-github-pages)) so refreshing or directly opening a deep link like `/products/chimneys/trie-luxe-3d` works correctly instead of showing GitHub's 404 page
- `gh-pages` dev dependency + `predeploy` / `deploy` npm scripts

> **Important:** If you ever rename the GitHub repository, update the `base` value in `vite.config.ts` to match (e.g. `/new-repo-name/`), then redeploy.

---

## 1. Create the GitHub repository

1. Go to [github.com/new](https://github.com/new).
2. Repository name: **`2mm-care-website`** (must match exactly, since it's baked into `vite.config.ts`).
3. Leave it empty (no README/.gitignore/license — this project already has those).
4. Click **Create repository**.

---

## 2. Push your code

From the project folder (`c:\Users\KARTIK\Desktop\ecomm_web`):

```powershell
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-github-username>/2mm-care-website.git
git push -u origin main
```

---

## 3. Deploy with `gh-pages`

Run:

```powershell
npm run deploy
```

This will:
1. Run `npm run build` (via `predeploy`), producing the `dist/` folder.
2. Push the contents of `dist/` to a `gh-pages` branch on your repo (creating it if it doesn't exist).

---

## 4. Enable GitHub Pages

1. On GitHub, go to your repo → **Settings** → **Pages**.
2. Under **Build and deployment** → **Source**, choose **Deploy from a branch**.
3. Under **Branch**, select `gh-pages` and folder `/ (root)`, then **Save**.
4. Wait ~1 minute, then visit:

   ```
   https://<your-github-username>.github.io/2mm-care-website/
   ```

---

## 5. Updating the live site later

Whenever you make changes:

```powershell
git add .
git commit -m "Update site"
git push
npm run deploy
```

`git push` updates your source code on `main`; `npm run deploy` rebuilds and republishes the live site from `dist/`.

---

## Troubleshooting

- **Blank page / 404s for assets (CSS, JS, images) on the live site**
  Usually means the `base` in `vite.config.ts` doesn't match the repo name in the URL. They must match exactly, including the leading/trailing slashes (`/2mm-care-website/`).

- **Page works at the root but refreshing a product/category page (e.g. `/products/chimneys/...`) shows a 404**
  Make sure `dist/404.html` exists after building (it's copied automatically from `public/404.html`) and that GitHub Pages is serving from the `gh-pages` branch root.

- **Custom domain instead of `username.github.io/2mm-care-website`**
  If you later add a custom domain (via a `CNAME` file / repo Settings → Pages), set `base: '/'` in `vite.config.ts`, change `pathSegmentsToKeep` to `0` in `public/404.html`, and remove/adjust the `basename` in `main.tsx` accordingly, then redeploy.
