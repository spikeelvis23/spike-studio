import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { hero } from '../content.js'
import { asset, ease } from './helpers.js'
import LetsTalkButton from './LetsTalkButton.jsx'
import styles from './Hero.module.css'

export default function Hero() {
  const reduceMotion = useReducedMotion()
  // If hero-loop.mp4 isn't there yet, hide the video and the gradient shows.
  const [videoWorks, setVideoWorks] = useState(true)
  const showVideo = !reduceMotion && videoWorks

  return (
    <section className={styles.hero} id="top" aria-labelledby="hero-title">
      {showVideo && (
        <video
          className={styles.video}
          src={asset(hero.video)}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          onError={() => setVideoWorks(false)}
        />
      )}
      <div className={styles.shade} aria-hidden="true" />

      <div className={`container ${styles.content}`}>
        <h1 id="hero-title" className={styles.title}>
          {hero.headline.map((line, i) => (
            <span className={styles.lineMask} key={line}>
              <motion.span
                className={styles.line}
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease, delay: 0.1 + i * 0.12 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div
          className={styles.bottom}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.45 }}
        >
          <p className={styles.line2}>{hero.line}</p>
          <div className={styles.actions}>
            <LetsTalkButton size="lg" topic="Free mockup">
              {hero.button}
            </LetsTalkButton>
            <a className={styles.secondary} href="#pricing">
              {hero.secondary}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
