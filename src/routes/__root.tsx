import { useEffect } from 'react'
import { Outlet, createRootRoute, useRouterState } from '@tanstack/react-router'
import { AmbientBackground } from '../components/AmbientBackground'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  let theme: 'home' | 'professional' | 'personal' = 'home'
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
      <AmbientBackground />
      <div className={`app-container theme-${theme}`}>
        <Outlet />
      </div>
    </>
  )
}


