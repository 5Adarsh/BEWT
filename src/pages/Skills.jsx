import { Link } from 'react-router-dom'
import { PageHead, Photo, Title } from '../components/ui.jsx'
import { photos } from '../content/photos.js'

export default function Skills() {
  return (
    <>
      <Title>Skill Development Programme</Title>
      <PageHead tone="green" title="Skill Development Programme">
        Helping unemployed and underemployed youth become skilled, industry-ready professionals.
      </PageHead>
      <div className="wrap overlap"><Photo photo={photos.welder} eager className="wide" /></div>

      <section className="wrap section">
        <div className="split">
          <h2>Recruit, Train and Deploy</h2>
          <p className="prose">We run a residential Recruit, Train and Deploy (RTD) programme in Patna under the Bihar Skill Development Mission (BSDM).</p>
        </div>
        <ol className="steps">
          <li><h3>Recruit</h3><p>Young people who are unemployed or underemployed join the programme.</p></li>
          <li><h3>Train</h3><p>They live at the training facility, learn in the classroom in Patna, then train on the job with industry partners.</p></li>
          <li><h3>Deploy</h3><p>We support them with placement through our work with employers.</p></li>
        </ol>
      </section>

      <section className="wrap section split">
        <h2>What trainees learn</h2>
        <dl className="facts large">
          <div><dt>Mechanical</dt><dd>Mechanical assembly and installation technology</dd></div>
          <div><dt>Welding</dt><dd>Advanced welding and fabrication skills</dd></div>
          <div><dt>Career</dt><dd>Career guidance and professional development</dd></div>
        </dl>
      </section>

      <section className="wrap section split">
        <h2>What the programme provides</h2>
        <ul className="lines">
          <li>Industry-oriented technical training</li>
          <li>Residential training facilities</li>
          <li>Practical and on-the-job training</li>
          <li>Industry partnerships and placement support</li>
        </ul>
      </section>

      <section className="closing green">
        <div className="wrap">
          <h2>Want to join the training?</h2>
          <Link className="button light" to="/contact?topic=training">Ask about training</Link>
        </div>
      </section>
    </>
  )
}
