import { useContact } from './ContactContext.jsx'
import styles from './LetsTalkButton.module.css'

// Every "Let's talk" button uses this. It opens the contact overlay.
// variant: "tangerine" (default), "ink", "white" or "outline"
export default function LetsTalkButton({ children = 'Let’s talk', topic = '', variant = 'tangerine', size = 'md', className = '' }) {
  const { open } = useContact()
  return (
    <button
      type="button"
      className={`${styles.btn} ${styles[variant]} ${styles[size]} ${className}`}
      onClick={() => open(topic)}
      aria-haspopup="dialog"
    >
      <span>{children}</span>
      <svg className={styles.arrow} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}
