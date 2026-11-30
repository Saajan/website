import { HeadContent, Scripts, createRootRoute, useRouterState } from '@tanstack/react-router'
import appCss from '../styles.css?url'
import type { ReactNode } from 'react'
import { AmbientBackground } from '../components/AmbientBackground'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Saajan | Portfolio' },
      { name: 'description', content: 'Staff Engineer and AI enthusiast portfolio' },
    ],
    links: [{ rel: 'stylesheet', href: appCss }],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  let theme: 'home' | 'professional' | 'personal' = 'home'
  if (pathname.startsWith('/professional')) {
    theme = 'professional'
  } else if (pathname.startsWith('/personal')) {
    theme = 'personal'
  }

  return (
    <html lang="en" data-theme={theme}>
      <head>
        <HeadContent />
      </head>
      <body className={`theme-${theme}`}>
        <AmbientBackground />
        <div className={`app-container theme-${theme}`}>
          {children}
        </div>
        <Scripts />
      </body>
    </html>
  )
}

