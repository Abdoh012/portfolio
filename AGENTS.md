# AGENTS.md

Abdelrahman Mohammed's portfolio: a static Next.js 16 App Router site (React 19, TypeScript strict, Tailwind 4, Motion, Font Awesome, EmailJS). Build outputs to `out/` for gh-pages/Firebase.

## Architecture References

Mandatory directives (read only when relevant to the task):

- Component structure: `D:/React/React-library/docs/component-structure-rules.md`
- Next.js architecture: `D:/React/React-library/docs/nextjs-architecture/nextjs-architecture-directive.md`
- CSS architecture: `D:/React/React-library/docs/css-architecture/css-architecture-directive.md`

Follow the applicable directives. Do not reread them
if already available in context. Report conflicts or
inaccessible references before proceeding.

## Path map

- `src/app/` — `layout.tsx` (fonts, metadata, NavProvider, NavBar, Footer, Toaster), `page.tsx` (thin composition of feature containers), `globals.css`, `error.tsx`, `not-found.tsx`.
- `src/features/<feature>/` — `hero`, `about`, `skills`, `projects`, `testimonials`, `pricing`, `contact`. Each: `components/`, `constants.ts`, `types.ts`, `index.ts` (exports only the feature's entry container).
- `src/shared/` — `components/animation` (Motion, StaggerGroup, variants), `layout`, `navigation`, `social-links`, `ui`, `forms`; `constants/`; `hooks/`; `providers/`; `lib/`; `types/`; `utils/`.
- `src/config/` — `env.ts`, `metadata.ts`, `navigation.ts`.
- `src/services/` — `email.ts` (client-side EmailJS).
- `public/` — static images and icons.

## Conventions

- **Components:** one component per file; `<Name>Container.tsx` composes siblings without render logic; shared pieces promoted only after a second feature needs them.
- **CSS:** raw `@theme` scales in `globals.css`, semantic aliases as plain `@theme` (overridable by `.dark`), third-party remap in `@theme inline`; keep legacy utility classes (`muted-text`, `text-primary-gradient`, `bg-secondary-color`, `primary-border`, `space-between`, `center`) stable.
- **Server/Client:** Server Components by default; add `"use client"` only for hooks, motion, context, or forms. The `@/` alias points to `src/` — never use relative path climbs across `src/` roots.
- **Animation:** use the shared `Motion` / `StaggerGroup` / `variants.ts` primitives instead of raw `motion.*`.
- **Static export:** keep `output: "export"` and `images.unoptimized`; all images must resolve from `public/`.

## Commands

```bash
pnpm dev
pnpm build      # outputs out/
pnpm lint
pnpm typecheck
pnpm deploy     # gh-pages -d out
```

Env vars (in `.env`): `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`.

## Rules for agents

- Inspect only task-relevant files; avoid redundant repository-wide scans.
- Update this path map whenever files or folders move.
