import { motion } from 'framer-motion'
import { profile } from '../data.js'
import { ease, Reveal, SplitHeading, Star } from './Reveal.jsx'
import { ArrowIcon, InstagramIcon, LinkedInIcon, MailIcon, PhoneIcon } from './Icons.jsx'
import { scrollToHash } from './Nav.jsx'

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-glow" aria-hidden="true" />
      <div className="container">
        <Reveal className="contact-kicker">Have a brand that needs a story?</Reveal>
        <SplitHeading text="LET'S CREATE" className="contact-title" />
        <motion.div
          className="contact-script"
          initial={{ clipPath: 'inset(0 100% 0 0)' }}
          whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1], delay: 0.3 }}
        >
          something memorable
        </motion.div>

        <div className="contact-cards">
          {[
            { href: `mailto:${profile.email}`, icon: <MailIcon />, label: 'Email', value: (<>{profile.email.split('@')[0]}<wbr />@{profile.email.split('@')[1]}</>) },
            { href: profile.linkedin, icon: <LinkedInIcon />, label: 'LinkedIn', value: 'Shilpa Ramachandra', ext: true },
            { href: `tel:${profile.phone.replace(/\s/g, '')}`, icon: <PhoneIcon />, label: 'Phone', value: profile.phone },
          ].map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              className="contact-card"
              {...(c.ext ? { target: '_blank', rel: 'noreferrer' } : {})}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease, delay: 0.2 + i * 0.1 }}
            >
              <span className="contact-icon">{c.icon}</span>
              <span className="contact-text">
                <small>{c.label}</small>
                {c.value}
              </span>
              <ArrowIcon className="contact-arrow" />
            </motion.a>
          ))}
        </div>
      </div>

      <footer className="footer container">
        <span>© {new Date().getFullYear()} Shilpa Ramachandra · {profile.location}</span>
        <Star className="footer-star spin" />
        <div className="footer-links">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
          <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
            <InstagramIcon />
          </a>
          <a href="#top" onClick={(e) => scrollToHash(e, '#top')}>
            Back to top ↑
          </a>
        </div>
      </footer>
    </section>
  )
}
