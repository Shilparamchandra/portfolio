import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { websites } from '../data.js'
import { ease, Reveal, SectionTag, SplitHeading, Star } from './Reveal.jsx'
import { ArrowIcon } from './Icons.jsx'

function SitePreview({ site }) {
  const videoRef = useRef(null)

  // Only stream/play the hero video while the card is on screen.
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {})
      else v.pause()
    }, { threshold: 0.2 })
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <div className="browser-view" role="img" aria-label={`${site.name} home page`}>
      <div className="browser-page">
        <img src={site.image} alt="" loading="lazy" draggable="false" />
        {site.heroVideo && (
          <div className="browser-hero" style={{ height: `${site.heroHeight * 100}%` }}>
            <video ref={videoRef} src={site.heroVideo} muted loop playsInline preload="none" />
            <img src={site.heroOverlay} alt="" loading="lazy" draggable="false" />
          </div>
        )}
      </div>
    </div>
  )
}

export default function Websites() {
  return (
    <section className="section websites" id="websites">
      <div className="container">
        <div className="section-head">
          <SectionTag>Case study · Web</SectionTag>
          <div className="head-row">
            <SplitHeading text="WEBSITES" className="display" />
            <Star className="head-star spin" />
          </div>
          <Reveal as="p" className="section-sub" delay={0.1}>
            Brand websites I've shaped creative direction for. Each card previews the live home page.
          </Reveal>
        </div>

        <div className="sites-grid">
          {websites.map((s, i) => (
            <motion.article
              key={s.url}
              className="site-card"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 1, ease, delay: (i % 2) * 0.12 }}
            >
              <a href={s.url} target="_blank" rel="noreferrer" className="browser" aria-label={`Open ${s.name}`}>
                <div className="browser-bar">
                  <span className="browser-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="browser-url">{s.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
                </div>
                <SitePreview site={s} />
              </a>
              <div className="site-info">
                <div>
                  <span className="site-index">0{i + 1}</span>
                  <h3>{s.name}</h3>
                  <p>{s.category}</p>
                </div>
                <a href={s.url} target="_blank" rel="noreferrer" className="btn btn-solid">
                  View Site <ArrowIcon width={16} height={16} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
