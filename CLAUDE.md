# CLAUDE.md — AirOps Employee LinkedIn Dashboard

This file provides guidance for AI assistants working in this repository. It covers architecture, conventions, development workflows, and common tasks.

---

## Repository Overview

**Project:** AirOps Employee LinkedIn Dashboard (`airops-linkedin-dashboard`)
**Type:** Frontend-only Single Page Application (SPA)
**Purpose:** Displays a curated feed of LinkedIn posts from AirOps employees, with filtering, searching, and sorting capabilities.

### Branch Structure

| Branch | Purpose |
|--------|---------|
| `main` / `master` | Stable baseline |
| `claude/airops-linkedin-dashboard-yDwhU` | Main application code |
| `claude/add-claude-documentation-Vmh3C` | Documentation branch (this CLAUDE.md) |

---

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| UI Framework | React | 18.3.1 |
| Language | TypeScript | ~5.6.2 |
| Build Tool | Vite | 6.0.1 |
| Styling | Tailwind CSS | 3.4.15 |
| Icons | Lucide React | 0.462.0 |
| Date Utilities | date-fns | 3.6.0 |
| Package Manager | npm | (lock file v3) |

**No backend, no database, no testing framework, no CI/CD.** All data is hardcoded mock data in `src/data/mockData.ts`.

---

## Project Structure

```
/
├── index.html                 # HTML entry point (mounts #root)
├── package.json              # Scripts and dependencies
├── vite.config.ts            # Vite config (React plugin only)
├── tailwind.config.js        # Tailwind with custom brand colors
├── postcss.config.js         # PostCSS (tailwindcss + autoprefixer)
├── tsconfig.json             # TS root config (references app + node)
├── tsconfig.app.json         # TS config for src/ (ES2020, strict)
├── tsconfig.node.json        # TS config for vite.config.ts (ES2022)
└── src/
    ├── main.tsx              # React entry: renders <App /> into #root
    ├── App.tsx               # Root component — all state + layout
    ├── index.css             # Tailwind directives (@base, @components, @utilities)
    ├── vite-env.d.ts         # Vite client type reference
    ├── components/
    │   ├── Header.tsx        # Sticky header: branding, post/employee counts
    │   ├── StatsBar.tsx      # Gradient stats: posts, likes, comments, top contributor
    │   ├── FilterBar.tsx     # Search input, department chips, sort dropdown
    │   ├── PostCard.tsx      # Individual LinkedIn post card with engagement metrics
    │   └── EmptyState.tsx    # Shown when no posts match active filters
    ├── data/
    │   └── mockData.ts       # Static arrays: employees (8) and posts (12)
    └── types/
        └── index.ts          # Shared TypeScript interfaces and type aliases
```

---

## Development Commands

```bash
# Install dependencies
npm install

# Start dev server (hot-reload, typically http://localhost:5173)
npm run dev

# Type-check + production build (outputs to dist/)
npm run build

# Preview the production build locally
npm run preview
```

> There is **no lint script**, **no test script**, and **no format script** defined. Do not invent or assume these exist.

---

## Data Model

Defined in `src/types/index.ts`:

```typescript
interface Employee {
  id: string;
  name: string;
  title: string;
  department: string;   // e.g. "Engineering", "Product", "Leadership"
  avatarUrl: string;
  linkedinUrl: string;
  initials: string;     // Displayed in avatar circle when no image
  avatarColor: string;  // Tailwind gradient class for avatar background
}

interface LinkedInPost {
  id: string;
  employeeId: string;
  employee: Employee;   // Denormalized for convenience
  content: string;
  publishedAt: string;  // ISO 8601 date string
  likes: number;
  comments: number;
  reposts: number;
  postUrl: string;      // External LinkedIn URL
  imageUrl?: string;    // Optional post image
  tags: string[];       // Hashtags
}

type SortOption = 'newest' | 'oldest' | 'most-liked' | 'most-comments';
type DepartmentFilter = 'all' | string;
```

### Existing Departments
`Leadership`, `Engineering`, `Product`, `Marketing`, `Sales`, `Customer Success`

### Existing Employees (8)
Sarah Chen, Marcus Williams, Priya Patel, Jordan Lee, Alex Rivera, Taylor Nguyen, Dana Kim, Chris Okafor

