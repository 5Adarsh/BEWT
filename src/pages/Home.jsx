import { Link } from 'react-router-dom'
import { Photo, Title } from '../components/ui.jsx'
import { photos } from '../content/photos.js'
import { mission, site, vision } from '../content/site.js'

export default function Home() {
  const half = '(min-width: 760px) 50vw, 100vw'
  return (
    <>
      <Title />
      <section className="hero">
        <div className="wrap hero-text">
          <h1>{site.tagline}</h1>
          <p className="lede">
            We run a school in Dinara, Rohtas, and a residential job training programme in Patna, for young people from rural and economically disadvantaged communities in Bihar.
          </p>
        </div>
        <div className="pair">
          <Link to="/programmes/sankalp" className="pair-half navy">
            <Photo photo={photos.chalkboard} sizes={half} eager note={false} />
            <div className="pair-text">
              <h2>Sankalp Saikshanik Sansthan</h2>
              <p>Quality education and holistic development in Dinara, Rohtas</p>
              <span className="more">See the school</span>
            </div>
          </Link>
          <Link to="/programmes/skill-development" className="pair-half green">
            <Photo photo={photos.bench} sizes={half} eager note={false} />
            <div className="pair-text">
              <h2>Skill Development Programme</h2>
              <p>Industry-oriented training and employment opportunities in Patna</p>
              <span className="more">See the training</span>
            </div>
          </Link>
        </div>
        <p className="wrap pair-note">Representative photos</p>
      </section>

      <section className="wrap section split">
        <h2>One Trust, from the classroom to the first job</h2>
        <div className="prose">
          <p>
            Basanti Educational Welfare Trust is a non-profit organisation established in 2018 and founded in memory of Basanti Devi. We work to strengthen communities through quality education, vocational training and employment opportunities.
          </p>
          <p><Link to="/about">Read about the Trust</Link></p>
        </div>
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

      <section className="wrap section">
        <h2>How can we help you?</h2>
        <div className="paths">
          <Link to="/contact?topic=admission"><strong>I’m a parent or student</strong><span>Ask about admission at Sankalp</span></Link>
          <Link to="/contact?topic=training"><strong>I want job training</strong><span>Ask about the residential programme in Patna</span></Link>
          <Link to="/contact?topic=partnership"><strong>I represent a company</strong><span>Ask about hiring trained people or partnering</span></Link>
        </div>
      </section>
    </>
  )
}
