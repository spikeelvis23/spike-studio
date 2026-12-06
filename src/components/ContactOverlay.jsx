import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { contact, email } from '../content.js'
import { ease } from './helpers.js'
import { useContact } from './ContactContext.jsx'
import styles from './ContactOverlay.module.css'

// Full-screen contact panel. Opens from any "Let's talk" button.
// Esc closes it, and Tab stays inside it while it's open.
export default function ContactOverlay() {
  const { isOpen, topic, close } = useContact()
  const panel = useRef(null)
  const closeBtn = useRef(null)
  const emailField = useRef(null)
  const [copied, setCopied] = useState('')

  useEffect(() => {
    if (!isOpen) return undefined
    setCopied('')
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()

    const onKey = (event) => {
      if (event.key === 'Escape') close()
      if (event.key !== 'Tab' || !panel.current) return
      const focusable = panel.current.querySelectorAll('button, a[href], input')
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [isOpen, close])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied('Email copied. Paste it into your mail app.')
    } catch {
      // Older browsers: select the text so they can copy it themselves
      emailField.current?.select()
      setCopied('Press Ctrl+C (or ⌘+C) to copy the highlighted email.')
    }
  }

  const subject = encodeURIComponent(topic ? `${topic}: website for my business` : 'Website for my business')
  const mailto = `mailto:${email}?subject=${subject}`

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-title"
          ref={panel}
          initial={{ opacity: 0, y: '4%' }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: '4%' }}
          transition={{ duration: 0.5, ease }}
        >
          <div className={styles.inner}>
            <div className={styles.topRow}>
              {topic ? <p className={styles.topic}>Re: {topic}</p> : <span />}
              <button type="button" ref={closeBtn} className={styles.close} onClick={close}>
                <span>Close</span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <h2 id="contact-title" className={styles.title}>
              {contact.heading}
            </h2>
            <p className={styles.line}>{contact.line}</p>

            <div className={styles.emailBox}>
              <label className="sr-only" htmlFor="contact-email">
                Email address
              </label>
              <input
                id="contact-email"
                ref={emailField}
                className={styles.email}
                value={email}
                readOnly
                onFocus={(e) => e.target.select()}
              />
              <div className={styles.actions}>
                <button type="button" className={styles.copy} onClick={copyEmail}>
                  Copy email
                </button>
                <a className={styles.mail} href={mailto}>
                  Open my email app
                </a>
              </div>
            </div>
            <p className={styles.status} role="status" aria-live="polite">
              {copied}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