---

## Application State (App.tsx)

All state lives in `App.tsx` — there is no global store (no Redux, no Zustand, no Context API):

| State | Type | Default | Purpose |
|-------|------|---------|---------|
| `selectedDepartment` | `string` | `'all'` | Department filter |
| `sortOption` | `SortOption` | `'newest'` | Sort order |
| `searchQuery` | `string` | `''` | Full-text search |

Derived values are computed with `useMemo`:
- `filteredAndSortedPosts` — filtered by department + search, then sorted
- `stats` — total likes, total comments, top contributor (by post count) within the current filtered set

---

## Component Conventions

### Props Pattern
Every component defines a local `*Props` interface:
```typescript
interface PostCardProps {
  post: LinkedInPost;
}
export function PostCard({ post }: PostCardProps) { ... }
```

### Named Exports
All components use **named exports** (not default exports), except `App.tsx` which uses a default export:
```typescript
// components — named export
export function Header({ ... }: HeaderProps) { ... }

// App.tsx — default export
export default function App() { ... }
```

### Hooks Usage
- `useState` for local UI state (e.g., `showMore` toggle in PostCard)
- `useMemo` for expensive derived computations
- No `useEffect` — the app is fully synchronous with no side effects

### Tailwind Styling
- All styling is done via Tailwind utility classes directly on JSX elements
- No separate CSS modules or styled-components
- Custom brand colors are defined in `tailwind.config.js`:
  - LinkedIn blue: `#0A66C2` (primary), `#004182` (dark)
  - AirOps purple: defined under a custom palette extending Tailwind's `violet`
- Responsive breakpoints used: `sm:` (640px+), `lg:` (1024px+)

### Department Badge Colors
Each department has a hardcoded color mapping in `PostCard.tsx`. When adding a new department, add its color entry to that map.

---

## Adding Mock Data

Since there is no backend, all data additions go in `src/data/mockData.ts`.

**To add an employee:**
1. Add an entry to the `employees` array following the `Employee` interface.
2. Choose a unique `id` string.
3. Set `initials` (2 chars) and `avatarColor` (a Tailwind gradient class string).

**To add a post:**
1. Add an entry to the `mockPosts` array following the `LinkedInPost` interface.
2. Reference an existing employee by their object (inline `employee` field).
3. Use an ISO date string for `publishedAt` (e.g. `"2024-11-20T14:30:00Z"`).
4. `tags` should be lowercase strings without the `#` prefix (the UI adds it).

---

## Key Design Decisions

1. **No backend / all mock data** — The app is intentionally static. If adding a real data source, create a data-fetching layer in `src/services/` and replace mock imports in `App.tsx`.

2. **State in App.tsx only** — Filtering and sorting state is centralized. Don't split it into individual components unless there's a clear reason.

3. **No test suite** — There are no tests. If adding tests, Vitest is the natural choice given Vite is already the build tool.

4. **`useMemo` for filtering** — The filter/sort pipeline runs inside `useMemo`. Keep it pure (no side effects).

5. **External LinkedIn links** — Post URLs and employee LinkedIn URLs open in `_blank`. Don't route these internally.

---

## Coding Conventions

- **File names:** PascalCase for components (`PostCard.tsx`), camelCase for data/utils (`mockData.ts`)
- **Variables/functions:** camelCase (`searchQuery`, `handleDepartmentChange`)
- **Constants/data arrays:** camelCase (`mockPosts`, `employees`) — no SCREAMING_SNAKE_CASE
- **TypeScript:** Strict mode is on. Avoid `any`. Use the types in `src/types/index.ts`.
- **Imports:** Use named imports for components. Use `import type` for type-only imports.
- **No barrel files:** Each file is imported directly — there is no `index.ts` re-export in `components/`.

---

## What Does NOT Exist (Do Not Assume)

- No routing (no React Router, no file-based routing)
- No authentication
- No API calls or data fetching
- No environment variables (`.env`)
- No error boundaries
- No loading states
- No tests
- No linting configuration (no ESLint, no Prettier config files)
- No Docker or containerization
- No CI/CD pipelines
- No server-side rendering
