import { Link } from 'react-router-dom'
import { PageHead, Photo, Title } from '../components/ui.jsx'
import { photos } from '../content/photos.js'

const rows = [
  ['Who it is for', 'School students in and around Dinara', 'Unemployed and underemployed youth'],
  ['What it offers', 'Affordable, quality education and holistic development', 'Residential technical training with on-the-job practice'],
  ['Where', 'Dinara, Rohtas, Bihar', 'Patna, Bihar'],
  ['What it leads to', 'Future academic and professional opportunities', 'Industry-ready skills and placement support'],
]

export default function Programmes() {
  const half = '(min-width: 760px) 50vw, 100vw'
  return (
    <>
      <Title>Our programmes</Title>
      <PageHead title="Our programmes">
        Sankalp prepares children for the future. The Skill Development Programme prepares young adults for work.
      </PageHead>
      <section className="wrap programmes">
        {[
          { tone: 'navy', photo: photos.classroom, name: 'Sankalp Saikshanik Sansthan', to: '/programmes/sankalp', col: 1, link: 'See the school' },
          { tone: 'green', photo: photos.welder, name: 'Skill Development Programme', to: '/programmes/skill-development', col: 2, link: 'See the training' },
        ].map((p) => (
          <article key={p.name} className={`programme ${p.tone}`}>
            <Photo photo={p.photo} sizes={half} eager />
            <h2>{p.name}</h2>
            <dl className="facts">
              {rows.map((r) => <div key={r[0]}><dt>{r[0]}</dt><dd>{r[p.col]}</dd></div>)}
            </dl>
            <Link className="button" to={p.to}>{p.link}</Link>
          </article>
        ))}
      </section>
    </>
  )
}
