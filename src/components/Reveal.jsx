import { motion } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1]

export function Reveal({ children, delay = 0, y = 40, className, as = 'div', ...rest }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/** Splits a heading into words that slide up from a mask. */
export function SplitHeading({ text, className, as = 'h2', delay = 0 }) {
  const Tag = motion[as]
  const words = text.split(' ')
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      transition={{ staggerChildren: 0.08, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((w, i) => (
        <span className="mask" key={i} aria-hidden="true">
          <motion.span
            className="mask-inner"
            variants={{ hidden: { y: '110%' }, show: { y: '0%' } }}
            transition={{ duration: 0.9, ease }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 && '\u00A0'}
        </span>
      ))}
    </Tag>
  )
}

export function Star({ className = '' }) {
  return (
    <svg className={`star ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <path
        d="M50 0 L56 34 L85 15 L66 44 L100 50 L66 56 L85 85 L56 66 L50 100 L44 66 L15 85 L34 56 L0 50 L34 44 L15 15 L44 34 Z"
        fill="currentColor"
      />
      <circle cx="50" cy="50" r="14" fill="currentColor" />
    </svg>
  )
}

export function SectionTag({ children }) {
  return (
    <Reveal className="section-tag" y={16}>
      <span className="dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      {children}
    </Reveal>
  )
}
