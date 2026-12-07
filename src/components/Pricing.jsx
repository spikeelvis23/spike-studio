import { useState } from 'react'
import { motion } from 'framer-motion'
import { MONTHS_FREE, buildTier, customTier, monthlyTier, pricingIntro } from '../data/plans.js'
import { reveal } from './helpers.js'
import LetsTalkButton from './LetsTalkButton.jsx'
import styles from './Pricing.module.css'

// 1790 → "1,790"
const money = (n) => n.toLocaleString('en-US')

const periods = [
  { id: 'monthly', label: 'Monthly' },
  { id: 'yearly', label: 'Buy the full year', note: `${MONTHS_FREE} months free` },
]

// Fade-in delay so the cards arrive one after another
const stagger = (i) => ({ ...reveal, transition: { ...reveal.transition, delay: i * 0.08 } })

// TIER 1: Monthly Website, with its own Monthly / Yearly switch
function MonthlyCard() {
  const [period, setPeriod] = useState('monthly')
  const yearly = period === 'yearly'

  return (
    <motion.li className={`${styles.plan} ${styles.hot}`} {...stagger(0)}>
      <span className={styles.badge}>{monthlyTier.tag}</span>
      <h3 className={styles.name}>{monthlyTier.name}</h3>
      <p className={styles.pitch}>{monthlyTier.pitch}</p>

      <div className={styles.toggle} role="group" aria-label="Billing period">
        {periods.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`${styles.toggleBtn} ${period === p.id ? styles.toggleOn : ''}`}
            aria-pressed={period === p.id}
            onClick={() => setPeriod(p.id)}
          >
            {p.label}
            {p.note && <span className={styles.toggleNote}>{p.note}</span>}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {yearly ? 'Showing full year prices' : 'Showing monthly prices'}
      </p>

      <ul className={styles.options}>
        {monthlyTier.options.map((o) => (
          <li key={o.name} className={styles.option}>
            <div className={styles.optionTop}>
              <span className={styles.optionName}>{o.name}</span>
              <span className={styles.optionPrice}>
                ${money(yearly ? o.monthly * (12 - MONTHS_FREE) : o.monthly)}
                <span className={styles.mo}>{yearly ? '/yr' : '/mo'}</span>
              </span>
            </div>
            <p className={styles.optionPitch}>
              {o.pitch}
              {yearly && <span className={styles.save}>Save ${money(o.monthly * MONTHS_FREE)}</span>}
            </p>
          </li>
        ))}
      </ul>

      <ul className={styles.features}>
        {monthlyTier.includes.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <p className={styles.fine}>{monthlyTier.fine}</p>
      <LetsTalkButton topic={`${monthlyTier.name} (${yearly ? 'full year' : 'monthly'})`} className={styles.btn}>
        {monthlyTier.button}
      </LetsTalkButton>
    </motion.li>
  )
}

// TIER 2: Small Business builds. "From" prices only, never a max.
function BuildCard() {
  return (
    <motion.li className={styles.plan} {...stagger(1)}>
      <h3 className={styles.name}>{buildTier.name}</h3>
      <p className={styles.bigLine}>{buildTier.price}</p>
      <p className={styles.pitch}>{buildTier.pitch}</p>
      <ul className={styles.examples}>
        {buildTier.examples.map((e) => (
          <li key={e.name}>
            <div className={styles.optionTop}>
              <span className={styles.exampleName}>{e.name}</span>
              <span className={styles.from}>from ${money(e.from)}</span>
            </div>
            <span className={styles.detail}>{e.detail}</span>
          </li>
        ))}
      </ul>
      <LetsTalkButton topic={`${buildTier.name} quote`} variant="outline" className={styles.btn}>
        {buildTier.button}
      </LetsTalkButton>
    </motion.li>
  )
}

// TIER 3: Custom / Growth. No price list, only a free consultation.
function CustomCard() {
  return (
    <motion.li className={styles.plan} {...stagger(2)}>
      <h3 className={styles.name}>{customTier.name}</h3>
      <p className={styles.bigLine}>{customTier.range}</p>
      <p className={styles.pitch}>{customTier.pitch}</p>
      <ul className={styles.features}>
        {customTier.points.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <LetsTalkButton topic="Free consultation" variant="ink" className={styles.btn}>
        {customTier.button}
      </LetsTalkButton>
    </motion.li>
  )
}

export default function Pricing() {
  return (
    <section className={`section ${styles.pricing}`} id="pricing" aria-labelledby="pricing-title">
      <div className="container">
        <motion.h2 id="pricing-title" className="section-title" {...reveal}>
          {pricingIntro.heading.map((line, i) => (
            <span key={line} className={styles.headLine}>
              {line}
              {i === pricingIntro.heading.length - 1 && <span className={styles.accent}>.</span>}
            </span>
          ))}
        </motion.h2>
        <motion.p className={styles.note} {...reveal}>
          {pricingIntro.line}
        </motion.p>

        <ul className={styles.grid}>
          <MonthlyCard />
          <BuildCard />
          <CustomCard />
        </ul>
      </div>
    </section>
  )
}
