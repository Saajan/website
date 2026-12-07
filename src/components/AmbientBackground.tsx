export type AppTheme = 'home' | 'professional' | 'personal'

export function AmbientBackground({ theme }: { theme: AppTheme }) {
  return (
    <div className={`ambient-bg theme-${theme}`}>
      <div className="ambient-blob blob-1" />
      <div className="ambient-blob blob-2" />
      <div className="ambient-blob blob-3" />
      <div className="ambient-grid-overlay" />
    </div>
  )
}

