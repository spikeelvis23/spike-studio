import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { email } from '../content.js'
import { faq, faqIntro } from '../data/faq.js'
import { ease, reveal } from './helpers.js'
import styles from './Faq.module.css'

function Item({ q, a, isOpen, onToggle }) {
  const id = useId()
  const reduceMotion = useReducedMotion()
  return (
    <li className={styles.item}>
      <h3 className={styles.q}>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={isOpen}
          aria-controls={`${id}-panel`}
          id={`${id}-button`}
          onClick={onToggle}
        >
          <span>{q}</span>
          <span className={`${styles.icon} ${isOpen ? styles.iconOpen : ''}`} aria-hidden="true" />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-button`}
            className={styles.panel}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.45, ease }}
          >
            <p className={styles.a}>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

// "Ask me anything" card. Sending opens the visitor's email app with the question filled in.
function AskBox() {
  const [message, setMessage] = useState('')
  const [name, setName] = useState('')
  const [from, setFrom] = useState('')
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!message.trim()) {
      setStatus('')
      setError('Type your question first.')
      event.currentTarget.elements.question.focus()
      return
    }
    setError('')
    const signature = [name.trim() && `From: ${name.trim()}`, from.trim() && `Email: ${from.trim()}`].filter(Boolean).join('\n')
    const body = signature ? `${message.trim()}\n\n${signature}` : message.trim()
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(faqIntro.askSubject)}&body=${encodeURIComponent(body)}`
    setStatus(`Your email app should open. If it didn’t, email me at ${email}.`)
  }

  return (
    <motion.form className={styles.ask} onSubmit={handleSubmit} noValidate aria-labelledby="ask-title" {...reveal}>
      <h3 id="ask-title" className={styles.askTitle}>
        {faqIntro.askTitle}
      </h3>

      <label className={styles.label} htmlFor="question">
        {faqIntro.askLabel}
      </label>
      <textarea
        id="question"
        name="question"
        className={styles.field}
        rows={4}
        value={message}
        onChange={(e) => {
          setMessage(e.target.value)
          if (error) setError('')
        }}
        required
        aria-invalid={Boolean(error)}
        aria-describedby={error ? 'question-error' : undefined}
      />
      {error && (
        <p id="question-error" className={styles.error}>
          {error}
        </p>
      )}

      <div className={styles.row}>
        <div>
          <label className={styles.label} htmlFor="ask-name">
            Name <span className={styles.optional}>(optional)</span>
          </label>
          <input id="ask-name" className={styles.field} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label className={styles.label} htmlFor="ask-email">
            Email <span className={styles.optional}>(optional)</span>
          </label>
          <input
            id="ask-email"
            type="email"
            className={styles.field}
            autoComplete="email"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />
        </div>
      </div>

      <button type="submit" className={styles.send}>
        {faqIntro.askButton}
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <p className={styles.status} role="status" aria-live="polite">
        {status}
      </p>
    </motion.form>
  )
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className={`section ${styles.faq}`} id="faq" aria-labelledby="faq-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.side}>
          <motion.h2 id="faq-title" className="section-title" {...reveal}>
            {faqIntro.heading}
          </motion.h2>
          <AskBox />
        </div>
        <ul className={styles.list}>
          {faq.map((item, i) => (
            <Item key={item.q} {...item} isOpen={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? -1 : i)} />
          ))}
        </ul>
      </div>
    </section>
  )
}
