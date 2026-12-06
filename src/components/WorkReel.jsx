import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { projects } from '../content.js'
import { reveal } from './helpers.js'
import { usePreview } from './PreviewContext.jsx'
import { TryLive } from './SitePreview.jsx'
import Shot from './Shot.jsx'
import styles from './WorkReel.module.css'

const spring = { stiffness: 180, damping: 18, mass: 0.6 }

// One project: a laptop with a phone leaning on it. Tilts toward the mouse.
function ReelItem({ project, index }) {
  const reduceMotion = useReducedMotion()
  const { open } = usePreview()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [9, -9]), spring)
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), spring)
  const phoneX = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), spring)

  const handleMove = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - box.left) / box.width - 0.5)
    y.set((event.clientY - box.top) / box.height - 0.5)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  const flip = index % 2 === 1

  return (
    <motion.li className={`${styles.item} ${flip ? styles.flip : ''}`} {...reveal}>
      <div className={styles.link} onPointerMove={handleMove} onPointerLeave={reset} onBlur={reset}>
        <div className={styles.stage}>
          {project.preview && <TryLive project={project} className={styles.try} />}
          <motion.div
            className={styles.devices}
            style={reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
          >
            <div className={styles.laptop}>
              <div className={styles.laptopScreen}>
                <Shot file={project.desktop} name={project.name} color={project.color} />
              </div>
              <div className={styles.laptopBase} />
            </div>
            <motion.div className={styles.phone} style={reduceMotion ? undefined : { x: phoneX }}>
              <div className={styles.phoneScreen}>
                <Shot file={project.phone} name={project.name} color={project.color} />
              </div>
            </motion.div>
          </motion.div>
        </div>

        <div className={styles.caption}>
          <span className={styles.num} aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div>
            <p className={styles.kind}>
              {project.kind}
              {project.sample && <span className={styles.tag}>Sample concept</span>}
            </p>
            <h3 className={styles.name}>{project.name}</h3>
            <p className={styles.blurb}>{project.blurb}</p>
            {project.preview ? (
              <button type="button" className={styles.cta} onClick={() => open(project)} aria-haspopup="dialog">
                {project.cta} <span aria-hidden="true">→</span>
              </button>
            ) : (
              <a className={styles.cta} href={project.url} target="_blank" rel="noopener noreferrer">
                {project.cta}
                <span className="sr-only"> (opens in a new tab)</span>
                <span aria-hidden="true"> ↗</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.li>
  )
}

export default function WorkReel() {
  const reel = projects.filter((p) => p.reel && p.url)
  return (
    <section className={`section ${styles.reel}`} id="work" aria-labelledby="work-title">
      <div className="container">
        <motion.h2 id="work-title" className="section-title" {...reveal}>
          The work<span className={styles.accent}>.</span>
        </motion.h2>
        <motion.p className={styles.intro} {...reveal}>
          Every build starts with a free mockup made for your business. Here are a few I made for fun. Go ahead, click around.
        </motion.p>
        <ol className={styles.list}>
          {reel.map((project, i) => (
            <ReelItem key={project.name} project={project} index={i} />
          ))}
        </ol>
      </div>
    </section>
  )
}
