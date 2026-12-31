import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { nav, site } from '../content/site.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  const button = useRef(null)
  const location = useLocation()

  useEffect(() => setOpen(false), [location])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') { setOpen(false); button.current?.focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="header">
      <div className="wrap header-row">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden="true" />
          <span>Basanti Educational<br />Welfare Trust</span>
        </Link>
        <button ref={button} type="button" className="menu-button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={open ? 'nav is-open' : 'nav'} aria-label="Main">
          {nav.map((n) => <NavLink key={n.to} to={n.to}>{n.label}</NavLink>)}
          <NavLink to="/contact" className="nav-contact">Contact</NavLink>
        </nav>
      </div>
    </header>
  )
}
