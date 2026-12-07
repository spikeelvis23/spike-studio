import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ease } from './helpers.js'
import { usePreview } from './PreviewContext.jsx'
import styles from './SitePreview.module.css'

const devices = [
  { id: 'desktop', label: 'Desktop' },
  { id: 'phone', label: 'Phone' },
]

// "Try it live" label that sits on top of a screenshot and opens the preview.
// Shows on mouse hover and on keyboard focus.
export function TryLive({ project, className = '' }) {
  const { open } = usePreview()
  return (
    <button
      type="button"
      className={`${styles.tryLive} ${className}`}
      onClick={() => open(project)}
      aria-haspopup="dialog"
      aria-label={`Try ${project.name} live`}
    >
      <span className={styles.tryPill}>Try it live</span>
    </button>
  )
}

// The pop-up window that shows a sample site in an iframe.
// Esc or clicking the dark backdrop closes it. Tab stays inside it while it's open.
export default function SitePreview() {
  const { project, close } = usePreview()
  const [device, setDevice] = useState('desktop')
  // Which site has finished loading. Loading = the open site isn't that one yet.
  const [loadedUrl, setLoadedUrl] = useState('')
  const panel = useRef(null)
  const closeBtn = useRef(null)
  const isOpen = Boolean(project)
  const loading = isOpen && loadedUrl !== project.preview

  useEffect(() => {
    if (!isOpen) return undefined
    setDevice('desktop')
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()

    const onKey = (event) => {
      if (event.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
      setLoadedUrl('') // next time it opens, show "Loading" again
    }
  }, [isOpen, close])

  // Safety net: on a slow connection, hide "Loading" after 6 seconds anyway.
  useEffect(() => {
    if (!loading) return undefined
    const timer = setTimeout(() => setLoadedUrl(project.preview), 6000)
    return () => clearTimeout(timer)
  }, [loading, project])

  // Esc should still close it when you're clicking around inside the sample site.
  const handleFrameLoad = (event) => {
    setLoadedUrl(project.preview)
    try {
      event.currentTarget.contentWindow.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') close()
      })
    } catch {
      // A site from another domain won't let us listen. The close button still works.
    }
  }

  // Focus trap: invisible stops at each end send Tab back around.
  const focusables = () => [...(panel.current?.querySelectorAll('button, a[href], iframe') ?? [])]
  const wrapToFirst = () => focusables()[0]?.focus()
  const wrapToLast = () => focusables().at(-1)?.focus()

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.backdrop}
          onClick={(e) => {
            if (e.target === e.currentTarget) close()
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease }}
        >
          <span tabIndex={0} onFocus={wrapToLast} className={styles.sentinel} />
          <motion.div
            ref={panel}
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="preview-title"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.4, ease }}
          >
            <div className={styles.bar}>
              <div className={styles.titleWrap}>
                <p className={styles.kind}>Live sample</p>
                <h2 id="preview-title" className={styles.title}>
                  {project.name}
                </h2>
              </div>

              <div className={styles.toggle} role="group" aria-label="Preview size">
                {devices.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    className={`${styles.toggleBtn} ${device === d.id ? styles.toggleOn : ''}`}
                    aria-pressed={device === d.id}
                    onClick={() => setDevice(d.id)}
                  >
                    {d.label}
                  </button>
                ))}
              </div>

              <div className={styles.actions}>
                <a className={styles.newTab} href={project.url} target="_blank" rel="noopener noreferrer">
                  Open in new tab
                  <span className="sr-only"> (opens in a new tab)</span>
                  <span aria-hidden="true"> ↗</span>
                </a>
                <button type="button" ref={closeBtn} className={styles.close} onClick={close}>
                  <span>Close</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            </div>

            <div className={styles.stage}>
              <div className={`${styles.frameWrap} ${device === 'phone' ? styles.phone : ''}`}>
                {loading && (
                  <div className={styles.loading} role="status">
                    <span className={styles.spinner} aria-hidden="true" />
                    Loading the live site…
                  </div>
                )}
                <iframe
                  key={project.preview}
                  className={styles.frame}
                  src={project.preview}
                  title={`${project.name}, live sample site`}
                  onLoad={handleFrameLoad}
                />
              </div>
            </div>
          </motion.div>
          <span tabIndex={0} onFocus={wrapToFirst} className={styles.sentinel} />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
