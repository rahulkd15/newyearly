# NEWYEARLY

**Create Something Special. Share Something Beautiful.**

NEWYEARLY is a no-code builder for multi-page New Year 2027 greeting websites. Sign in with Google, pick one of twenty themes, personalise every page in a live visual editor, publish, and share a unique link or QR code. **Recipients never need to log in.**

Stack: React 19 + Vite + TypeScript · Tailwind CSS 4 · React Router · Framer Motion · Lucide · Firebase (Auth, Firestore, Hosting) · ImgBB image hosting via a Vercel serverless function · `qrcode`.

---

## 1. Folder structure

```
src/
├─ App.tsx                     Routes (public + protected)
├─ main.tsx
├─ index.css                   Design tokens + greeting-site (.gs-*) styles
├─ types/                      Project / page / design-settings models
├─ data/
│  ├─ themes.ts                20 themes (best first), font options, theme → CSS variables
│  ├─ defaults.ts              Default pages, relationship-aware copy, {{tokens}}
│  └─ sample.ts                Sample content for template demos (never saved)
├─ lib/
│  ├─ firebase.ts              Firebase init (env-driven), App Check, offline cache
│  ├─ projects.ts              Firestore CRUD, publish / unpublish (transactions)
│  ├─ users.ts                 Profile documents
│  ├─ upload.ts                Image compression + upload through /api/upload-image (ImgBB)
│  ├─ validation.ts            Sanitisers, schema validation, slugs, publish checks
│  └─ share.ts                 Share URL, QR PNG, clipboard, date helpers
├─ context/                    Auth, Toasts, real-time Projects listener
├─ hooks/                      usePageTitle, useEditableProject (debounced autosave)
├─ components/
│  ├─ ui/                      Buttons, inputs, modal, popover, skeletons, phone frame…
│  ├─ layout/AppShell.tsx      Sidebar + header + notifications
│  ├─ routing/Guards.tsx       Protected layout + Firebase setup notice
│  ├─ greeting/                GreetingSite renderer, Effects canvas, thumbs
│  ├─ editor/                  Panels, field editors, editor context types
│  ├─ projects/ share/ templates/
└─ pages/                      Landing, Login, Onboarding, Dashboard, Projects, Create,
                               Templates, Editor, Preview, Share, Published, Settings,
                               Help, Demo, Legal, NotFound
firestore.rules  storage.rules  firebase.json  firestore.indexes.json  .env.example
```

## 2. Routes

| Route | Access | Purpose |
|---|---|---|
| `/` | public | Landing page |
| `/login` | public | Google sign-in |
| `/onboarding` | signed in, no profile | Choose display name |
| `/dashboard`, `/projects`, `/create`, `/templates`, `/settings`, `/help` | signed in | SaaS app |
| `/editor/:id` | owner | Visual editor (autosave) |
| `/preview/:id` | owner | Full preview + Save Draft / Publish |
| `/share/:id` | owner | Link, QR code, unpublish |
| `/w/:slug` | **public - no login** | The published greeting website |
| `/demo/:themeId` | public | Template demo with sample content |
| `/privacy`, `/terms`, `/contact` | public | Legal |

> **Note on the PRD:** it contains two contradictory statements about `/w/:slug` (one says it must enforce Google login, the mandatory "final requirement" says NO LOGIN). This implementation follows the mandatory requirement: published greetings are fully public and login-free, enforced by Firestore rules.

## 3. Data model

```
users/{uid}          { uid, email, displayName, photoURL, createdAt, updatedAt, lastLoginAt }   // owner only

projects/{projectId} { ownerId, projectName, websiteTitle, slug|null, recipientName, senderName,
                       relationship, description, themeId, status: 'draft'|'published',
                       pages: [{ id, title, type, content{}, design{}, order }],
                       designSettings{}, createdAt, updatedAt, publishedAt }                    // owner only

published/{slug}     { slug, projectId, ownerId, websiteTitle, recipientName, senderName,
                       themeId, pages[], designSettings{}, publishedAt, updatedAt }             // public GET by slug
```

**Why a separate `published` collection?** Drafts and private management data live in `projects` and are owner-only. Publishing writes a *snapshot* to `published/{slug}`, which anyone can `get` (but never `list`). Because the slug is the document ID it is unique by construction (checked inside a transaction), and **unpublishing simply deletes that document** - public access stops instantly. No profile data (email, photo) is ever copied into it.

Page `content` is plain text + validated image URLs. No HTML/JS is stored or rendered; every document is sanitised on write *and* on read (`src/lib/validation.ts`).

Text supports `{{recipient}}`, `{{sender}}` and `{{year}}` placeholders, so renaming the recipient updates every page automatically.

## 4. Firebase setup

