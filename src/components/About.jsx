import { useState } from 'react'
import { motion } from 'framer-motion'
import { about } from '../content.js'
import { asset, reveal } from './helpers.js'
import styles from './About.module.css'

export default function About() {
  const [photoWorks, setPhotoWorks] = useState(true)

  return (
    <section className={`section ${styles.about}`} id="about" aria-labelledby="about-title">
      <div className={`container ${styles.grid}`}>
        <motion.div className={styles.photoWrap} {...reveal}>
          {photoWorks ? (
            <img
              className={styles.photo}
              src={asset(about.photo)}
              alt="Spike Kirumira, web developer in Eugene, Oregon"
              width="600"
              height="750"
              loading="lazy"
              onError={() => setPhotoWorks(false)}
            />
          ) : (
            // Shows until spike.jpg is added to /public
            <div className={styles.placeholder} role="img" aria-label="Photo of Spike coming soon">
              SK
            </div>
          )}
          <span className={styles.sticker} aria-hidden="true">
            Eugene, OR
          </span>
        </motion.div>

        <div className={styles.text}>
          <motion.h2 id="about-title" className="section-title" {...reveal}>
            {about.heading}
          </motion.h2>
          <ol className={styles.lines}>
            {about.lines.map((line, i) => (
              <motion.li key={line} {...reveal} transition={{ ...reveal.transition, delay: 0.1 * (i + 1) }}>
                {line}
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
