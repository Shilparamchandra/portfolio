import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Reveal, SectionTag } from './Reveal.jsx'

const shots = [
  { src: '/img/rooftop.webp', caption: 'Good light, open skies' },
  { src: '/img/studio.webp', caption: 'Monochrome mood' },
  { src: '/img/lounge.webp', caption: 'Neon & texture' },
]

export default function Gallery() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], ['10%', '-10%'])
  const y2 = useTransform(scrollYProgress, [0, 1], ['-6%', '12%'])
  const ys = [y1, y2, y1]

  return (
    <section className="section gallery" ref={ref}>
      <div className="container">
        <div className="section-head center">
          <SectionTag>Off the clock</SectionTag>
          <Reveal as="h2" className="display">
            <span className="script script-inline">Beyond</span> THE BRIEF
          </Reveal>
        </div>
        <div className="gallery-grid">
          {shots.map((s, i) => (
            <motion.figure className="gallery-item" key={s.src} style={{ y: ys[i] }}>
              <Reveal className="gallery-img" y={80} delay={i * 0.1}>
                <img src={s.src} alt={s.caption} loading="lazy" />
              </Reveal>
              <figcaption>{s.caption}</figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
