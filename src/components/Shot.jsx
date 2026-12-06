import { useState } from 'react'
import { asset } from './helpers.js'
import styles from './Shot.module.css'

// A screenshot from /public/work/. If the file isn't there yet,
// it shows a colored placeholder with the project name instead.
export default function Shot({ file, name, color, className = '' }) {
  const [works, setWorks] = useState(Boolean(file))

  if (!works) {
    return (
      <div className={`${styles.placeholder} ${className}`} style={{ '--c': color }} aria-hidden="true">
        <span>{name}</span>
      </div>
    )
  }

  return (
    <img
      className={`${styles.img} ${className}`}
      src={asset(`work/${file}`)}
      alt=""
      loading="lazy"
      decoding="async"
      onError={() => setWorks(false)}
    />
  )
}
