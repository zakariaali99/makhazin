import { useCallback, useState } from 'react'
import { LangProvider, useLang } from './lang.jsx'
import { ThemeProvider } from './theme.jsx'
import {
  useSmoothScroll,
  useReveals,
  useMagnetic,
  useHeroPin,
} from './hooks/useMotion.js'
import Preloader from './components/Preloader.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import WhyUs from './components/WhyUs.jsx'
import Products from './components/Products.jsx'
import Identity from './components/Identity.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

function Site() {
  const { lang } = useLang()
  const [introDone, setIntroDone] = useState(false)
  const onIntroDone = useCallback(() => setIntroDone(true), [])

  useSmoothScroll()
  // Rebuild triggers when the language flips — the copy, and therefore every
  // element's height, changes underneath them.
  useReveals([lang])
  useHeroPin()
  useMagnetic()

  return (
    <>
      <Preloader onDone={onIntroDone} />

      <a href="#main" className="skip-link">
        {lang === 'ar' ? 'تخطَّ إلى المحتوى' : 'Skip to content'}
      </a>

      <Nav />

      <main id="main">
        <Hero start={introDone} />
        <About />
        <WhyUs />
        <Products />
        <Identity />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <LangProvider>
        <Site />
      </LangProvider>
    </ThemeProvider>
  )
}