1. Create a project at <https://console.firebase.google.com>.
2. **Authentication → Sign-in method →** enable **Google**. Under *Settings → Authorized domains* add your production domain (and `localhost` for dev).
3. **Firestore Database →** create a database (production mode).
4. **Storage →** not needed. Photo uploads go through ImgBB (see *Image uploads* below), so Firebase Storage can stay disabled.
5. **Project settings → General → Your apps →** add a **Web app** and copy the config.
6. *(Optional)* **App Check →** register the web app with reCAPTCHA v3 and put the site key in `VITE_FIREBASE_APPCHECK_SITE_KEY`. Enforce it for Firestore/Storage once verified.

### Environment variables

```bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_APP_ID` | From the Firebase web-app config. These are public identifiers, not secrets - security comes from the rules below. |
| `VITE_FIREBASE_APPCHECK_SITE_KEY` | Optional App Check (reCAPTCHA v3) site key. |
| `VITE_SUPPORT_EMAIL` | Optional contact address shown on Help/Contact. |
| `VITE_ROUTER_MODE` | `browser` (default) or `hash` for hosts without SPA rewrites. |

Without these values the app shows a clear "Connect Firebase" screen; nothing is mocked.

### Image uploads (ImgBB + Vercel function)

Photos are sent from the editor to `api/upload-image.ts` (a Vercel serverless function), which checks the user is signed in, validates the image and uploads it to ImgBB. Only the returned direct image URL is saved in Firestore.

| Variable (set in **Vercel → Project → Settings → Environment Variables**) | Description |
|---|---|
| `IMGBB_API_KEY` | **Secret.** Your ImgBB API key. Server-side only: never put it in `.env`, the source code or GitHub. Redeploy after adding it. |
| `FIREBASE_PROJECT_ID` | Optional. Only needed if your Firebase project id is not `new-yearly`. |

ImgBB-hosted images are reachable by anyone who has the link; they are not private. The function needs Vercel (or `vercel dev` locally); plain `vite dev` has no `/api` route, so uploads only work on a Vercel deployment.

### Security rules

`firestore.rules` and `storage.rules` are in the repo root. Summary:

* **users** - only the signed-in owner can read/write their document.
* **projects** - only the owner can read, create (with their own `ownerId`), update (cannot change `ownerId`) or delete. Drafts are never public.
* **published** - anyone can `get` by exact slug; `list` is denied; only the owner can create/update/delete. Creation also verifies the referenced project belongs to the caller.
* **Storage** - owners write images (< 3 MB, `image/*`) under `users/{uid}/projects/…`; reads are public so published pages can show them.

Deploy them with:

```bash
npm i -g firebase-tools
firebase login
firebase use --add            # pick your project
firebase deploy --only firestore:rules,firestore:indexes,storage
```

## 5. Local development

```bash
npm install
cp .env.example .env          # fill in Firebase values
npm run dev                   # http://localhost:5173
npm run build                 # production build → dist/
```

## 6. Deploy to Firebase Hosting

```bash
npm run build
firebase deploy --only hosting      # serves dist/ with SPA rewrites (see firebase.json)
# or everything at once:
firebase deploy
```

`firebase.json` rewrites every path to `/index.html`, so refreshing `/w/some-slug` or `/editor/…` works.

## 7. Feature notes

* **Wizard**: Step 1 info (incl. page count) → Step 2 theme (preview with real names) → editor (content, pages, design, theme, animation settings) → Preview & Publish.
* **Editor**: left rail (Pages · Content · Design · Theme · Settings), live preview in the centre, "selected element" panel on the right (click any text/button/photo in the preview). On phones the editor switches to an Edit / Live preview layout with a bottom sheet for element settings.
* **Autosave**: 1.2 s debounce, status indicator, flush on leave, `beforeunload` warning, Firestore offline cache.
* **Publishing**: validates required content → transaction writes `published/{slug}` + marks the project published → QR + share page. Re-publishing keeps the same link. Unpublishing deletes the public snapshot.
* **Animations**: fireworks, falling theme glyphs, floating stars, confetti, typing headline; a master switch disables all of them, and `prefers-reduced-motion` is respected on published sites.
* **Analytics**: not implemented, so *Total Website Views* is intentionally not shown (no fake numbers).
* **Account deletion**: Google re-authentication → deletes all projects + public snapshots + uploaded images + profile → deletes the Auth user.

## 8. SEO

* Titles and descriptions live in `src/seo/meta.ts`.
* `npm run build` runs `seo-prerender.ts`, which writes one HTML file per public page, `app.html` (all other routes, noindex), `w.html` (greetings, noindex) and `sitemap.xml`. Do not add a `public/sitemap.xml`; it would be overwritten.
* A new public page needs a route, an entry in `meta.ts`, a line in the `pages` list of `seo-prerender.ts`, and `usePageTitle(..., { path })`.
* `api/link-preview.ts` serves chat-app previews for `/w/:slug` (website title only).
* The build is no longer a single HTML file, so `dist/index.html` cannot be opened directly from disk; use `npm run preview`.
