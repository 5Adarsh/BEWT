import { Link } from 'react-router-dom'
import { contact, nav, offices, site } from '../content/site.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-name">{site.name}</p>
          <p>{site.tagline}.</p>
          {site.registration && <p>Registration no. {site.registration}</p>}
          {contact.email && <p><a href={`mailto:${contact.email}`}>{contact.email}</a></p>}
          {contact.phone && <p><a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a></p>}
        </div>
        <div>
          <h2>Where we work</h2>
          {offices.map((o) => <p key={o.name}>{o.name}<br />{o.address}</p>)}
        </div>
        <nav aria-label="Footer">
          <h2>Pages</h2>
          <ul>
            {nav.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
      </div>
      <div className="wrap footer-end">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <Link to="/photo-credits">Photo credits</Link>
      </div>
    </footer>
  )
}
