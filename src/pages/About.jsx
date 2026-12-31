import { Link } from 'react-router-dom'
import { PageHead, Photo, Title } from '../components/ui.jsx'
import { photos } from '../content/photos.js'
import { mission, vision } from '../content/site.js'

export default function About() {
  return (
    <>
      <Title>About</Title>
      <PageHead title="About the Trust">
        A non-profit organisation committed to empowering individuals and strengthening communities in Bihar.
      </PageHead>
      <div className="wrap"><Photo photo={photos.fields} eager className="wide" /></div>

      <section className="wrap section split">
        <h2>Why we exist</h2>
        <div className="prose">
          <p>Basanti Educational Welfare Trust was founded in memory of Basanti Devi. We create sustainable opportunities for young people, particularly those from rural and economically disadvantaged communities.</p>
          <p>We do this through quality education, vocational training and employment opportunities, delivered by two programmes of equal importance: <Link to="/programmes/sankalp">Sankalp Saikshanik Sansthan</Link> and the <Link to="/programmes/skill-development">Skill Development Programme</Link>.</p>
        </div>
      </section>

      <section className="wrap section split">
        <h2>How we began</h2>
        <dl className="timeline">
          <div><dt>2017</dt><dd>Sankalp Saikshanik Sansthan is established in Dinara, Rohtas. It now operates under the Trust.</dd></div>
          <div><dt>2018</dt><dd>Basanti Educational Welfare Trust is established and registered (no. 4922/2018).</dd></div>
          <div><dt>Today</dt><dd>The Trust runs Sankalp and a residential training programme in Patna under the Bihar Skill Development Mission.</dd></div>
        </dl>
      </section>

      <section className="band">
        <div className="wrap section">
          <h2 className="small-title">Our vision</h2>
          <p className="vision">{vision}</p>
        </div>
      </section>

      <section className="wrap section split">
        <h2>Our mission</h2>
        <ul className="lines">{mission.map((m) => <li key={m}>{m}</li>)}</ul>
      </section>
    </>
  )
}
