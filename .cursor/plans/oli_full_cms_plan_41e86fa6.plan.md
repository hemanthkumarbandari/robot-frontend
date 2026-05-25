---
name: OLI Full CMS Plan
overview: End-to-end plan to connect onlinelegal-nextjs (97 pages) with roboonline-admin (Vite + Express + MongoDB Atlas) so all page sections are editable in the admin panel without converting JSON to JSX.
todos:
  - id: phase0-mongodb
    content: "Phase 0: MongoDB Atlas — create cluster, backend/.env, npm run seed, verify connection + admin login"
    status: completed
  - id: phase1-models
    content: "Phase 1: Add Page + PageSection Mongoose models in roboonline-admin/backend"
    status: completed
  - id: phase2-migrate
    content: "Phase 2: Create migrate-oli-pages.mjs — import 97 JSON pages + category hubs into MongoDB"
    status: completed
  - id: phase3-api
    content: "Phase 3: Add /cms/public/pages/* and /cms/admin/pages/* routes + fix JWT on admin axios"
    status: completed
  - id: phase4-nextjs
    content: "Phase 4: Update getPageContent.js + add /api/revalidate endpoint in onlinelegal-nextjs"
    status: completed
  - id: phase5-admin-ui
    content: "Phase 5: Build PagesCms.jsx (page list + section HTML editor + publish) at /pages route"
    status: completed
  - id: phase6-cleanup
    content: "Phase 6: Hide church routes in admin nav; add Pages link"
    status: completed
  - id: phase7-test
    content: "Phase 7: End-to-end test — edit section, publish, verify public site updates"
    status: completed
  - id: phase8-structured
    content: "Phase 8 (optional later): StructuredView editors for banner, FAQ, process sections"
    status: completed
isProject: false
---

# Robo Online — Total Implementation Plan

## Goal

Enable **roboonline-admin** to edit **every section on all 97+ pages**, stored in **MongoDB Atlas**, while **onlinelegal-nextjs** keeps rendering via existing [`ServicePage`](d:/Shashi/ngs website/onlinelegal-nextjs/components/pages/ServicePage.jsx) + [`PageSections`](d:/Shashi/ngs website/onlinelegal-nextjs/components/pages/PageSections.jsx).

**No JSON-to-JSX conversion. No 97 JSX page files.**

---

## System overview

```mermaid
flowchart TB
  subgraph adminApp [roboonline-admin/admin Vite SPA :5173]
    HomeCms[OnlineLegalCms homepage]
    PagesCms[PagesCms NEW]
  end

  subgraph backend [roboonline-admin/backend Express :4000]
    CmsHome["/cms/admin/:key"]
    CmsPages["/cms/pages/* NEW"]
    Auth["/auth/login"]
  end

  subgraph nextSite [onlinelegal-nextjs Next.js :3000]
    PublicRoutes["app/[...slug]/page.js"]
    FetchHome["fetchSiteContent"]
    GetPage["getPageContent.js"]
    Render["PageSections"]
  end

  subgraph db [MongoDB Atlas ngs_cms]
    SiteContent[(sitecontents)]
    Pages[(pages NEW)]
    PageSections[(pagesections NEW)]
  end

  HomeCms -->|"JWT"| CmsHome
  PagesCms -->|"JWT"| CmsPages
  CmsHome --> SiteContent
  CmsPages --> Pages
  CmsPages --> PageSections
  FetchHome --> CmsHome
  PublicRoutes --> GetPage
  GetPage -->|"GET /cms/public/pages/:slug"| CmsPages
  GetPage -->|"fallback"| JSON["content/pages/*.json"]
  GetPage --> Render
```

### Three repos / apps

| App | Path | Stack | Port | Role |
|-----|------|-------|------|------|
| Public site | [`onlinelegal-nextjs`](d:/Shashi/ngs website/onlinelegal-nextjs) | Next.js App Router | 3000 | SSR pages for visitors |
| Admin UI | [`roboonline-admin/admin`](d:/Shashi/ngs website/roboonline-admin/admin) | Vite + React 19 SPA | 5173 | Edit homepage + pages |
| Backend API | [`roboonline-admin/backend`](d:/Shashi/ngs website/roboonline-admin/backend) | Express 5 + Mongoose | 4000 | CMS API + auth |

