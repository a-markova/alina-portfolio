'use client'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import styles from './GaudyFrame.module.css'

/* ── seasonal decor ── */

// Thanksgiving is the fourth Thursday of November; winter starts the day after.
const thanksgiving = year => {
  const firstDay = new Date(year, 10, 1).getDay()
  return 1 + ((4 - firstDay + 7) % 7) + 21
}
const seasonFor = date => {
  const m = date.getMonth()
  if (m === 10) return date.getDate() > thanksgiving(date.getFullYear()) ? 'winter' : 'fall'
  return m >= 2 && m <= 4 ? 'spring' : m >= 5 && m <= 7 ? 'summer' : m >= 8 && m <= 9 ? 'fall' : 'winter'
}
// From the day after Thanksgiving through December 31 the frames go red with bows.
const isHoliday = date => seasonFor(date) === 'winter' && date.getMonth() >= 10
const PARTICLES = {
  fall:   { cls: styles.leaf,   colors: ['#c4512a', '#d98a2b', '#8a3a1a'] },
  winter: { cls: styles.flake,  colors: ['#fff'] },
  spring: { cls: styles.petalP, colors: ['#f4b6c6', '#fbd3dd', '#e58aa0'] },
}

function Snowflake({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <g stroke="#fff" strokeWidth="1.8" strokeLinecap="round" fill="none">
        {[0, 60, 120].map(a => <path key={a} d="M12 2 V22" transform={`rotate(${a} 12 12)`} />)}
        {[0, 60, 120, 180, 240, 300].map(a => <path key={a} d="M9 5 L12 7.5 L15 5" transform={`rotate(${a} 12 12)`} />)}
      </g>
    </svg>
  )
}

function Snowman() {
  return (
    <svg className={styles.snowman} viewBox="0 0 44 64" aria-hidden="true">
      <ellipse cx="22" cy="62" rx="16" ry="2" fill="#dfe7f0" />
      <circle cx="22" cy="49" r="13" fill="#fff" stroke="#d3dde8" />
      <circle cx="22" cy="30" r="9.5" fill="#fff" stroke="#d3dde8" />
      <circle cx="22" cy="15" r="7.5" fill="#fff" stroke="#d3dde8" />
      <path d="M13 28 L4 22 M31 28 L40 21 M6 23 L3 20 M38 22 L41 18" stroke="#6b4a2e" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="15" y="20.5" width="14" height="4" rx="2" fill="#c0392b" />
      <path d="M25 23 L27 33 L23 33 Z" fill="#c0392b" />
      <path d="M26 26 L26.6 30 M24.6 26 L25 30" stroke="#f4d7d2" strokeWidth=".8" />
      <circle cx="19.5" cy="13.5" r="1" fill="#2b2118" /><circle cx="24.5" cy="13.5" r="1" fill="#2b2118" />
      <path d="M22 15.5 L28 17 L22 17.4 Z" fill="#e8832a" />
      <circle cx="22" cy="28" r="1" fill="#2b2118" /><circle cx="22" cy="32" r="1" fill="#2b2118" />
      <rect x="15" y="7" width="14" height="2.4" rx="1" fill="#2b2118" />
      <rect x="17.5" y="1" width="9" height="6.5" rx="1" fill="#2b2118" />
      <rect x="17.5" y="5" width="9" height="1.6" fill="#c0392b" />
    </svg>
  )
}

