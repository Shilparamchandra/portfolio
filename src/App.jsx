import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import Preloader from './components/Preloader.jsx'
import Cursor from './components/Cursor.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import InstagramShowcase from './components/InstagramShowcase.jsx'
import Websites from './components/Websites.jsx'
import Brands from './components/Brands.jsx'
import Experience from './components/Experience.jsx'
import Qualifications from './components/Qualifications.jsx'
import Gallery from './components/Gallery.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  const [loading, setLoading] = useState(true)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, easing: (t) => 1 - Math.pow(1 - t, 4) })
    window.__lenis = lenis
    let raf
    const loop = (time) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    if (loading) window.__lenis?.stop()
    else window.__lenis?.start()
  }, [loading])

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <Preloader key="pre" onDone={() => setLoading(false)} />}
      </AnimatePresence>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <Cursor />
      <Nav />
      <main>
        <Hero ready={!loading} />
        <Marquee />
        <About />
        <Services />
        <InstagramShowcase />
        <Websites />
        <Brands />
        <Experience />
        <Qualifications />
        <Gallery />
        <Contact />
      </main>
    </>
  )
}