**Not used for OLI:** `roboonline-admin/frontend/` (legacy church Next.js site)

### Already working today

- Homepage CMS: [`OnlineLegalCms.jsx`](d:/Shashi/ngs website/roboonline-admin/admin/src/features/onlinelegal/OnlineLegalCms.jsx) → `GET/PUT /cms/admin/:key` → MongoDB `SiteContent`
- Public homepage: [`fetchSiteContent.js`](d:/Shashi/ngs website/onlinelegal-nextjs/lib/cms/fetchSiteContent.js) → `GET /cms/public`
- Auth: JWT via `POST /auth/login`, seeded user `ngsadmin` / `ngs@123`
- 97 pages: static JSON in [`content/pages/`](d:/Shashi/ngs website/onlinelegal-nextjs/content/pages/), rendered via [`getPageContent.js`](d:/Shashi/ngs website/onlinelegal-nextjs/lib/pages/getPageContent.js) + section extractors

### Not built yet

- MongoDB Atlas connection verified by you
- Page + PageSection models and APIs
- Migration of 97 JSON pages into MongoDB
- Admin UI for page/section editing
- Public site reading pages from backend (with JSON fallback)

---

## Phase 0 — MongoDB Atlas setup (you do this first)

Your choice: **MongoDB Atlas** (cloud).

### Steps

