import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useScroll, useTransform } from 'framer-motion'
import { about } from '../data.js'
import { Reveal, SectionTag, SplitHeading, Star } from './Reveal.jsx'

function Counter({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, value, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, value])
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  )
}

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['8%', '-8%'])

  return (
    <section className="section about" id="about" ref={ref}>
      <div className="container about-grid">
        <div className="about-copy">
          <SectionTag>About me</SectionTag>
          <SplitHeading text="WHO AM I" className="display" />
          <Reveal as="p" className="lead" delay={0.1}>
            {about.intro}
          </Reveal>
          <Reveal as="p" className="muted" delay={0.2}>
            {about.body}
          </Reveal>

          <div className="stats">
            {about.stats.map((s, i) => (
              <Reveal className="stat" key={s.label} delay={0.1 * i}>
                <strong>
                  <Counter value={s.value} suffix={s.suffix} />
                </strong>
                <span>{s.label}</span>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="about-visual" y={60}>
          <div className="about-frame">
            <motion.img src="/img/portrait.webp" alt="Portrait of Shilpa Ramachandra" style={{ y: imgY }} loading="lazy" />
          </div>
          <Star className="about-star spin" />
          <div className="about-badge">
            <span className="script">Shilpa Ramachandra</span>
            <small>Creative · Brand · Strategy</small>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
