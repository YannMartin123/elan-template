import { useTheme } from '@/context/ThemeContext'
import Home from '@/pages/Home'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Navbar minimale */}
      <header className="fixed top-0 inset-x-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="mx-auto max-w-5xl flex items-center justify-between px-6 h-14">
          <span className="font-display text-sm font-semibold tracking-tight">
            my-app
          </span>
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-md border border-border hover:bg-secondary"
          >
            {theme === 'light' ? '☽ Dark' : '☀ Light'}
          </button>
        </div>
      </header>

      <main className="pt-14">
        <Home />
      </main>
    </div>
  )
}