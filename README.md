# Abraham Shiferaw — Portfolio

Personal portfolio website for **Abraham Shiferaw**, a software engineer based in Ethiopia, focused on scalable backend services, REST APIs, full-stack applications, and AI/LLM systems.

Built with **Next.js (App Router) + TypeScript + Tailwind CSS v4**, styled as a black-and-gold "engineering spec sheet": graph-paper grid background, white display typography with bold gold accents, a custom square cursor, a gold scroll-progress bar, ghost numerals on cards, and motion-driven reveals.

---

## ✨ Features

- **Seven pages** — Home, About, Projects, Skills, Experience, Education, Contact — sharing one responsive shell with a fixed sidebar (desktop), mobile dock, and a ⌘K command palette.
- **Black + gold design system** — deep-black canvas with a faint gold graph-paper grid, drifting gold nebula/star backdrop, gold scroll progress bar, and gold accents on white text.
- **Custom square cursor** — a gold ring that trails the pointer with eased catch-up plus a dot that sits exactly on it; grows over interactive elements and shrinks on click. Active only on fine-pointer devices.
- **Résumé preview modal** — the sidebar chip and Experience-page button open a near-fullscreen PDF preview with **Download** and **Close** actions (Escape / backdrop click also close it).
- **Education showcase** — degree card with a Bahir Dar crest badge, animated gold GPA meter (3.84 / 4.00), floating program seals, ghost institution crests, and coursework chips.
- **Rich project previews** — each project renders a bespoke preview (dashboard, pipeline flow, AI chat, data list) built from pure JSX/CSS.
- **Working contact form** — validated client-side and delivered via Web3Forms.
- **SEO-ready** — per-page metadata, canonical URLs, sitemap, robots, Open Graph/Twitter cards, and schema.org structured data.
- **Theming** — a light/dark toggle that shifts between two intensities of the same black-and-gold palette.

## 🧱 Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript |
| UI | React 19, Tailwind CSS v4, shadcn base, `class-variance-authority` |
| Motion | Motion (framer-motion successor) + CSS keyframes |
| Icons | lucide-react |
| Package manager | pnpm (pinned via `packageManager` in `package.json`) |
| Analytics | @vercel/analytics (production only) |

## 📁 Project structure

```
app/                 # App Router pages + layout, metadata, manifest, sitemap, robots
  about/ projects/ skills/ experience/ education/ contact/ page.tsx
components/
  portfolio.tsx       # All sections, shell, navigation, cursor, résumé modal
  ui/button.tsx
data/
  portfolio.ts        # ← single source of truth for ALL site content
lib/
  seo.ts              # Titles, descriptions, keywords, schema.org graph
  utils.ts
public/               # Static assets: CV PDF, logos, icons, OG image
```

### Where to edit content

Almost everything lives in **`data/portfolio.ts`**:

- `profile` — name, email, phone, LinkedIn, GitHub (optional), résumé path.
- `projects` — cards with description, tags, metrics, case-study detail, and a `visual` preview payload (`dashboard | flow | chat | list | map` layouts).
- `skills`, `learning`, `stackMarquee`, `practiceMarquee` — toolkit sections and marquees.
- `experience` — roles with dates, locations, bullets, and tag pills.
- `education` — degree entry plus program entries (each with `highlights` chips).
- `interests`, `languages` — About page extras.

Styling is centralized in **`app/globals.css`** (theme variables at the top: `--bg`, `--text`, `--accent`, grid opacities, and so on).

To update the résumé: drop a PDF into `public/` (e.g. `public/abraham-shiferaw-cv.pdf`) and keep `profile.resume` pointing at `/abraham-shiferaw-cv.pdf`.

## 🚀 Getting started

```bash
# requires Node.js 20+ and pnpm
npm install -g pnpm      # if you don't have pnpm yet

pnpm install             # install dependencies
pnpm dev                 # start the dev server at http://localhost:3000
pnpm build               # production build (also runs as a sanity check)
pnpm start               # serve the production build
```

## 🔐 Environment variables

Create `.env.local` (git-ignored) in the project root:

```bash
# Site URL used for canonical/sitemap/OG/schema (must match the deployed URL)
NEXT_PUBLIC_SITE_URL=https://abraham-shiferaw.vercel.app

# Web3Forms access key (https://web3forms.com) so contact messages reach your inbox
NEXT_PUBLIC_WEB3FORMS_KEY=your-access-key

# Optional search-engine verification tokens
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=
NEXT_PUBLIC_YANDEX_VERIFICATION=
NEXT_PUBLIC_BING_VERIFICATION=
```

`NEXT_PUBLIC_*` variables are inlined at build time — after changing them, redeploy.

## ☁️ Deploying to Vercel

1. Push this repository to GitHub.
2. On [vercel.com](https://vercel.com) → **Add New… → Project** → import the repo.
3. Vercel auto-detects Next.js and installs the pinned pnpm — keep the defaults.
4. Add the environment variables above (Production — and Preview if desired).
5. Deploy. Rename the Vercel project so the URL matches `NEXT_PUBLIC_SITE_URL`.
6. Optional custom domain: Settings → Domains, then point DNS (`A 76.76.21.21` or `CNAME cname.vercel-dns.com`), update `NEXT_PUBLIC_SITE_URL`, and redeploy.

## 📄 License

Personal portfolio. All content belongs to Abraham Shiferaw. Fork the structure freely; replace the content and assets with your own before publishing.
