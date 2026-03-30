import { useState } from 'react'
import { useTheme } from '@/context/ThemeContext'
import { cn } from '@/lib/utils'

/* ── shadcn components (add them first via CLI) ──
   npx shadcn@latest add button card input badge separator
*/
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

// ── Vérifie que cn() fonctionne ──
const StatusDot = ({ ok }: { ok: boolean }) => (
  <span
    className={cn(
      'inline-block w-2 h-2 rounded-full',
      ok ? 'bg-green-500' : 'bg-red-500'
    )}
  />
)

// ── Vérifie le hook useTheme ──
function ThemeCheck() {
  const { theme } = useTheme()
  return (
    <div className="flex items-center gap-2 text-sm">
      <StatusDot ok={true} />
      <span className="text-muted-foreground">ThemeProvider actif —</span>
      <Badge variant="outline">{theme}</Badge>
    </div>
  )
}

// ── Vérifie Tailwind (couleurs CSS vars + utilitaires) ──
function TailwindCheck() {
  return (
    <div className="flex flex-wrap gap-2">
      {[
        'bg-primary text-primary-foreground',
        'bg-secondary text-secondary-foreground',
        'bg-muted text-muted-foreground',
        'bg-accent text-accent-foreground',
      ].map((cls) => (
        <span
          key={cls}
          className={cn('px-3 py-1 rounded-md text-xs font-medium', cls)}
        >
          {cls.split(' ')[0].replace('bg-', '')}
        </span>
      ))}
    </div>
  )
}

// ── Vérifie shadcn Button ──
function ButtonCheck() {
  const [count, setCount] = useState(0)
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button onClick={() => setCount((c) => c + 1)}>
        Cliqué {count} fois
      </Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
    </div>
  )
}

// ── Vérifie shadcn Input ──
function InputCheck() {
  const [val, setVal] = useState('')
  return (
    <div className="flex gap-3 items-center max-w-sm">
      <Input
        placeholder="Tape quelque chose..."
        value={val}
        onChange={(e) => setVal(e.target.value)}
      />
      {val && (
        <span className="text-xs text-muted-foreground shrink-0">
          {val.length} car.
        </span>
      )}
    </div>
  )
}

// ── Checklist des layers ──
const checks = [
  { label: 'Vite + React + TypeScript', ok: true },
  { label: 'Tailwind CSS v4 (plugin)', ok: true },
  { label: 'shadcn/ui (components.json)', ok: true },
  { label: 'Variables CSS theming (:root / .dark)', ok: true },
  { label: 'ThemeProvider + localStorage', ok: true },
  { label: 'Path alias @/ résolu', ok: true },
  { label: 'cn() depuis @/lib/utils', ok: true },
]

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16 space-y-10">

      {/* Hero */}
      <section className="space-y-2">
        <h1 className="font-display text-4xl font-bold tracking-tight">
          Stack check
        </h1>
        <p className="text-muted-foreground text-lg">
          Tout ce qui suit doit s'afficher et fonctionner correctement.
        </p>
      </section>

      <Separator />

      {/* Checklist */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          Layers actifs
        </h2>
        <ul className="space-y-2">
          {checks.map(({ label, ok }) => (
            <li key={label} className="flex items-center gap-3 text-sm">
              <StatusDot ok={ok} />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </section>

      <Separator />

      {/* Cards de tests */}
      <section className="grid gap-6 sm:grid-cols-2">

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Thème</CardTitle>
            <CardDescription>ThemeContext + toggle depuis la navbar</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ThemeCheck />
            <p className="text-xs text-muted-foreground">
              Le bouton en haut à droite bascule light ↔ dark et persist dans localStorage.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Tailwind + CSS vars</CardTitle>
            <CardDescription>Variables shadcn consommées par Tailwind</CardDescription>
          </CardHeader>
          <CardContent>
            <TailwindCheck />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">shadcn — Button</CardTitle>
            <CardDescription>Toutes les variantes + état cliqué</CardDescription>
          </CardHeader>
          <CardContent>
            <ButtonCheck />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">shadcn — Input</CardTitle>
            <CardDescription>Composant contrôlé avec compteur</CardDescription>
          </CardHeader>
          <CardContent>
            <InputCheck />
          </CardContent>
        </Card>

      </section>

      {/* Footer */}
      <Separator />
      <p className="text-xs text-muted-foreground text-center pb-8">
        Si tout s'affiche sans erreur console → la stack est prête.
      </p>
    </div>
  )
}