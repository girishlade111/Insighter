# Insighter

> A modern Next.js + Tailwind landing site with a complete marketing section set, responsive UI components (shadcn/ui), and a lightweight Prisma (SQLite) data layer.

---

## ✅ Features (What you get)

- **Marketing landing page sections**
  - Sticky **Navbar** with CTA
  - **Hero** (animated tag + highlighted headline + mockup grid)
  - **Built To Deliver** section with card-based value props
  - **PagesGrid** showcasing multiple page themes (Home / Services / Contact / Company / Utility)
  - **Features** grid (icon + short description)
  - **CTA** (dark section with conversion-focused blocks)
  - **Footer** (4-column layout + social links)

- **UI & UX improvements**
  - **Responsive layouts** tuned for mobile/tablet/desktop
  - **Framer Motion** animations (entrance + hover/reveal)
  - **shadcn/ui-style components** used across the UI library

- **Production readiness**
  - Next.js configured for **standalone output**
  - ESLint lint script included
  - Prisma schema provided (SQLite via `DATABASE_URL`)

---

## 🧠 Development Stack (Dev Stack)

- **Framework:** Next.js (React, TypeScript)
- **Styling:** Tailwind CSS (+ Tailwind v4)
- **UI components:** shadcn/ui (component library under `src/components/ui`)
- **Animations:** Framer Motion
- **Icons:** `lucide-react`
- **Database:** Prisma ORM + SQLite (`prisma/schema.prisma`)
- **Reverse proxy / routing:** Caddy (`Caddyfile`)

---

## 📊 Stats (Repository Signals)

- **Sections implemented:** 8 (Navbar, Hero, BuiltToDeliver, PagesGrid, Features, CTA, Footer, plus app routing)
- **Core technologies in use:** Next.js, Tailwind, Prisma, Caddy, Framer Motion
- **Database:** SQLite (local file DB via `DATABASE_URL`)

---

## 🔧 Configuration

### Environment Variables

The app uses Prisma with a SQLite datasource, configured by `DATABASE_URL`.

Create a `.env` file:

```bash
DATABASE_URL="file:./db/custom.db"
```

> The datasource is defined in `prisma/schema.prisma`.

### Next.js Build Output

`next.config.ts` enables standalone output:

- `output: "standalone"`

This helps container/production deployment patterns.

### Caddy Configuration

`Caddyfile` reverse-proxies to the Next.js server:

- Handles transformation query routing
- Proxies:
  - `localhost:{query.XTransformPort}`
  - default `localhost:3000`

---

## ▶️ How to Run (Local Development)

### 1) Install dependencies

If you use npm:

```bash
npm install
```

### 2) Configure environment

```bash
cp .env.example .env
```

(If there is no `.env.example` in your environment, create `.env` manually with `DATABASE_URL` as shown above.)

### 3) Initialize Prisma

```bash
npm run db:generate
npm run db:push
```

### 4) Start dev server

```bash
npm run dev
```

Site should be available at:

- `http://localhost:3000`

---

## 🗂️ Project Structure (high level)

- **`src/app/`**: Next.js App Router
  - `page.tsx`: main landing page composition
  - `layout.tsx`: global layout + fonts + metadata
  - `api/route.ts`: API route(s) (if used)

- **`src/components/landing/`**: landing page sections
  - `Navbar.tsx`, `Hero.tsx`, `BuiltToDeliver.tsx`, `PagesGrid.tsx`, `Features.tsx`, `CTA.tsx`, `Footer.tsx`

- **`src/components/ui/`**: component library (shadcn/ui)

- **`prisma/`**: Prisma schema + generated client
  - `schema.prisma`

- **`public/`**: static assets (logo, robots)

---

## 🧩 System Architecture

```mermaid
flowchart TD
  U[User Browser] -->|HTTPS/HTTP| C[Caddy Reverse Proxy]
  C --> N[Next.js Server (App Router)]
  N --> L1[Landing UI Sections]

---

**Built by Girish Lade** — [ladestack.in](https://ladestack.in)
