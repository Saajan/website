import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState, type MouseEvent } from 'react'
import { ArrowRight } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  const navigate = useNavigate()
  const [selectedPanel, setSelectedPanel] = useState<'professional' | 'personal' | null>(null)

  const handlePanelClick =
    (panel: 'professional' | 'personal', to: '/professional' | '/personal') =>
    (event: MouseEvent) => {
      event.preventDefault()
      if (selectedPanel) return

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (prefersReduced) {
        navigate({ to })
        return
      }

      setSelectedPanel(panel)
      window.setTimeout(() => navigate({ to }), 340)
    }

  return (
    <main className="home-layout">
      <h1 className="sr-only">Saajan, Staff Software Engineer and Electronic Music Producer</h1>

      <Link
        to="/professional"
        className={`home-portal home-portal-professional ${selectedPanel === 'personal' ? 'is-fading' : ''}`}
        onClick={handlePanelClick('professional', '/professional')}
      >
        <div className="home-portal-top">
          <span className="home-brand-mark">saajan.me</span>
        </div>

        <div className="home-portal-body">
          <h2 className="home-portal-title">Professional</h2>
          <p className="home-portal-copy">
            Staff Software Engineer architecting AI agent platforms, React systems, and resilient web services.
          </p>
        </div>

        <div className="home-portal-action">
          <span>Enter engineering work</span>
          <ArrowRight size={20} className="home-portal-arrow" aria-hidden="true" />
        </div>
      </Link>

      <Link
        to="/personal"
        className={`home-portal home-portal-personal ${selectedPanel === 'professional' ? 'is-fading' : ''}`}
        onClick={handlePanelClick('personal', '/personal')}
      >
        <div className="home-portal-top">
          <span className="home-portal-place">Sullia, Karnataka</span>
        </div>

        <div className="home-portal-body">
          <h2 className="home-portal-title">Personal</h2>
          <p className="home-portal-copy">
            Melodic techno mixes, DJing as half of The Beatlog, and quiet coastal hills in the Western Ghats.
          </p>
        </div>

        <div className="home-portal-action">
          <span>Enter music and life</span>
          <ArrowRight size={20} className="home-portal-arrow" aria-hidden="true" />
        </div>
      </Link>

      {selectedPanel === 'professional' ? (
        <div className="home-slide home-slide-professional" aria-hidden="true">
          <div className="home-slide-content">
            <h2>Systems built to reason and scale</h2>
          </div>
        </div>
      ) : null}

      {selectedPanel === 'personal' ? (
        <div className="home-slide home-slide-personal" aria-hidden="true">
          <div className="home-slide-content">
            <h2>Beyond the code</h2>
          </div>
        </div>
      ) : null}
    </main>
  )
}
