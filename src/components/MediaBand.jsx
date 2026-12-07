import { motion } from 'framer-motion'
import { mediaBand } from '../content.js'
import { reveal } from './helpers.js'
import styles from './MediaBand.module.css'

// "Powered by 23 Ventures Media" band. The button opens the Media Mixer in a new tab.
export default function MediaBand() {
  return (
    <section className={styles.band} aria-labelledby="media-title">
      <motion.div className={`container ${styles.inner}`} {...reveal}>
        <span className={styles.mark} aria-hidden="true">
          23
        </span>
        <div className={styles.text}>
          <p className={styles.kicker}>{mediaBand.kicker}</p>
          <h2 id="media-title" className={styles.title}>
            {mediaBand.heading}
          </h2>
          <p className={styles.line}>{mediaBand.line}</p>
        </div>
        <a className={styles.btn} href={mediaBand.url} target="_blank" rel="noopener noreferrer">
          {mediaBand.button}
          <span className="sr-only"> (opens in a new tab)</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </motion.div>
    </section>
  )
}
