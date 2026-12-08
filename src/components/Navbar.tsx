import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`navbar-container ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <nav className="navbar-content" aria-label="Primary navigation">
        <Link to="/" className="navbar-brand">
          saajan.me
        </Link>
        <div className="navbar-links">
          <Link
            to="/professional"
            activeProps={{ className: 'active' }}
            className="navbar-link-item"
          >
            Professional
          </Link>
          <Link
            to="/personal"
            activeProps={{ className: 'active' }}
            className="navbar-link-item"
            activeOptions={{ exact: true }}
          >
            Personal
          </Link>
        </div>
      </nav>
    </header>
  )
}
