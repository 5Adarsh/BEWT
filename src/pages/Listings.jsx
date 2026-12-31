import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { EditorNote, PageHead, Title } from '../components/ui.jsx'
import { figures, gallery, leaders, news, stories } from '../content/lists.js'
import { photos } from '../content/photos.js'

function Empty({ children, to, link, note }) {
  return (
    <div className="empty">
      <p>{children}</p>
      <Link className="button" to={to}>{link}</Link>
      <EditorNote>{note}</EditorNote>
    </div>
  )
}

export function Leadership() {
  return (
    <>
      <Title>Our leadership</Title>
      <PageHead title="Our leadership">The people who guide the Trust and its two programmes.</PageHead>
      <section className="wrap section">
        {leaders.length === 0 ? (
          <Empty to="/about" link="Read about the Trust" note="add leaders in src/content/lists.js once they approve their details.">
            Basanti Educational Welfare Trust was founded in memory of Basanti Devi. Profiles of our leadership team will appear here.
          </Empty>
        ) : (
          <ul className="people">
            {leaders.map((p) => (
              <li key={p.name}>
                {p.photo && <img src={p.photo} alt="" loading="lazy" />}
                <h2>{p.name}</h2>
                <p className="role">{p.role}</p>
                {p.bio && <p>{p.bio}</p>}
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}

export function Impact() {
  return (
    <>
      <Title>Impact and success stories</Title>
      <PageHead title="Impact and success stories">What education and training change for young people and their families.</PageHead>
      <section className="wrap section">
        {figures.length > 0 && (
          <dl className="figures">
            {figures.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
          </dl>
        )}
        {stories.length > 0 ? (
          <div className="stories">
            {stories.map((s) => (
              <article key={s.name}>
                {s.photo && <img src={s.photo} alt="" loading="lazy" />}
                <div><h2>{s.name}</h2><p className="role">{s.programme}</p><p>{s.text}</p></div>
              </article>
            ))}
          </div>
        ) : (
          <Empty to="/programmes" link="See our programmes" note="add stories and figures in src/content/lists.js. Use confirmed numbers only.">
            Stories from Sankalp students and our trainees will appear here, told with their permission.
          </Empty>
        )}
      </section>
    </>
  )
}

export function Gallery() {
  const [current, setCurrent] = useState(null)
  const dialog = useRef(null)
  const open = current !== null

  useEffect(() => {
    if (open && !dialog.current.open) dialog.current.showModal()
    if (!open && dialog.current?.open) dialog.current.close()
  }, [open])

  const move = (n) => setCurrent((c) => (c + n + gallery.length) % gallery.length)

  return (
    <>
      <Title>Gallery</Title>
      <PageHead title="Gallery">Moments from Sankalp and our training programme.</PageHead>
      <section className="wrap section">
        {gallery.length === 0 ? (
          <Empty to="/programmes" link="See our programmes" note="add photos in src/content/lists.js.">
            Photos from the school in Dinara and the training programme in Patna will appear here.
          </Empty>
        ) : (
          <ul className="gallery">
            {gallery.map((g, i) => (
              <li key={i}>
                <button type="button" onClick={() => setCurrent(i)} aria-label={`Open photo: ${g.alt}`}>
                  <img src={g.photo} alt="" loading="lazy" />
                </button>
              </li>
            ))}
          </ul>
        )}
        <dialog
          ref={dialog}
          className="viewer"
          aria-label="Photo viewer"
          onClose={() => setCurrent(null)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') move(1)
            if (e.key === 'ArrowLeft') move(-1)
          }}
        >
          {open && (
            <>
              <img src={gallery[current].photo} alt={gallery[current].alt} />
              <p>{gallery[current].caption}</p>
              <div className="viewer-buttons">
                <button type="button" onClick={() => move(-1)}>Previous</button>
                <button type="button" onClick={() => move(1)}>Next</button>
                <button type="button" onClick={() => setCurrent(null)}>Close</button>
              </div>
            </>
          )}
        </dialog>
      </section>
    </>
  )
}

const day = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

export function News() {
  return (
    <>
      <Title>News and events</Title>
      <PageHead title="News and events">Updates from the Trust, the school and the training programme.</PageHead>
      <section className="wrap section">
        {news.length === 0 ? (
          <Empty to="/contact" link="Contact us" note="add news in src/content/lists.js.">
            There are no announcements right now. New admission dates, training batches and events will be posted here.
          </Empty>
        ) : (
          <div className="news">
            {news.map((n) => (
              <article key={n.date + n.title}>
                <time dateTime={n.date}>{day.format(new Date(`${n.date}T00:00`))}</time>
                <div><h2>{n.title}</h2><p>{n.text}</p></div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  )
}

export function Credits() {
  return (
    <>
      <Title>Photo credits</Title>
      <PageHead title="Photo credits">
        Photos marked “representative” are free stock photos. They do not show our students, trainees or premises.
      </PageHead>
      <section className="wrap section">
        <ul className="lines">
          {Object.values(photos).filter((p) => p.stock).map((p) => (
            <li key={p.url}>{p.alt}. <a href={p.url} target="_blank" rel="noreferrer">{p.credit}</a></li>
          ))}
        </ul>
      </section>
    </>
  )
}

export function NotFound() {
  return (
    <>
      <Title>Page not found</Title>
      <PageHead title="We can’t find that page">The link may be old or mistyped.</PageHead>
      <section className="wrap section"><Link className="button" to="/">Go to the home page</Link></section>
    </>
  )
}
