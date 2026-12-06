import { email, socials, footerTagline } from '../content.js'
import LetsTalkButton from './LetsTalkButton.jsx'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.cta}>
          <p className={styles.big}>Got a business? Let’s get it online.</p>
          <LetsTalkButton size="lg" topic="Free mockup" />
        </div>

        <nav className={styles.links} aria-label="Elsewhere">
          <ul>
            {socials.filter((link) => !link.email).map((link) => (
              <li key={link.name}>
                {link.url ? (
                  <a href={link.url} target="_blank" rel="noopener noreferrer">
                    {link.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                    <span aria-hidden="true"> ↗</span>
                  </a>
                ) : (
                  <span className={styles.soon}>
                    {link.name} <small>(soon)</small>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} Spike Kirumira · Eugene, OR</span>
          <span>{footerTagline}</span>
          <a href={`mailto:${email}`}>{email}</a>
        </div>
      </div>
    </footer>
  )
}
