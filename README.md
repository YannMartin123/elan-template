# react-template

A production-ready React starter with Vite, TypeScript, Tailwind CSS v4, shadcn/ui, and a built-in theming system. Clone it, rename it, ship it.

## Stack

| Tool | Version | Role |
|---|---|---|
| [Vite](https://vitejs.dev) | 6+ | Build tool & dev server |
| [React](https://react.dev) | 19+ | UI framework |
| TypeScript | 5+ | Type safety |
| [Tailwind CSS](https://tailwindcss.com) | 4+ | Utility-first styling (Vite plugin) |
| [shadcn/ui](https://ui.shadcn.com) | latest | Accessible component library |
| [Geist Variable](https://vercel.com/font) | — | Default typeface |

## Features

- **Dark mode** — ThemeProvider with localStorage persistence, toggle out of the box
- **OKLCH color system** — perceptually uniform palette, light + dark tokens
- **Path alias** — import anything with `@/` instead of relative paths
- **Zero config** — Tailwind v4 runs as a Vite plugin, no `tailwind.config.js` needed
- **shadcn-ready** — `components.json` pre-configured, just `add` components as needed

## Getting Started

### 1. Clone & install

```bash
git clone https://github.com/your-username/react-template.git my-app
cd my-app
npm install
```

### 2. Start the dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The home page runs a live stack check — if everything renders without console errors, you're good.

### 3. Add shadcn components

```bash
npx shadcn@latest add button card input badge dialog
```

Components land in `src/components/ui/` and are fully editable.

## Project Structure

```
my-app/
├── public/
├── src/
│   ├── components/
│   │   ├── ui/             # shadcn components (auto-generated, editable)
│   │   └── shared/         # your reusable components
│   ├── context/
│   │   └── ThemeContext.tsx # light/dark toggle with localStorage
│   ├── hooks/              # custom hooks
│   ├── lib/
│   │   └── utils.ts        # cn() helper (clsx + tailwind-merge)
│   ├── pages/
│   │   └── Home.tsx        # stack verification page
│   ├── styles/
│   │   └── globals.css     # Tailwind import + CSS variables + theme
│   ├── App.tsx             # root layout + navbar
│   └── main.tsx            # entry point, ThemeProvider wrapper
├── components.json         # shadcn configuration
├── tsconfig.json
├── tsconfig.app.json       # path aliases (@/*)
└── vite.config.ts          # Tailwind plugin + @/ alias
```

## Theming

All design tokens live in `src/styles/globals.css`. The palette uses **OKLCH** — a perceptually uniform color space that makes it easy to reason about lightness and chroma.

### Changing the primary color

Every color in shadcn's system derives from these two variables. Swap the hue (`264` = indigo) for a different feel:

```css
/* src/styles/globals.css */
:root {
  --primary: oklch(0.51 0.22 264);   /* light mode */
}
.dark {
  --primary: oklch(0.68 0.19 264);   /* dark mode  */
}
```

| Hue value | Color |
|---|---|
| `25` | Orange |
| `145` | Green |
| `200` | Cyan |
| `264` | Indigo (default) |
| `310` | Pink |

### Adding custom CSS tokens

Declare in `:root` / `.dark`, then expose to Tailwind in `@theme inline`:

```css
/* globals.css */
:root {
  --brand: oklch(0.55 0.20 145);
}

@theme inline {
  --color-brand: var(--brand);
}
```

```tsx
/* Usage */
<div className="bg-brand text-white" />
```

### Switching fonts

The template uses Geist Variable via `@fontsource-variable`. To switch:

```bash
npm install @fontsource-variable/inter   # or any other variable font
```

```css
/* globals.css */
@import "@fontsource-variable/inter";

@theme inline {
  --font-sans: 'Inter Variable', sans-serif;
}
```

## Dark Mode

The `ThemeProvider` in `src/context/ThemeContext.tsx` manages a `light | dark` state, syncs it to `localStorage`, and toggles the `.dark` class on `<html>`.

```tsx
import { useTheme } from '@/context/ThemeContext'

function MyComponent() {
  const { theme, toggleTheme } = useTheme()
  return <button onClick={toggleTheme}>{theme}</button>
}
```

## Path Aliases

`@/` resolves to `src/`. Configured in both `tsconfig.app.json` and `vite.config.ts`.

```ts
// instead of this
import { Button } from '../../components/ui/button'

// write this
import { Button } from '@/components/ui/button'
```

## Adding a New Page

1. Create `src/pages/About.tsx`
2. Import it in `App.tsx` (or wire it to your router)

If you're using React Router:

```bash
npm install react-router
```

```tsx
// App.tsx
import { BrowserRouter, Routes, Route } from 'react-router'
import Home from '@/pages/Home'
import About from '@/pages/About'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  )
}
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server on port 5173 |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Reusing This Template

This repo is meant to be your starting point for every new project:

```bash
# Option A — clone and reset git history
git clone https://github.com/your-username/react-template.git new-project
cd new-project
rm -rf .git && git init

# Option B — use GitHub's "Use this template" button
# (if you've pushed it as a template repository)
```

Then update `package.json`:

```json
{
  "name": "new-project",
  "version": "0.1.0"
}
```

## License

MIT