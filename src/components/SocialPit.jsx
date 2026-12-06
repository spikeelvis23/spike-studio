import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { socialPit, socials } from '../content.js'
import { reveal } from './helpers.js'
import styles from './SocialPit.module.css'

// Lighten (amt > 0) or darken (amt < 0) a hex color
const shade = (hex, amt) => {
  const n = parseInt(hex.slice(1), 16)
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const v = amt > 0 ? c + (255 - c) * amt : c * (1 + amt)
    return Math.round(Math.min(255, Math.max(0, v)))
  })
  return `rgb(${ch.join(',')})`
}

// The social ball pit: balls drop in, bounce, get pushed by the mouse,
// can be dragged and thrown, and open a link card when tapped.
export default function SocialPit() {
  const pitRef = useRef(null)
  const canvasRef = useRef(null)
  const controls = useRef({ drop: () => {}, shake: () => {} })
  const [card, setCard] = useState(null)
  const [copied, setCopied] = useState('')

  useEffect(() => {
    const pit = pitRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let W = 0
    let H = 0
    let R = 44
    let balls = []
    let frame = 0
    let visible = false
    const pointer = { x: -999, y: -999, vx: 0, vy: 0, down: false, held: null, startX: 0, startY: 0, startT: 0, moved: 0 }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = pit.clientWidth
      H = pit.clientHeight
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      R = W < 520 ? 32 : 44
      balls.forEach((b) => {
        b.r = R
        b.x = Math.min(Math.max(b.x, R), W - R)
        b.y = Math.min(b.y, H - R)
      })
      if (!frame) draw()
    }

    const drop = () => {
      balls = socials.map((s, i) => ({
        ...s,
        r: R,
        angle: 0,
        x: R + ((i + 0.5) / socials.length) * (W - 2 * R),
        // Less motion: start resting on the floor instead of falling in
        y: reduce ? H - R - (i % 2) * R * 2 : -R - i * 70,
        vx: reduce ? 0 : (Math.random() - 0.5) * 3,
        vy: 0,
      }))
      start()
    }

    const shake = () => {
      balls.forEach((b) => {
        b.vy -= 12 + Math.random() * 8
        b.vx += (Math.random() - 0.5) * 16
      })
      start()
    }

    controls.current = { drop, shake }

    const ballAt = (x, y) => [...balls].reverse().find((b) => (b.x - x) ** 2 + (b.y - y) ** 2 <= b.r * b.r)

    const local = (e) => {
      const r = canvas.getBoundingClientRect()
      return { x: e.clientX - r.left, y: e.clientY - r.top }
    }

    const onDown = (e) => {
      const p = local(e)
      pointer.down = true
      pointer.x = p.x
      pointer.y = p.y
      pointer.startX = p.x
      pointer.startY = p.y
      pointer.startT = performance.now()
      pointer.moved = 0
      pointer.held = ballAt(p.x, p.y) || null
      if (pointer.held) {
        canvas.setPointerCapture(e.pointerId)
        canvas.classList.add(styles.grabbing)
      }
    }

    const onMove = (e) => {
      const p = local(e)
      pointer.vx = p.x - pointer.x
      pointer.vy = p.y - pointer.y
      pointer.x = p.x
      pointer.y = p.y
      if (pointer.down) pointer.moved = Math.max(pointer.moved, Math.hypot(p.x - pointer.startX, p.y - pointer.startY))
      if (pointer.held) {
        pointer.held.x = p.x
        pointer.held.y = p.y
        pointer.held.vx = pointer.vx
        pointer.held.vy = pointer.vy
      }
    }

    const onUp = (e) => {
      const b = pointer.held
      const quick = performance.now() - pointer.startT < 300 && pointer.moved < 8
      if (b && quick) {
        setCopied('')
        setCard({ name: b.name, url: b.url, email: b.email })
      }
      pointer.down = false
      pointer.held = null
      canvas.classList.remove(styles.grabbing)
      // A finger doesn't hover, so don't leave an invisible "mouse" behind
      if (e.pointerType !== 'mouse') {
        pointer.x = -999
        pointer.y = -999
      }
    }

    const onLeave = () => {
      pointer.x = -999
      pointer.y = -999
    }

    // Phones: only block page scrolling when the finger lands ON a ball.
    // Touches on empty space scroll the page like normal.
    const onTouchStart = (e) => {
      const t = e.touches[0]
      if (!t) return
      const p = local(t)
      if (ballAt(p.x, p.y)) e.preventDefault()
    }
    const onTouchMove = (e) => {
      if (pointer.held) e.preventDefault()
    }

    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointercancel', onUp)
    canvas.addEventListener('pointerleave', onLeave)
    canvas.addEventListener('touchstart', onTouchStart, { passive: false })
    canvas.addEventListener('touchmove', onTouchMove, { passive: false })

    const step = () => {
      const g = 0.45
      const floorBounce = 0.62
      const wallBounce = 0.7
      const air = 0.995
      balls.forEach((b) => {
        if (b === pointer.held) return
        b.vy += g
        b.vx *= air
        b.vy *= air
        // Mouse wave pushes balls away
        if (!pointer.down) {
          const dx = b.x - pointer.x
          const dy = b.y - pointer.y
          const d = Math.hypot(dx, dy)
          const reach = b.r + 30
          if (d < reach && d > 0) {
            const speed = Math.min(Math.hypot(pointer.vx, pointer.vy), 30)
            const push = (1 - d / reach) * (0.6 + speed * 0.12)
            b.vx += (dx / d) * push
            b.vy += (dy / d) * push
          }
        }
        b.x += b.vx
        b.y += b.vy
        b.angle += b.vx / b.r
        if (b.y > H - b.r) {
          b.y = H - b.r
          b.vy *= -floorBounce
          b.vx *= 0.96
          if (Math.abs(b.vy) < 0.8) b.vy = 0
        }
        if (b.x < b.r) {
          b.x = b.r
          b.vx *= -wallBounce
        }
        if (b.x > W - b.r) {
          b.x = W - b.r
          b.vx *= -wallBounce
        }
      })
      // Ball-to-ball bumps
      for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) {
          const a = balls[i]
          const b = balls[j]
          const dx = b.x - a.x
          const dy = b.y - a.y
          const d = Math.hypot(dx, dy)
          const min = a.r + b.r
          if (d > 0 && d < min) {
            const nx = dx / d
            const ny = dy / d
            const overlap = (min - d) / 2
            const aFixed = a === pointer.held
            const bFixed = b === pointer.held
            if (!aFixed) {
              a.x -= nx * overlap * (bFixed ? 2 : 1)
              a.y -= ny * overlap * (bFixed ? 2 : 1)
            }
            if (!bFixed) {
              b.x += nx * overlap * (aFixed ? 2 : 1)
              b.y += ny * overlap * (aFixed ? 2 : 1)
            }
            const rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny
            if (rel < 0) {
              const imp = (-(1 + 0.7) * rel) / 2
              if (!aFixed) {
                a.vx -= imp * nx
                a.vy -= imp * ny
              }
              if (!bFixed) {
                b.vx += imp * nx
                b.vy += imp * ny
              }
            }
          }
        }
      }
    }

    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      // Floor shadows
      balls.forEach((b) => {
        ctx.beginPath()
        ctx.ellipse(b.x, H - 4, b.r * 0.8 * Math.max(0.3, 1 - (H - b.y) / H), 5, 0, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(0,0,0,.18)'
        ctx.fill()
      })
      balls.forEach((b) => {
        const { x, y, r } = b
        // Body: lit from upper left, falling into a deep shadow side
        const body = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x - r * 0.1, y - r * 0.1, r * 1.15)
        body.addColorStop(0, shade(b.color, 0.45))
        body.addColorStop(0.45, b.color)
        body.addColorStop(0.85, shade(b.color, -0.45))
        body.addColorStop(1, shade(b.color, -0.65))
        ctx.beginPath()
        ctx.arc(x, y, r, 0, Math.PI * 2)
        ctx.fillStyle = body
        ctx.fill()

        ctx.save()
        ctx.beginPath()
        ctx.arc(x, y, r, 0, Math.PI * 2)
        ctx.clip()
        // Bounce light from the floor on the lower edge
        const bounce = ctx.createRadialGradient(x + r * 0.2, y + r * 1.25, r * 0.2, x + r * 0.2, y + r * 1.25, r * 0.9)
        bounce.addColorStop(0, 'rgba(255,255,255,.22)')
        bounce.addColorStop(1, 'rgba(255,255,255,0)')
        ctx.fillStyle = bounce
        ctx.fillRect(x - r, y - r, r * 2, r * 2)
        // Label turns as the ball rolls
        ctx.translate(x, y)
        ctx.rotate(b.angle)
        ctx.fillStyle = b.ink || '#fff'
        ctx.globalAlpha = 0.95
        ctx.font = `${b.label.length > 2 ? r * 0.55 : r * 0.7}px "Archivo Black", Impact, sans-serif`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.shadowColor = 'rgba(0,0,0,.35)'
        ctx.shadowBlur = r * 0.12
        ctx.shadowOffsetY = r * 0.04
        ctx.fillText(b.label, 0, 2)
        ctx.restore()

        // Glossy highlight
        const spec = ctx.createRadialGradient(x - r * 0.38, y - r * 0.45, 0, x - r * 0.38, y - r * 0.45, r * 0.42)
        spec.addColorStop(0, 'rgba(255,255,255,.85)')
        spec.addColorStop(0.35, 'rgba(255,255,255,.25)')
        spec.addColorStop(1, 'rgba(255,255,255,0)')
        ctx.beginPath()
        ctx.arc(x, y, r, 0, Math.PI * 2)
        ctx.fillStyle = spec
        ctx.fill()
      })
    }

    const loop = () => {
      step()
      draw()
      frame = visible ? requestAnimationFrame(loop) : 0
    }
    function start() {
      if (visible && !frame) frame = requestAnimationFrame(loop)
      else if (!frame) draw()
    }

    // Pause when the pit is scrolled off screen (saves battery)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
    })
    io.observe(pit)

    const ro = new ResizeObserver(resize)
    ro.observe(pit)
    resize()
    drop()

    // Redraw once the label font has loaded
    document.fonts?.ready.then(() => {
      if (!frame) draw()
    })

    return () => {
      cancelAnimationFrame(frame)
      frame = 0
      io.disconnect()
      ro.disconnect()
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onUp)
      canvas.removeEventListener('pointerleave', onLeave)
      canvas.removeEventListener('touchstart', onTouchStart)
      canvas.removeEventListener('touchmove', onTouchMove)
    }
  }, [])

  // Esc closes the card
  useEffect(() => {
    if (!card) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setCard(null)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [card])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(card.email)
      setCopied('Copied')
    } catch {
      setCopied(card.email)
    }
  }

  return (
    <section className={styles.section} id="social" aria-labelledby="social-title">
      <div className={`container ${styles.top}`}>
        <motion.h2 id="social-title" className="section-title" {...reveal}>
          {socialPit.heading}
        </motion.h2>
        <motion.p className={styles.line} {...reveal}>
          {socialPit.line}
        </motion.p>
        <div className={styles.buttons}>
          <button
            type="button"
            className={styles.btn}
            onClick={() => {
              setCard(null)
              controls.current.drop()
            }}
          >
            Drop them again
          </button>
          <button type="button" className={`${styles.btn} ${styles.ghost}`} onClick={() => controls.current.shake()}>
            Shake the pit
          </button>
        </div>
      </div>

      <div className={styles.pit} ref={pitRef}>
        <canvas
          ref={canvasRef}
          className={styles.canvas}
          role="img"
          aria-label="Bouncing social media balls. The same links are listed below the pit."
        />
        <span className={styles.hint} aria-hidden="true">
          {socialPit.hint}
        </span>

        <div className={styles.card} hidden={!card} role="status" aria-live="polite">
          {card && (
            <>
              <b>{card.url ? `Follow on ${card.name}` : card.email ? card.email : `${card.name}: coming soon`}</b>
              {card.url && (
                <a href={card.url} target="_blank" rel="noopener noreferrer">
                  Open {card.name}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
              {card.email && (
                <>
                  <a href={`mailto:${card.email}`}>Email me</a>
                  <button type="button" className={styles.copy} onClick={copyEmail}>
                    {copied || 'Copy'}
                  </button>
                </>
              )}
              <button type="button" className={styles.close} aria-label="Close" onClick={() => setCard(null)}>
                ×
              </button>
            </>
          )}
        </div>
      </div>

      {/* The same links, for keyboard and screen reader users */}
      <div className={`container ${styles.listWrap}`}>
        <h3 className="sr-only">Social links</h3>
        <ul className={styles.list}>
          {socials.map((s) => (
            <li key={s.name}>
              {s.url ? (
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.name}
                  <span className="sr-only"> (opens in a new tab)</span>
                  <span aria-hidden="true"> ↗</span>
                </a>
              ) : s.email ? (
                <a href={`mailto:${s.email}`}>{s.email}</a>
              ) : (
                <span className={styles.soon}>
                  {s.name} <small>(coming soon)</small>
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
