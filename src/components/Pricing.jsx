import { motion } from 'framer-motion'
import { pricing, pricingNote } from '../content.js'
import { reveal } from './helpers.js'
import LetsTalkButton from './LetsTalkButton.jsx'
import styles from './Pricing.module.css'

export default function Pricing() {
  return (
    <section className={`section ${styles.pricing}`} id="pricing" aria-labelledby="pricing-title">
      <div className="container">
        <motion.h2 id="pricing-title" className="section-title" {...reveal}>
          Flat prices<span className={styles.accent}>.</span>
          <br />
          No surprises<span className={styles.accent}>.</span>
        </motion.h2>
        <motion.p className={styles.note} {...reveal}>
          {pricingNote}
        </motion.p>

        <ul className={styles.grid}>
          {pricing.map((plan, i) => (
            <motion.li
              key={plan.name}
              className={`${styles.plan} ${plan.highlight ? styles.hot : ''}`}
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.08 }}
            >
              {plan.highlight && <span className={styles.badge}>{plan.highlight}</span>}
              <h3 className={styles.name}>{plan.name}</h3>
              <p className={styles.price}>
                {plan.price}
                <span className={styles.per}> {plan.per}</span>
              </p>
              <p className={styles.pitch}>{plan.pitch}</p>
              <ul className={styles.features}>
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <LetsTalkButton topic={plan.name} variant={plan.highlight ? 'tangerine' : 'outline'} className={styles.btn} />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
