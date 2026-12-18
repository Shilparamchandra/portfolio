import { useRef } from 'react'
import { motion, useScroll } from 'framer-motion'
import { experience } from '../data.js'
import { Reveal, SectionTag, SplitHeading } from './Reveal.jsx'

export default function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })

  return (
    <section className="section experience" id="experience">
      <div className="container">
        <div className="section-head">
          <SectionTag>Career</SectionTag>
          <SplitHeading text="EXPERIENCE" className="display" />
        </div>

        <div className="timeline" ref={ref}>
          <div className="timeline-rail">
            <motion.span style={{ scaleY: scrollYProgress }} />
          </div>
          {experience.map((job, i) => (
            <Reveal className={`job ${i === 0 ? 'is-current' : ''}`} key={job.role} delay={0.05}>
              <span className="job-node" />
              <div className="job-head">
                <div>
                  <h3>{job.role}</h3>
                  <p className="job-company">{job.company}</p>
                </div>
                <span className="job-period">{job.period}</span>
              </div>
              <ul>
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
