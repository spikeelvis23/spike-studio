import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { faq } from '../content.js'
import { ease, reveal } from './helpers.js'
import LetsTalkButton from './LetsTalkButton.jsx'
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

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className={`section ${styles.faq}`} id="faq" aria-labelledby="faq-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.side}>
          <motion.h2 id="faq-title" className="section-title" {...reveal}>
            Fair questions
          </motion.h2>
          <motion.div className={styles.sideBottom} {...reveal}>
            <p>Still wondering about something? Just ask. I don’t bite, I build.</p>
            <LetsTalkButton variant="ink" topic="A question" />
          </motion.div>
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
