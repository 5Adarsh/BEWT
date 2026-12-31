import { Link } from 'react-router-dom'
import { EditorNote, PageHead, Photo, Title } from '../components/ui.jsx'
import { photos } from '../content/photos.js'
import { partners } from '../content/lists.js'

export default function Partnerships() {
  return (
    <>
      <Title>Industry partnerships</Title>
      <PageHead title="Industry partnerships">
        We work with employers to create sustainable jobs and improve the economic well-being of young people and their families.
      </PageHead>
      <div className="wrap"><Photo photo={photos.sparks} eager className="wide" /></div>

      <section className="wrap section split">
        <h2>Ways to work with us</h2>
        <dl className="facts large">
          <div><dt>Hire</dt><dd>Meet people trained in mechanical assembly, welding and fabrication.</dd></div>
          <div><dt>Train</dt><dd>Offer on-the-job training at your site.</dd></div>
          <div><dt>Advise</dt><dd>Tell us which skills your industry needs, so that training matches the work.</dd></div>
        </dl>
      </section>

      <section className="wrap section split">
        <h2>Our partners</h2>
        <div>
          {partners.length > 0 ? (
            <ul className="lines">{partners.map((p) => <li key={p.name}><strong>{p.name}</strong>{p.detail && <><br />{p.detail}</>}</li>)}</ul>
          ) : (
            <p className="prose">The training programme runs under the Bihar Skill Development Mission. We will list our employer partners here.</p>
          )}
          <EditorNote>add partner companies in src/content/lists.js.</EditorNote>
        </div>
      </section>

      <section className="closing green">
        <div className="wrap">
          <h2>Looking for skilled people?</h2>
          <Link className="button light" to="/contact?topic=partnership">Talk to us about partnering</Link>
        </div>
      </section>
    </>
  )
}
