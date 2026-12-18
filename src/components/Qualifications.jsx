import { motion } from 'framer-motion'
import { additional, education, skills } from '../data.js'
import { ease, Reveal, SectionTag, SplitHeading, Star } from './Reveal.jsx'

function Pills({ items, delay = 0 }) {
  return (
    <div className="pills">
      {items.map((s, i) => (
        <motion.span
          className="pill"
          key={s}
          initial={{ opacity: 0, y: 16, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease, delay: delay + i * 0.04 }}
        >
          {s}
        </motion.span>
      ))}
    </div>
  )
}

export default function Qualifications() {
  return (
    <section className="section quals" id="skills">
      <div className="container quals-grid">
        <div className="quals-visual">
          <Reveal className="quals-photo" y={60}>
            <img src="/img/workspace.webp" alt="Shilpa Ramachandra at work on her laptop in a café" loading="lazy" />
          </Reveal>
          <Star className="quals-star spin" />
        </div>

        <div>
          <div className="section-head">
            <SectionTag>Toolkit</SectionTag>
            <SplitHeading text="QUALIFICATIONS" className="display" />
          </div>

          <div className="quals-block">
            <Reveal as="h4">Creative &amp; Design</Reveal>
            <Pills items={skills.design} />
          </div>
          <div className="quals-block">
            <Reveal as="h4">Marketing</Reveal>
            <Pills items={skills.marketing} delay={0.1} />
          </div>

          <div className="edu-cards">
            {education.map((e, i) => (
              <Reveal className="edu-card" key={e.degree} delay={i * 0.12}>
                <span className="edu-year">{e.year}</span>
                <h5>{e.degree}</h5>
                <p>{e.school}</p>
                <span className="edu-seal" aria-hidden="true">
                  <Star />
                </span>
              </Reveal>
            ))}
          </div>

          <div className="quals-foot">
            <Reveal className="quals-mini">
              <h4>Languages</h4>
              <p>{skills.languages.join(' · ')}</p>
            </Reveal>
            <Reveal className="quals-mini" delay={0.1}>
              <h4>Beyond work</h4>
              <p>{additional.join(' · ')}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
