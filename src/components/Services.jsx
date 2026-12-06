import { motion } from 'framer-motion'
import { services } from '../content.js'
import { reveal } from './helpers.js'
import styles from './Services.module.css'

export default function Services() {
  return (
    <section className={`section ${styles.services}`} id="services" aria-labelledby="services-title">
      <div className="container">
        <motion.h2 id="services-title" className="section-title" {...reveal}>
          What I build
        </motion.h2>
        <ol className={styles.list}>
          {services.map((s, i) => (
            <motion.li key={s.title} className={styles.row} {...reveal}>
              <span className={styles.num} aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className={styles.title}>{s.title}</h3>
              <p className={styles.text}>{s.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
