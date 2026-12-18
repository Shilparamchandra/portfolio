import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { profile } from '../data.js'
import { ease, Star } from './Reveal.jsx'
import { InstagramIcon, LinkedInIcon, MailIcon, PinIcon } from './Icons.jsx'

export default function Hero({ ready }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '-40%'])
  const figureY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const scriptX = useTransform(scrollYProgress, [0, 1], ['0%', '-12%'])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  // Intro choreography: the two-line title plays on its own first; everything else
  // starts once the last letter has landed (AFTER, relative delays below).
  const LINES = ['LEAD DESIGNER', 'WITH MARKETING EXECUTIVE']
  const L_STAGGER = 0.028
  const L_DUR = 0.9
  const L_COUNT = LINES.join('').length
  const AFTER = 0.1 + (L_COUNT - 1) * L_STAGGER + L_DUR // ≈ 2s

  const a = (delay, extra = {}) => ({
    initial: { opacity: 0, y: 40, ...extra.from },
    animate: ready ? { opacity: 1, y: 0, ...extra.to } : undefined,
    transition: { duration: 1.1, ease, delay },
  })

  return (
    <section className="hero" id="top" ref={ref}>
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-blob hero-blob-1" />
        <div className="hero-blob hero-blob-2" />
        <div className="hero-grid" />
      </div>

      <motion.p className="hero-tagline" {...a(AFTER + 0.2)}>
        {profile.tagline}
      </motion.p>

      <motion.div className="hero-meta-right" {...a(AFTER + 0.3)}>
        <span>Currently</span>
        Lead Designer at Eatrepeat
      </motion.div>

      <motion.h1 className="hero-title" style={{ y: titleY }} aria-label="Lead Designer with Marketing Executive">
        {LINES.map((line, li) => {
          const offset = LINES.slice(0, li).join('').length
          return (
            <span className={`hero-title-line hero-title-line-${li + 1}`} key={li}>
              {line.split('').map((c, i) => (
                <span className="mask" key={i} aria-hidden="true">
                  <motion.span
                    className="mask-inner"
                    initial={{ y: '110%' }}
                    animate={ready ? { y: '0%' } : undefined}
                    transition={{ duration: L_DUR, ease, delay: 0.1 + (offset + i) * L_STAGGER }}
                  >
                    {c === ' ' ? '\u00A0' : c}
                  </motion.span>
                </span>
              ))}
              {li === 0 && (
                <motion.span
                  className="hero-star"
                  initial={{ scale: 0, rotate: -90 }}
                  animate={ready ? { scale: 1, rotate: 0 } : undefined}
                  transition={{ duration: 0.8, ease, delay: AFTER - 0.8 }}
                >
                  <Star className="spin" />
                </motion.span>
              )}
            </span>
          )
        })}
      </motion.h1>

      <motion.div className="hero-figure" style={{ y: figureY }}>
        <motion.div
          className="hero-arch"
          initial={{ scaleY: 0 }}
          animate={ready ? { scaleY: 1 } : undefined}
          transition={{ duration: 1.2, ease, delay: AFTER }}
        />
        <div className="hero-stand">
          <motion.div
            className="hero-shadow"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : undefined}
            transition={{ duration: 1, ease, delay: AFTER + 0.9 }}
          >
            <span className="hero-shadow-soft" />
            <span className="hero-shadow-contact hero-shadow-front" />
            <span className="hero-shadow-contact hero-shadow-back" />
          </motion.div>
          <motion.img
            className="hero-media"
            src="/img/hero.webp"
            alt="Shilpa Ramachandra, Lead Designer"
            draggable="false"
            initial={{ opacity: 0, y: 80, scale: 1.04 }}
            animate={ready ? { opacity: 1, y: 0, scale: 1 } : undefined}
            transition={{ duration: 1.3, ease, delay: AFTER + 0.15 }}
          />
        </div>
      </motion.div>

      <motion.div className="hero-script" style={{ x: scriptX }}>
        <motion.span
          initial={{ clipPath: 'inset(0 100% 0 0)' }}
          animate={ready ? { clipPath: 'inset(0 0% 0 0)' } : undefined}
          transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1], delay: AFTER + 0.6 }}
        >
          Marketing &amp; Branding
        </motion.span>
      </motion.div>

      <motion.div className="hero-bottom" style={{ opacity: fade }}>
        <motion.div className="hero-loc" {...a(AFTER + 0.9)}>
          <PinIcon width={16} height={16} /> {profile.location}
        </motion.div>
        <motion.div className="hero-socials" {...a(AFTER + 1)}>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
          <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
            <InstagramIcon />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <MailIcon />
          </a>
        </motion.div>
      </motion.div>

      <motion.div className="scroll-cue" {...a(AFTER + 1.2)} aria-hidden="true">
        <span />
        Scroll
      </motion.div>
    </section>
  )
}
