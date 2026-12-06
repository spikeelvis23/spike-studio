import LetsTalkButton from './LetsTalkButton.jsx'
import styles from './TopBar.module.css'

export default function TopBar() {
  return (
    <header className={styles.bar}>
      <nav className={styles.inner} aria-label="Main">
        <a className={styles.logo} href="#top" aria-label="Spike Kirumira, back to top">
          Spike<span aria-hidden="true">.</span>
        </a>
        <div className={styles.links}>
          <a href="#work">Work</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </div>
        <LetsTalkButton variant="tangerine" />
      </nav>
    </header>
  )
}