1. **Create cluster** at [mongodb.com/atlas](https://www.mongodb.com/atlas) — free M0 tier
2. **Database Access** — create user with password
3. **Network Access** — allow your IP (or `0.0.0.0/0` for dev)
4. **Connection string** — copy URI, replace password, add database name `ngs_cms`:
   ```env
   MONGODB_URI=mongodb+srv://USER:PASS@cluster0.xxxxx.mongodb.net/ngs_cms?retryWrites=true&w=majority
   ```
5. **Create** [`backend/.env`](d:/Shashi/ngs website/roboonline-admin/backend/.env) from [`.env.example`](d:/Shashi/ngs website/roboonline-admin/backend/.env.example):
   ```env
   PORT=4000
   MONGODB_URI=<your-atlas-uri>
   JWT_TOKEN_SECRET=<long-random-string>
   CORS_ORIGIN=http://localhost:3000,http://localhost:5173
   ```
6. **Seed and start:**
   ```powershell
   cd "d:\Shashi\ngs website\roboonline-admin\backend"
   npm install
   npm run seed
   npm run dev
   ```
7. **Verify:**
   - Console: `✅ MongoDB connected: ngs_cms`
   - Browser: `http://localhost:4000/cms/public` returns JSON
   - Admin: `admin/.env` → `VITE_API_BASE_URL=http://localhost:4000`, login at `:5173/login`

### Collections after seed

| Collection | Purpose |
|------------|---------|
| `users` | Admin login |
| `sitecontents` | Homepage sections (hero, nav, footer, etc.) |

---

## Phase 1 — Database models (backend)

Add two Mongoose models in [`roboonline-admin/backend/modals/`](d:/Shashi/ngs website/roboonline-admin/backend/modals/) and export from [`models.js`](d:/Shashi/ngs website/roboonline-admin/backend/models.js):

### `Page` collection

| Field | Type | Notes |
|-------|------|-------|
| `slug` | string, unique | e.g. `services__trademark-registration` |
| `path` | string | e.g. `/services/trademark-registration/` |
| `title` | string | SEO title |
| `description` | string | meta description |
| `pageType` | string | `service`, `inner`, `category` |
| `bodyPreamble` | string | styles/scripts before first `<section>` |
| `status` | enum | `draft` / `published` |
| `updatedAt`, `updatedBy` | | audit |

### `PageSection` collection

| Field | Type | Notes |
|-------|------|-------|
| `pageSlug` | string | links to Page |
| `sectionId` | string | e.g. `banner`, `ques_ans` |
| `type` | string | v1: `html`; later: `banner`, `faq`, etc. |
| `order` | number | display order |
| `enabled` | boolean | show/hide section |
| `data` | Mixed | v1: `{ html: "..." }`; later structured fields |

**v1 strategy:** migrate all sections as `type: "html"` with `data.html` — fastest path, matches current rendering.

---

## Phase 2 — One-time migration (JSON → MongoDB)

Create: `roboonline-admin/backend/scripts/migrate-oli-pages.mjs`

**Source:** [`onlinelegal-nextjs/content/pages/*.json`](d:/Shashi/ngs website/onlinelegal-nextjs/content/pages/)

For each JSON file (skip `_manifest.json`):

1. Read `slug`, `path`, `title`, `description`, `bodyHtml`
2. Split into preamble + sections using same logic as [`extractSections.js`](d:/Shashi/ngs website/onlinelegal-nextjs/lib/pages/extractSections.js)
3. Insert `Page` document with `status: published`
4. Insert `PageSection` rows with `data: { html: sectionHtml }`

Also seed 3 category hub pages from [`categoryPages.js`](d:/Shashi/ngs website/onlinelegal-nextjs/lib/pages/categoryPages.js).

**Result:** ~97+ pages in MongoDB. JSON files remain as backup until cutover verified.

---

## Phase 3 — Backend API (extend Express)

Extend [`CmsRoute.js`](d:/Shashi/ngs website/roboonline-admin/backend/routes/CmsRoute.js) or add `PagesRoute.js` + controller.

### Public read (no auth — for Next.js)

| Method | Route | Purpose |
|--------|-------|---------|
| GET | `/cms/public/pages` | List published pages (slug, title, path) |
| GET | `/cms/public/pages/:slug` | Full published page + ordered sections |

### Admin write (JWT — existing `authenticateToken`)

| Method | Route | Purpose |
|--------|-------|---------|
| GET | `/cms/admin/pages` | List all pages incl. draft |
| GET | `/cms/admin/pages/:slug` | Page + sections for editing |
| PUT | `/cms/admin/pages/:slug` | Update title, description |
| PUT | `/cms/admin/pages/:slug/sections` | Replace/reorder all sections |
| PATCH | `/cms/admin/pages/:slug/sections/:sectionId` | Update one section |
| POST | `/cms/admin/pages/:slug/publish` | Set `published` + trigger revalidate |

### Env vars to add

**Backend:**
```env
REVALIDATE_URL=http://localhost:3000/api/revalidate
REVALIDATE_SECRET=<shared-secret>
```

**onlinelegal-nextjs:**
```env
CMS_PAGES_URL=http://localhost:4000/cms/public/pages
```

### Fix first (blocks admin API)

Wire JWT into [`admin/src/Core/url.js`](d:/Shashi/ngs website/roboonline-admin/admin/src/Core/url.js) — attach `Authorization: Bearer <token>` from localStorage on all `/cms/admin/*` requests.

---

## Phase 4 — Wire public site to backend

Update [`getPageContent.js`](d:/Shashi/ngs website/onlinelegal-nextjs/lib/pages/getPageContent.js):

```
getPageContent(slug):
  1. fetch GET /cms/public/pages/{slug} (revalidate ~30s)
  2. if not found → fallback to content/pages/{slug}.json
  3. enrichPageContent() → attach sections[], bodyPreamble
```

Add revalidate endpoint: `onlinelegal-nextjs/app/api/revalidate/route.js`
- Validates `REVALIDATE_SECRET`
- Calls `revalidatePath` for updated page path

**No routing changes** to [`app/[...slug]/page.js`](d:/Shashi/ngs website/onlinelegal-nextjs/app/[...slug]/page.js) — already passes `content` to renderers.

---

## Phase 5 — Admin UI for pages

### Reuse as-is

- [`AuthContext.jsx`](d:/Shashi/ngs website/roboonline-admin/admin/src/contexts/AuthContext.jsx) — login/session
- [`OnlineLegalCms.jsx`](d:/Shashi/ngs website/roboonline-admin/admin/src/features/onlinelegal/OnlineLegalCms.jsx) — homepage CMS at `/onlinelegal`
- Layout, UI components, `ApiCalls.js`

### Add new: `PagesCms.jsx` at route `/pages`

Pattern copied from `OnlineLegalCms.jsx`:

1. **Left sidebar** — list 97 pages from `GET /cms/admin/pages` (search by title/slug)
2. **Top** — edit `title`, `description`
3. **Middle** — section list (sectionId, type, enabled toggle, drag reorder)
4. **Editor** — v1: HTML textarea for `data.html`
5. **Footer** — Save draft + Publish → `POST /cms/admin/pages/:slug/publish`

### Modify

| File | Change |
|------|--------|
| [`admin/src/Core/url.js`](d:/Shashi/ngs website/roboonline-admin/admin/src/Core/url.js) | JWT on all requests |
| [`admin/src/App.jsx`](d:/Shashi/ngs website/roboonline-admin/admin/src/App.jsx) | Add `/pages` route |
| Header/nav | Add "Pages" link; hide church-only routes |

---

## Phase 6 — Section types (incremental, optional)

Current renderers in [`PageSections.jsx`](d:/Shashi/ngs website/onlinelegal-nextjs/components/pages/PageSections.jsx):

| Phase | Section types | Admin editor |
|-------|---------------|--------------|
| v1 (MVP) | `html` only | HTML textarea per section |
| v2 | `banner`, `process`, `faq`, `whyUs` | Form fields |
| v3 | `associated`, `founder`, forms | Custom editors |

Structured types get dedicated React components in `PageSections.jsx` — still no per-page JSX files.

---

## Phase 7 — Security

- Admin routes require JWT
- Rate-limit login
- Validate payloads (reuse [`sectionSchemas.js`](d:/Shashi/ngs website/onlinelegal-nextjs/lib/cms/sectionSchemas.js) if applicable)
- Sanitize HTML on save (strip `<script>`)
- CORS restricted to admin + public site origins
- Public API returns **published** content only

---

## Phase 8 — Testing and cutover

1. Run migration → verify 97 pages in Atlas
2. Pick 3 test pages (service, inner, category) → edit in admin → publish → confirm public site updates
3. Compare DB render vs JSON fallback (should match initially)
4. Full cutover: env flag `USE_DB_PAGES=true` → all pages from DB
5. Keep JSON in git as backup/export

---

## Build order (execution sequence)

| Step | Task | Repo |
|------|------|------|
| 0 | MongoDB Atlas setup, seed, verify connection | backend |
| 1 | Fix JWT on admin axios | admin |
| 2 | Add `Page` + `PageSection` models | backend |
| 3 | Run migration script (97 JSON → MongoDB) | backend |
| 4 | Add public + admin pages API routes | backend |
| 5 | Update `getPageContent.js` + revalidate endpoint | onlinelegal-nextjs |
| 6 | Add `PagesCms.jsx` admin screen | admin |
| 7 | Hide church routes, add Pages nav | admin |
| 8 | End-to-end test: edit → publish → public update | all 3 |
| 9 | Optional: structured section editors | later |

---

## Local dev (3 terminals)

```powershell
# Terminal 1 — backend
cd "d:\Shashi\ngs website\roboonline-admin\backend"
npm run dev    # :4000

# Terminal 2 — admin
cd "d:\Shashi\ngs website\roboonline-admin\admin"
npm run dev    # :5173

# Terminal 3 — public site
cd "d:\Shashi\ngs website\onlinelegal-nextjs"
npm run dev    # :3000
```

Login: `ngsadmin` / `ngs@123`

---

## What you do NOT need

- 97 JSX page files
- Converting JSON to React components per page
- Changing App Router structure
- Replacing `ServicePage` — it already supports `sections[]`

---

## Estimated effort

| Phase | Effort |
|-------|--------|
| Phase 0 — MongoDB Atlas | ~1 hour (manual setup) |
| Phases 1–2 — Models + migration | 1–2 days |
| Phase 3–4 — API + public site wiring | 1–2 days |
| Phase 5 — Admin UI (HTML editor) | 3–5 days |
| Phase 6 — Structured editors | Ongoing |

**MVP (Phases 0–5 + basic test): ~1–2 weeks**
