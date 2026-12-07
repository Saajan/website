import { useEffect } from 'react'
import { Outlet, createRootRoute, useRouterState } from '@tanstack/react-router'
import { AmbientBackground, type AppTheme } from '../components/AmbientBackground'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  let theme: AppTheme = 'home'
  if (pathname.startsWith('/professional')) {
    theme = 'professional'
  } else if (pathname.startsWith('/personal')) {
    theme = 'personal'
  }

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.body.className = `theme-${theme}`
  }, [theme])

  return (
    <>
      <AmbientBackground theme={theme} />
      <div className={`app-container theme-${theme}`}>
        <Outlet />
      </div>
    </>
  )
}


