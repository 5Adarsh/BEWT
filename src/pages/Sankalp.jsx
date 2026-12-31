import { Link } from 'react-router-dom'
import { PageHead, Photo, Title } from '../components/ui.jsx'
import { photos } from '../content/photos.js'

const focus = [
  'Affordable and quality education in rural Bihar',
  'Academic excellence and holistic development',
  'Discipline, moral values and social responsibility',
  'Confidence, creativity and leadership skills',
  'Preparation for future academic and professional opportunities',
]

export default function Sankalp() {
  return (
    <>
      <Title>Sankalp Saikshanik Sansthan</Title>
      <PageHead tone="navy" title="Sankalp Saikshanik Sansthan">
        A school in Dinara, Rohtas, working to bridge the educational gap between rural and urban communities.
      </PageHead>
      <div className="wrap overlap"><Photo photo={photos.classroom} eager className="wide" /></div>

      <section className="wrap section split">
        <h2>What we believe</h2>
        <div className="prose">
          <p className="statement">Where a child lives, or what their family earns, should never be a barrier to quality education.</p>
          <p>Sankalp was established in 2017 on that belief. It operates under the umbrella of Basanti Educational Welfare Trust.</p>
        </div>
      </section>

      <section className="wrap section split">
        <h2>What we focus on</h2>
        <ul className="notebook">{focus.map((f) => <li key={f}>{f}</li>)}</ul>
      </section>

      <section className="closing navy">
        <div className="wrap">
          <h2>Thinking of Sankalp for your child?</h2>
          <Link className="button light" to="/contact?topic=admission">Ask about admission</Link>
        </div>
      </section>
    </>
  )
}
