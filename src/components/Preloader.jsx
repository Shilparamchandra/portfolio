import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ease } from './Reveal.jsx'

export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    // Preload the hero image while the counter runs.
    const img = new Image()
    img.src = '/img/hero.webp'
    let n = 0
    const id = setInterval(() => {
      n += Math.ceil(Math.random() * 9)
      if (n >= 100) {
        n = 100
        clearInterval(id)
        setTimeout(onDone, 450)
      }
      setCount(n)
    }, 45)
    return () => clearInterval(id)
  }, [onDone])

  return (
    <motion.div
      className="preloader"
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 1, ease }}
    >
      <motion.div
        className="preloader-name"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease }}
      >
        <span>Shilpa</span> <span className="script">Ramachandra</span>
      </motion.div>
      <div className="preloader-bar">
        <span style={{ transform: `scaleX(${count / 100})` }} />
      </div>
      <div className="preloader-count">{String(count).padStart(3, '0')}</div>
    </motion.div>
  )
}
