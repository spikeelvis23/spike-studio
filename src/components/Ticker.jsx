import { ticker } from '../content.js'
import styles from './Ticker.module.css'

function Row({ hidden }) {
  return (
    <ul className={styles.row} aria-hidden={hidden || undefined}>
      {ticker.map((item) => (
        <li key={item} className={styles.item}>
          {item}
          <span className={styles.dot} aria-hidden="true">•</span>
        </li>
      ))}
    </ul>
  )
}

// The scrolling band. The words repeat so the loop looks seamless.
export default function Ticker() {
  return (
    <section className={styles.band} aria-label={ticker.join(', ')}>
      <div className={styles.track}>
        <Row />
        <Row hidden />
        <Row hidden />
        <Row hidden />
      </div>
    </section>
  )
}
