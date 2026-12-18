import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { instagram } from '../data.js'
import { Reveal, SectionTag, SplitHeading } from './Reveal.jsx'
import { ArrowIcon, ChevronIcon } from './Icons.jsx'
import IGProfile from './IGProfile.jsx'

const N = instagram.length
const AUTOPLAY_MS = 4200

function wrapOffset(i, active) {
  let d = i - active
  if (d > N / 2) d -= N
  if (d < -N / 2) d += N
  return d
}

function useSpacing() {
  const [w, setW] = useState(typeof window === 'undefined' ? 1200 : window.innerWidth)
  useEffect(() => {
    const r = () => setW(window.innerWidth)
    window.addEventListener('resize', r)
    return () => window.removeEventListener('resize', r)
  }, [])
  // The phone is always drawn at its desktop size (300×620) and scaled as one
  // piece, so the Instagram UI inside looks identical on every screen.
  if (w < 380) return { gap: 120, scale: 0.8 }
  if (w < 560) return { gap: 135, scale: 0.86 }
  if (w < 900) return { gap: 190, scale: 0.94 }
  return { gap: 270, scale: 1 }
}

function Phone({ item, active }) {
  return (
    <div className="phone">
      <div className="phone-btn phone-btn-l1" />
      <div className="phone-btn phone-btn-l2" />
      <div className="phone-btn phone-btn-r" />
      <div className="phone-screen">
        <div className="phone-island" />
        <div className="phone-status">
          <span>9:41</span>
          <span className="phone-status-icons">
            <i />
            <i />
            <b />
          </span>
        </div>
        <IGProfile item={item} active={active} />
        <div className="phone-home" />
      </div>
    </div>
  )
}

export default function InstagramShowcase() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(false)
  const stageRef = useRef(null)
  const { gap, scale } = useSpacing()

  const go = useCallback((d) => setActive((a) => (a + d + N) % N), [])

  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (paused || !inView) return
    const id = setTimeout(() => go(1), AUTOPLAY_MS)
    return () => clearTimeout(id)
  }, [active, paused, inView, go])

  const onKey = (e) => {
    if (e.key === 'ArrowRight') go(1)
    if (e.key === 'ArrowLeft') go(-1)
  }

  const current = instagram[active]

  return (
    <section className="section socials" id="socials">
      <div className="socials-bg" aria-hidden="true" />
      <div className="container">
        <div className="section-head center light">
          <SectionTag>Case study · Social</SectionTag>
          <SplitHeading text="INSTAGRAM FEEDS" className="display" />
          <Reveal as="p" className="section-sub" delay={0.15}>
            Live profiles I design and run content for: restaurants, breweries, lounges, festivals, production houses
            and fashion labels across Bengaluru, Chennai and Dubai. Tap the centre phone to scroll its feed.
          </Reveal>
        </div>
      </div>

      <div
        className="phone-stage"
        ref={stageRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Instagram profiles"
        style={{ '--stage-scale': scale }}
        onKeyDown={onKey}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
      >
        <motion.div
          className="phone-track"
          onPanEnd={(_, info) => {
            if (Math.abs(info.offset.x) > 50 || Math.abs(info.velocity.x) > 400) go(info.offset.x < 0 ? 1 : -1)
          }}
        >
          {instagram.map((item, i) => {
            const off = wrapOffset(i, active)
            const abs = Math.abs(off)
            const isActive = off === 0
            return (
              <motion.div
                key={item.handle}
                className={`phone-slot ${isActive ? 'is-active' : ''}`}
                initial={false}
                animate={{
                  x: off * gap,
                  scale: (isActive ? 1 : 1 - Math.min(abs, 3) * 0.1) * scale,
                  rotateY: off * -18,
                  z: -abs * 120,
                  opacity: abs > 2 ? 0 : 1 - abs * 0.18,
                  filter: isActive ? 'brightness(1) blur(0px)' : `brightness(${1 - abs * 0.12}) blur(${abs > 1 ? 1.5 : 0}px)`,
                }}
                transition={{ type: 'spring', stiffness: 140, damping: 24, mass: 0.9 }}
                style={{ zIndex: 10 - abs, pointerEvents: abs > 2 ? 'none' : 'auto' }}
                onClick={() => !isActive && setActive(i)}
                data-cursor
                aria-hidden={!isActive}
              >
                <Phone item={item} active={isActive} />
              </motion.div>
            )
          })}
        </motion.div>
      </div>

      <div className="container socials-controls">
        <button className="round-btn" onClick={() => go(-1)} aria-label="Previous profile">
          <ChevronIcon dir="left" />
        </button>
        <div className="socials-caption" aria-live="polite">
          <motion.div key={current.handle} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <strong>{current.name}</strong>
            <span>{current.tag}</span>
          </motion.div>
          <div className="dots-nav">
            {instagram.map((it, i) => (
              <button
                key={it.handle}
                className={i === active ? 'is-active' : ''}
                onClick={() => setActive(i)}
                aria-label={`Show ${it.name}`}
              >
                {i === active && !paused && inView && (
                  <motion.span
                    key={active}
                    className="dot-fill"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTOPLAY_MS / 1000, ease: 'linear' }}
                  />
                )}
              </button>
            ))}
          </div>
          <a className="link-arrow" href={`https://www.instagram.com/${current.handle}/`} target="_blank" rel="noreferrer">
            @{current.handle} <ArrowIcon width={16} height={16} />
          </a>
        </div>
        <button className="round-btn" onClick={() => go(1)} aria-label="Next profile">
          <ChevronIcon />
        </button>
      </div>
    </section>
  )
}
