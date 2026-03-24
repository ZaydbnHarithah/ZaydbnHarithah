# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── school-website/     # مدرسة زيد بن حارثة - Arabic school website
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
├── pnpm-workspace.yaml     # pnpm workspace (artifacts/*, lib/*, lib/integrations/*, scripts)
├── tsconfig.base.json      # Shared TS options (composite, bundler resolution, es2022)
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## مدرسة زيد بن حارثة School Website (`artifacts/school-website`)

Full Arabic RTL school website built with React + Vite + Tailwind CSS.

### Features
- **Language**: Arabic (lang="ar", dir="rtl"), Cairo font via Google Fonts
- **Colors**: Primary Deep Green `#009D43`, Secondary Royal Purple `#76005A`
- **Pages**:
  - `/` — Home: Hero, stats, features, mission, CTA
  - `/about` — About: School history, values, dual curriculum (Sharia + Education Ministry)
  - `/admissions` — بوابة الانتساب: Admission conditions, required docs, registration form
  - `/parents` — بوابة الأهل: Mock login page + dashboard with grades, attendance, announcements
- **Components**:
  - `Navbar` — Fixed RTL navbar with active indicator animation (Framer Motion)
  - `Footer` — School logo, quick links, contact info, social icons (Facebook, Instagram, Telegram)
  - `WhatsAppButton` — Floating green WhatsApp button with pulse animation
- **Logos**: 
  - `public/name.png` — School name calligraphy (used in Navbar header)
  - `public/logo.png` — School logo (used in Hero and Footer)
  - `public/logo-profile.png` — Profile logo (used as favicon and parent portal icon)
- **Animations**: Framer Motion throughout (fade-up, spring transitions, bar chart animations)

### Running
- Dev server: `pnpm --filter @workspace/school-website run dev`
- Preview path: `/` (root)

## Packages

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes live in `src/routes/` and use `@workspace/api-zod` for request and response validation and `@workspace/db` for persistence.

- Entry: `src/index.ts` — reads `PORT`, starts Express
- App setup: `src/app.ts` — mounts CORS, JSON/urlencoded parsing, routes at `/api`
- Routes: `src/routes/index.ts` mounts sub-routers; `src/routes/health.ts` exposes `GET /health`
- Depends on: `@workspace/db`, `@workspace/api-zod`

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL.

### `lib/api-spec` (`@workspace/api-spec`)

Owns the OpenAPI 3.1 spec and Orval config. Run codegen: `pnpm --filter @workspace/api-spec run codegen`
