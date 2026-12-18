import { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { brands } from '../data.js'
import { ease, Reveal, SectionTag, SplitHeading, Star } from './Reveal.jsx'

/**
 * Keeps the card closest to the strip's centre lit while the strip scrolls.
 * Runs on rAF and flips the class directly on the DOM (no React re-render per frame).
 */
function useCenterSpotlight(stripRef, active) {
  useEffect(() => {
    const strip = stripRef.current
    if (!strip || !active) return
    const cells = [...strip.querySelectorAll('.brand-cell')]
    let current = null
    let raf
    const tick = () => {
      const box = strip.getBoundingClientRect()
      const mid = box.left + box.width / 2
      let best = null
      let bestD = Infinity
      for (const el of cells) {
        const r = el.getBoundingClientRect()
        const d = Math.abs((r.left + r.right) / 2 - mid)
        if (d < bestD) {
          bestD = d
          best = el
        }
      }
      if (best !== current) {
        current?.classList.remove('is-lit')
        best?.classList.add('is-lit')
        current = best
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      current?.classList.remove('is-lit')
    }
  }, [stripRef, active])
}

function BrandCard({ brand, hidden }) {
  return (
    <li className="brand-cell" aria-hidden={hidden || undefined}>
      <img
        src={brand.logo}
        alt={hidden ? '' : brand.name}
        decoding="async"
        draggable="false"
        // Optical sizing: wide logos get shorter, tall ones taller, so each carries similar weight.
        style={{ '--k': (Math.min(1.15, 1 / Math.sqrt(brand.ratio)) * (brand.scale ?? 1)).toFixed(3) }}
      />
      <span className="brand-name">{brand.name}</span>
    </li>
  )
}

export default function Brands() {
  const stripRef = useRef(null)
  const inView = useInView(stripRef, { margin: '-10% 0px' })
  useCenterSpotlight(stripRef, inView)

  return (
    <section className="section brands" id="brands">
      <div className="brands-bg" aria-hidden="true" />
      <div className="container">
        <div className="section-head center light">
          <SectionTag>Brands I've worked with</SectionTag>
          <div className="head-row center">
            <SplitHeading text="THE BRANDS" className="display" />
            <Star className="head-star spin" />
          </div>
          <Reveal as="p" className="section-sub" delay={0.1}>
            Restaurants, breweries, lounges and production houses I've designed identities, campaigns and content for.
          </Reveal>
        </div>
      </div>

      <motion.div
        ref={stripRef}
        className="brands-strip"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1, ease }}
      >
        {/* Two identical sets; the track slides by exactly one set for a seamless loop. */}
        <div className="brands-track" style={{ '--brand-count': brands.length }}>
          {[0, 1].map((copy) => (
            <ul className="brands-set" key={copy}>
              {brands.map((b) => (
                <BrandCard key={b.name} brand={b} hidden={copy === 1} />
              ))}
            </ul>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