function Scarf() {
  return (
    <svg className={styles.scarf} viewBox="0 0 40 70" aria-hidden="true">
      <path d="M2 8 Q20 0 38 8 L36 16 Q20 9 4 16 Z" fill="#2f6b45" />
      <path d="M8 13 Q12 38 9 60 L18 61 Q20 38 16 12 Z" fill="#2f6b45" />
      <path d="M17 12 Q24 34 25 54 L33 52 Q31 31 24 11 Z" fill="#25563a" />
      <path d="M8.6 24 L16.9 23 M9 34 L17.4 33 M9 44 L17.6 43 M19.5 22 L26.5 20.5 M21.5 32 L28.6 30.5 M23 42 L30.6 40.5" stroke="#f5efe6" strokeWidth="2.2" />
      <path d="M9.5 60 V66 M12 61 V67 M14.5 61 V67 M17 61 V66 M25.5 54 L26 60 M28 53.5 L28.8 59.5 M30.5 53 L31.5 59 M33 52.5 L34 58" stroke="#2f6b45" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

function Bow() {
  return (
    <svg className={styles.bow} viewBox="0 0 60 44" aria-hidden="true">
      <path d="M27 20 Q20 30 15 43 L21 41 L23 44 Q26 32 30 22 Z" fill="#b01e26" />
      <path d="M33 20 Q40 30 45 43 L39 41 L37 44 Q34 32 30 22 Z" fill="#9a1820" />
      <path d="M30 18 Q16 2 5 6 Q-1 9 4 17 Q12 26 30 21 Z" fill="#d8303a" stroke="#e8c15a" strokeWidth="1.2" />
      <path d="M30 18 Q44 2 55 6 Q61 9 56 17 Q48 26 30 21 Z" fill="#c9262f" stroke="#e8c15a" strokeWidth="1.2" />
      <path d="M28 18 Q17 9 9 10 M32 18 Q43 9 51 10" stroke="#8f141b" strokeWidth="1.2" fill="none" opacity=".6" />
      <rect x="25" y="14" width="10" height="10" rx="3" fill="#b01e26" stroke="#e8c15a" strokeWidth="1.2" />
    </svg>
  )
}

function SeasonDecor({ season, holiday }) {
  const p = PARTICLES[season]
  return <>
    {season === 'winter' && <>
      <svg className={styles.snowcap} viewBox="0 0 160 30" preserveAspectRatio="none" aria-hidden="true">
        <path d="M2 24 Q6 10 22 12 Q34 2 52 9 Q66 0 82 8 Q98 1 112 9 Q128 3 140 12 Q156 10 158 24 Q150 30 140 25 Q130 31 118 26 Q100 32 84 26 Q66 32 50 26 Q34 31 22 26 Q10 31 2 24 Z" fill="#fff" stroke="#dfe7f0" />
      </svg>
      {holiday && <Bow />}
      <Scarf />
      <Snowman />
      {[0, 1].map(k => <Snowflake key={k} className={`${styles.starFlake} ${styles['sf' + k]}`} />)}
    </>}
    {season === 'spring' && [0, 1, 2].map(k => (
      <svg key={k} className={`${styles.blossom} ${styles['b' + k]}`} viewBox="0 0 40 40" aria-hidden="true">
        {[0, 72, 144, 216, 288].map(a => <ellipse key={a} cx="20" cy="11" rx="6" ry="9" fill="#f7c3d0" stroke="#e58aa0" transform={`rotate(${a} 20 20)`} />)}
        <circle cx="20" cy="20" r="4" fill="#f2c94c" />
      </svg>
    ))}
    {season === 'fall' && (
      <svg className={styles.pumpkin} viewBox="0 0 60 46" aria-hidden="true">
        <path d="M30 10 Q31 3 36 1" stroke="#4a6b2a" strokeWidth="3" fill="none" strokeLinecap="round" />
        <ellipse cx="18" cy="28" rx="13" ry="16" fill="#d9731e" /><ellipse cx="42" cy="28" rx="13" ry="16" fill="#d9731e" />
        <ellipse cx="30" cy="28" rx="13" ry="17" fill="#ec8a2c" />
        <path d="M30 12 V44 M20 13 Q16 28 20 43 M40 13 Q44 28 40 43" stroke="#b85a14" strokeWidth="1.2" fill="none" />
      </svg>
    )}
    {season === 'summer' && (
      <div className={styles.beePath} aria-hidden="true">
        <svg className={styles.bee} viewBox="0 0 30 20">
          <ellipse cx="11" cy="6" rx="5" ry="4" fill="#e6f2ff" opacity=".85" /><ellipse cx="17" cy="5" rx="5" ry="4" fill="#e6f2ff" opacity=".85" />
          <ellipse cx="15" cy="12" rx="9" ry="6" fill="#f2c94c" />
          <path d="M12 6.5 v11 M17 6 v12" stroke="#2b2118" strokeWidth="2.4" />
          <circle cx="23" cy="11" r="1" fill="#2b2118" />
        </svg>
      </div>
    )}
    {p && [0, 1, 2, 3].map(i => (
      <span key={i} className={`${styles.particle} ${p.cls}`} aria-hidden="true"
        style={{ left: `${10 + i * 24}%`, animationDelay: `${i * 1.7}s`, animationDuration: `${6 + (i % 3)}s`, background: p.colors[i % p.colors.length] }} />
    ))}
    {season === 'winter' && [0, 1, 2].map(i => (
      <span key={`f${i}`} className={`${styles.particle} ${styles.fallingFlake}`} aria-hidden="true"
        style={{ left: `${22 + i * 26}%`, animationDelay: `${0.8 + i * 2.1}s`, animationDuration: `${8 + i}s` }}>
        <Snowflake />
      </span>
    ))}
  </>
}

/* ── lightbox ── */

function Lightbox({ src, alt, caption, variant, medium, year, note, sold, onClose }) {
  const closeRef = useRef()
  useEffect(() => {
    closeRef.current?.focus()
    const onKey = e => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  const meta = [medium, year].filter(Boolean).join(' · ')

  return createPortal(
    <div className={styles.lightbox} onClick={onClose} role="dialog" aria-modal="true" aria-label={caption || alt}>
      <div className={styles.lbInner} onClick={e => e.stopPropagation()}>
        <div className={`${styles.palette} ${styles.lbFrame}`} data-variant={variant}>
          <figure className={styles.frame}>
            <div className={styles.mat}><img src={src} alt={alt} className={styles.img} /></div>
            {caption && <figcaption className={styles.plaque}>{caption}</figcaption>}
          </figure>
        </div>
        <div className={styles.lbText}>
          {caption && <h3>{caption}</h3>}
          {meta && <p className={styles.lbMeta}>{meta}</p>}
          {sold && <span className={styles.lbSold}>sold!</span>}
          {note && <p>{note}</p>}
          <button ref={closeRef} className={styles.lbClose} onClick={onClose}>hang it back ✕</button>
        </div>
      </div>
    </div>,
    document.body,
  )
}

/**
 * A real painting hung in the page margin in a simple frame with a cream mat.
 * Click to take it off the wall; it dresses up for the season and gets knocked
 * crooked when the cats run past.
 *
 * variant: 'gold' | 'silver' | 'shabby' (whitewashed) | 'pink' | 'oval' (gold cameo)
 * sold: crosses out the price and slaps a red gallery dot on the frame
 * medium / year / note: optional details shown when the painting is enlarged
 * side: 'left' | 'right' — which page margin it hangs in; pass null and a
 *   `style` with your own left/right to position it against a container instead
 */
export default function GaudyFrame({
  src, alt, caption, price, variant = 'gold', side = 'right', top = '60px', tilt = 0, sold = false,
  medium, year, note, style,
}) {
  const ref = useRef()
  const [open, setOpen] = useState(false)
  const [knock, setKnock] = useState(0)
  const [season, setSeason] = useState(null)
  const [holiday, setHoliday] = useState(false)

  // seasonal decor follows the visitor's date
  useEffect(() => {
    const today = new Date()
    setSeason(seasonFor(today))
    setHoliday(isHoliday(today))
  }, [])

  // the cats (type "meow") bump any frame that's on screen as they run past
  useEffect(() => {
    const timers = []
    const onRun = ({ detail }) => {
      const r = ref.current?.getBoundingClientRect()
      if (!r || r.width === 0 || r.bottom < 0 || r.top > window.innerHeight) return
      const cx = r.left + r.width / 2
      const at = detail.duration * (cx + detail.start) / (window.innerWidth + detail.start + detail.end)
      timers.push(setTimeout(() => setKnock((Math.random() < 0.5 ? -1 : 1) * (6 + Math.random() * 5)), at))
    }
    window.addEventListener('cats:run', onRun)
    return () => { window.removeEventListener('cats:run', onRun); timers.forEach(clearTimeout) }
  }, [])

  const activate = () => (knock ? setKnock(0) : setOpen(true))

  return (
    <div
      className={`${styles.hang} ${styles.palette} ${side ? styles[side] : ''} ${knock ? styles.crooked : ''}`}
      data-variant={variant}
      data-holiday={holiday || undefined}
      style={{ top, '--tilt': `${tilt}deg`, ...style }}
    >
      <div className={styles.tilt} style={{ transform: `rotate(${knock}deg)` }}>
        <div
          className={styles.swing}
          role="button"
          tabIndex={0}
          aria-label={knock ? `Straighten ${caption || alt}` : `Enlarge ${caption || alt}`}
          onClick={activate}
          onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), activate())}
        >
          <span className={styles.nail} aria-hidden="true" />
          <svg className={styles.wire} viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">
            <polyline points="14,30 50,1 86,30" />
          </svg>

          <figure ref={ref} className={styles.frame}>
            <div className={styles.mat}>
              <img src={src} alt={alt} className={styles.img} />
            </div>

            {season && <SeasonDecor season={season} holiday={holiday} />}
            {caption && <figcaption className={styles.plaque}>{caption}</figcaption>}
            {sold && <span className={styles.soldDot} title="sold!" aria-label="sold" />}
            {(price || sold) && (
              <span className={styles.tag}>
                {sold ? <><s className={styles.struck}>{price}</s> SOLD!</> : price}
              </span>
            )}
          </figure>
        </div>
      </div>

      {open && (
        <Lightbox src={src} alt={alt} caption={caption} variant={variant} medium={medium} year={year}
          note={note} sold={sold} onClose={() => setOpen(false)} />
      )}
    </div>
  )
}
