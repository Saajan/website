export type AppTheme = 'home' | 'professional' | 'personal'

export function AmbientBackground({ theme }: { theme: AppTheme }) {
  return <div className={`ambient-bg theme-${theme}`} aria-hidden="true" />
}
