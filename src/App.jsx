import { useEffect, useRef } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Programmes from './pages/Programmes.jsx'
import Sankalp from './pages/Sankalp.jsx'
import Skills from './pages/Skills.jsx'
import Partnerships from './pages/Partnerships.jsx'
import Contact from './pages/Contact.jsx'
import { Leadership, Impact, Gallery, News, Credits, NotFound } from './pages/Listings.jsx'

export default function App() {
  const { pathname } = useLocation()
  const main = useRef(null)
  const first = useRef(true)

  // Start each new page at the top and move keyboard focus to it.
  useEffect(() => {
    if (first.current) { first.current = false; return }
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); main.current?.focus() }}>
        Skip to main content
      </a>
      <Header />
      <main id="main" ref={main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/leadership" element={<Leadership />} />
          <Route path="/programmes" element={<Programmes />} />
          <Route path="/programmes/sankalp" element={<Sankalp />} />
          <Route path="/programmes/skill-development" element={<Skills />} />
          <Route path="/partnerships" element={<Partnerships />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/news" element={<News />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/photo-credits" element={<Credits />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
