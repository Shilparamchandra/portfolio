import { motion } from 'framer-motion'
import { services } from '../data.js'
import { ease, SectionTag, SplitHeading, Star } from './Reveal.jsx'

export default function Services() {
  return (
    <section className="section services" id="work">
      <div className="container">
        <div className="section-head">
          <SectionTag>What I do</SectionTag>
          <div className="head-row">
            <Star className="head-star spin" />
            <SplitHeading text="MY WORK INCLUDES" className="display" />
          </div>
        </div>

        <div className="services-grid">
          {services.map((s, i) => (
            <motion.article
              className="service-card"
              key={s.no}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, ease, delay: (i % 3) * 0.1 }}
            >
              <span className="service-no">{s.no}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <span className="service-line" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
