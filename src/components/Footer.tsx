import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

export function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-identity">
          <span className="footer-wordmark">saajan.me</span>
          <p className="footer-copyright">
            © {new Date().getFullYear()} Saajan. Sullia, Karnataka.
          </p>
        </div>
        <div className="footer-socials" aria-label="Social links">
          <a
            href="https://github.com/Saajan"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="footer-social-link"
          >
            <GithubIcon size={18} />
            <span>GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/snsaajan/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="footer-social-link"
          >
            <LinkedinIcon size={18} />
            <span>LinkedIn</span>
          </a>
          <a
            href="mailto:saajan.sn@gmail.com"
            aria-label="Email"
            className="footer-social-link"
          >
            <Mail size={18} />
            <span>Email</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
