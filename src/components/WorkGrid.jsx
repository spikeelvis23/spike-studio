import { motion } from 'framer-motion'
import { projects, yourBusinessCard } from '../content.js'
import { reveal } from './helpers.js'
import { useContact } from './ContactContext.jsx'
import { usePreview } from './PreviewContext.jsx'
import { TryLive } from './SitePreview.jsx'
import Shot from './Shot.jsx'
import styles from './WorkGrid.module.css'

function CardBody({ project, children }) {
  return (
    <>
      <div className={styles.thumb}>
        <Shot file={project.desktop} name={project.name} color={project.color} />
        {project.preview && <TryLive project={project} />}
      </div>
      <div className={styles.body}>
        <p className={styles.kind}>
          {project.kind}
          {project.sample && <span className={styles.tag}>Sample concept</span>}
        </p>
        <h3 className={styles.name}>{project.name}</h3>
        <p className={styles.blurb}>{project.blurb}</p>
        {children}
      </div>
    </>
  )
}

// One card. Samples open the preview window, other links open a new tab.
function Card({ project }) {
  const { open } = usePreview()

  if (project.preview) {
    return (
      <article className={`${styles.card} ${styles.live}`}>
        <CardBody project={project}>
          <button type="button" className={styles.ctaBtn} onClick={() => open(project)} aria-haspopup="dialog">
            {project.cta} <span aria-hidden="true">→</span>
          </button>
        </CardBody>
      </article>
    )
  }

  if (project.url) {
    return (
      <a className={styles.card} href={project.url} target="_blank" rel="noopener noreferrer">
        <CardBody project={project}>
          <span className={styles.cta}>
            {project.cta}
            <span className="sr-only"> (opens in a new tab)</span>
            <span aria-hidden="true"> ↗</span>
          </span>
        </CardBody>
      </a>
    )
  }

  return (
    <article className={`${styles.card} ${styles.static}`}>
      <CardBody project={project}>
        <span className={styles.soon}>Link coming soon</span>
      </CardBody>
    </article>
  )
}

export default function WorkGrid() {
  const { open } = useContact()

  return (
    <section className={`section ${styles.wrap}`} aria-labelledby="grid-title">
      <div className="container">
        <motion.h2 id="grid-title" className="section-title" {...reveal}>
          More builds
        </motion.h2>
        <ul className={styles.grid}>
          {projects.map((project, i) => (
            <motion.li key={project.name} {...reveal} transition={{ ...reveal.transition, delay: (i % 3) * 0.08 }}>
              <Card project={project} />
            </motion.li>
          ))}

          <motion.li {...reveal}>
            <button type="button" className={`${styles.card} ${styles.yours}`} onClick={() => open('Free mockup')} aria-haspopup="dialog">
              <div className={styles.yoursMark} aria-hidden="true">
                ?
              </div>
              <div className={styles.body}>
                <p className={styles.kind}>{yourBusinessCard.kind}</p>
                <h3 className={styles.name}>{yourBusinessCard.name}</h3>
                <p className={styles.blurb}>{yourBusinessCard.blurb}</p>
                <span className={styles.cta}>
                  {yourBusinessCard.cta} <span aria-hidden="true">→</span>
                </span>
              </div>
            </button>
          </motion.li>
        </ul>
      </div>
    </section>
  )
}
