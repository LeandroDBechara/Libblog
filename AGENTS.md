# LibBlog - Agent Guidelines

## Project Overview
LibBlog is a cozy bookstore/cafe-themed blog built with **Next.js 14 (App Router)**, **TypeScript**, and **CSS Modules**. UI content is in Spanish; code is in English.

## Commands

### Development
```bash
npm run dev      # Start dev server (http://localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run Next.js ESLint (next lint)
```

### Testing
**No testing framework is currently installed.** If adding tests:
- Prefer **Vitest** + **@testing-library/react** for unit/component tests
- Install: `npm i -D vitest @testing-library/react @testing-library/jest-dom jsdom`
- Place tests alongside source: `book-card.test.tsx` next to `book-card.tsx`
- Run all tests: `npx vitest`
- Run a single test: `npx vitest run -t "test name"`
- Run tests in a single file: `npx vitest run book-card.test.tsx`
- Run with coverage: `npx vitest --coverage`
- Watch mode: `npx vitest --watch`

## Code Style & Conventions

### Imports
- Use `@/*` path alias for project root (e.g., `@/lib/types`, `@/components/layout/header`)
- CSS Modules imported as default `styles`: `import styles from './book-card.module.css'`
- React hooks: named import from `'react'`
- Next.js built-ins: `import Link from 'next/link'`
- Order: Next.js/React → external libs → `@/` absolute → relative `./` or `../`
- Types imported alongside values (no `import type` syntax currently used)

### TypeScript
- **Strict mode enabled** (`"strict": true` in tsconfig.json)
- **Interfaces** for data shapes and props: `Book`, `BookCardProps`, `BookshelfProps`
- **Type aliases** for unions: `type ThemeName = 'light' | 'dark' | 'halloween' | 'christmas'`
- Props suffix for component props: `XxxProps`
- JSDoc comments on exported types: `/** Libro del catalogo */`
- Barrel re-exports in `lib/types/index.ts`: `export * from './music'`
- Avoid `any`; use `unknown` if type is truly uncertain
- Inline type annotation acceptable for simple one-off props

### File Naming
- **Components:** kebab-case — `book-card.tsx`, `spotify-player.tsx`
- **CSS Modules:** `{component}.module.css` — `book-card.module.css`
- **Hooks:** `use-{name}.tsx` or `.ts` — `use-theme.tsx`, `use-spotify-player.ts`
- **Pages:** `page.tsx` inside route folders — `app/cafe/page.tsx`
- **Data files:** descriptive kebab-case — `books.ts`

### Component Conventions
- Server components by default; add `'use client'` only when needed (hooks, state, effects, refs)
- Client components: `app/cafe/page.tsx`, `app/mi-biblioteca/page.tsx`, `components/ui/theme-selector.tsx`, `components/music/spotify-player.tsx`, `components/bookshelf/*`, `lib/hooks/*`
- **Named exports preferred** (e.g., `export function BookCard(...)`) — avoid default exports unless there's a reason
- Default exports reserved for: page components, large complex components (Bookshelf, BookModal, BookSpine)
- Props destructured at function signature: `function BookCard({ book }: BookCardProps)`
- Inline interfaces for simple components; extract to `types/` when reused across 2+ files

### CSS & Styling
- **NO Tailwind** — CSS Modules + CSS custom properties only
- Global CSS variables in `app/globals.css`: `--bg-primary`, `--text-secondary`, `--accent-warm`
- 4 themes via `[data-theme="..."]` on root: `light`, `dark`, `halloween`, `christmas`
- CSS class names: **camelCase** (`.card`, `.coverPlaceholder`) or **Spanish** for bookshelf (`.estanteria`, `.estante`)
- Theme-specific overrides in CSS modules: `[data-theme="dark"] .className`
- Animation utilities in globals.css: `.animate-fade-in`, `.animate-slide-up`, `.stagger-{1-5}`
- Uses `color-mix(in oklab, ...)` for dynamic color mixing

### Naming Conventions
- **Variables/functions:** camelCase — `bookshelf`, `handleSpineClick`, `loadScript`
- **Types/interfaces:** PascalCase — `Book`, `ThemeData`, `IFrameAPI`
- **Constants:** CONSTANT_CASE — `PLAYLIST_URI`, `BOOKSHELF_KEY`, `THEME_MAP`
- **CSS modules:** camelCase — `.bookCard`, `.shelfContainer`
- UI text content: Spanish (user-facing)
- Code identifiers: English (internal)
- Comments: English or Spanish (mixed)

### Error Handling
- No global error boundary — keep components defensive with null checks
- Use optional chaining (`?.`) and nullish coalescing (`??`) for safe access
- try/catch for localStorage operations (may throw in private browsing)
- Context validation: throw if hook used outside provider
- Avoid `eslint-disable` comments; justify if absolutely necessary

### Linting & Formatting
- **ESLint:** Next.js built-in (`next lint`), no custom config
- **Prettier:** Not installed
- **EditorConfig:** Not present
- When adding new lint rules, update `next.config.js` or create `eslint.config.mjs`

### Architecture
```
app/                    # Next.js App Router (pages + layouts)
  globals.css           # Global styles + CSS variables + theme system
  layout.tsx            # Root layout (ThemeProvider, Header, Footer)
  page.tsx              # Home page
  cafe/                 # Route: /cafe
  mi-biblioteca/        # Route: /mi-biblioteca (localStorage persistence)
components/
  books/                # Book-specific UI (book-card)
  bookshelf/            # Bookshelf visualization (bookshelf, book-spine, book-modal)
  layout/               # Structural (header, footer)
  music/                # Spotify player components
  ui/                   # Atomic/shared (theme-selector)
lib/
  data/                 # Static data (books.ts)
  hooks/                # Custom React hooks (use-theme, use-spotify-player)
  types/                # TypeScript types + barrel exports
```

### Key Patterns
- **Theme system:** `useTheme()` from `@/lib/hooks/use-theme` — provides `theme` and `setTheme`
- **Theme persistence:** localStorage key `'libblog-theme'`
- **Bookshelf persistence:** localStorage key `'myBooks'` (used in `mi-biblioteca`)
- **Spotify IFrame API:** dynamically loaded script; types via `declare global { interface Window {...} }`
- **Book data:** static array in `@/lib/data/books` — no API/backend yet

### Known Gotchas
- No `public/` directory — image paths in book data are dead placeholders
- `app/cafe/page.tsx` component is misnamed `MiBiblioteca` (should be `Cafe`)
- `app/cafe/page.module.css` is empty (0 bytes)
- Header nav links to `/about` and `/events` routes that don't exist
- Footer uses plain `<a>` tags instead of `next/link` for internal nav
- Single git commit ("first commit") — full project history

### Installed Agent Skills (in `.agents/skills/`)
- `react-best-practices`, `next-best-practices`, `composition-patterns`
- `typescript-advanced-types`, `next-upgrade`, `next-cache-components`
- `accessibility`, `frontend-design`, `seo`
- `nodejs-best-practices`, `nodejs-backend-patterns`
