import { useState } from 'react'
import { motion } from 'framer-motion'
import { plans, pricingIntro } from '../data/plans.js'
import { reveal } from './helpers.js'
import { useContact } from './ContactContext.jsx'
import LetsTalkButton from './LetsTalkButton.jsx'
import styles from './Pricing.module.css'

const periods = [
  { id: 'monthly', label: 'Monthly' },
  { id: 'yearly', label: 'Yearly', note: '2 months free' },
]

// 1790 → "1,790", 82.5 → "82.50"
const money = (n) => (Number.isInteger(n) ? n.toLocaleString('en-US') : n.toFixed(2))

function Plan({ plan, period, index }) {
  const yearly = period === 'yearly'
  const save = plan.monthly * 12 - plan.yearly

  return (
    <motion.li
      className={`${styles.plan} ${plan.highlight ? styles.hot : ''}`}
      {...reveal}
      transition={{ ...reveal.transition, delay: index * 0.08 }}
    >
      {plan.highlight && <span className={styles.badge}>{plan.highlight}</span>}
      <div className={styles.nameRow}>
        <h3 className={styles.name}>{plan.name}</h3>
        {yearly && <span className={styles.save}>Save ${money(save)}</span>}
      </div>
      <p className={styles.price}>
        ${money(yearly ? plan.yearlyPerMonth : plan.monthly)}
        <span className={styles.mo}>/mo</span>
        <span className={styles.per}>{yearly ? `$${money(plan.yearly)} billed once a year` : 'billed monthly'}</span>
      </p>
      <p className={styles.pitch}>{plan.pitch}</p>
      <ul className={styles.features}>
        {plan.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <LetsTalkButton topic={`${plan.name} plan`} variant={plan.highlight ? 'tangerine' : 'outline'} className={styles.btn}>
        {plan.button}
      </LetsTalkButton>
    </motion.li>
  )
}

export default function Pricing() {
  const [period, setPeriod] = useState('monthly')
  const { open } = useContact()

  return (
    <section className={`section ${styles.pricing}`} id="pricing" aria-labelledby="pricing-title">
      <div className="container">
        <motion.h2 id="pricing-title" className="section-title" {...reveal}>
          {pricingIntro.heading.map((line, i) => (
            <span key={line} className={styles.headLine}>
              {line.replace(/\.$/, '')}
              <span className={styles.accent}>.</span>
              {i < pricingIntro.heading.length - 1 && ' '}
            </span>
          ))}
        </motion.h2>
        <motion.p className={styles.note} {...reveal}>
          {pricingIntro.line}
        </motion.p>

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
          Showing {period} prices
        </p>

        <ul className={styles.grid}>
          {plans.map((plan, i) => (
            <Plan key={plan.name} plan={plan} period={period} index={i} />
          ))}
        </ul>

        <p className={styles.oneTime}>
          {pricingIntro.oneTime}{' '}
          <button type="button" className={styles.askLink} onClick={() => open('One time build')} aria-haspopup="dialog">
            {pricingIntro.oneTimeButton}
          </button>
        </p>
      </div>
    </section>
  )
}
