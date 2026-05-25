# Robo Online — Next.js

Local Next.js mirror of [Robo Online](https://www.onlinelegalindia.com/) with full routing for all navigation pages.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Pages & routing

| Route | Example |
|-------|---------|
| Home | `/` |
| Services | `/services/trademark-registration/` |
| Static | `/contact/`, `/about/`, `/blogs/`, `/policy/privacy-policy/` |

**101 routes** total (home + 97 inner pages). Content is stored in `content/pages/*.json`.

## Refresh content from live site

```bash
npm run fetch-pages
```

## Key folders

| Path | Purpose |
|------|---------|
| `app/[...slug]/page.js` | Dynamic routes for all inner pages |
| `content/pages/` | Page HTML content (fetched) |
| `data/sitePaths.json` | List of all paths |
| `components/pages/ServicePage.jsx` | Renders service page sections |
| `public/css/trademark-registration.css` | Service page styles |

Images are shown as placeholder boxes locally. Replace with assets in `public/images/` as needed.
"# robot" 
"# robot-frontend" 
