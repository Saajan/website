import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

export function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <p className="footer-copyright">
          © {new Date().getFullYear()} saajan.me. Built with passion &amp; code.
        </p>
        <div className="footer-socials">
          <a
            href="https://github.com/Saajan"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="footer-social-link"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/snsaajan/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="footer-social-link"
          >
            <LinkedinIcon size={18} />
          </a>
          <a
            href="mailto:saajan.sn@gmail.com"
            aria-label="Email"
            className="footer-social-link"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}
