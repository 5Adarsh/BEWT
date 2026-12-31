import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { EditorNote, PageHead, Title } from '../components/ui.jsx'
import { contact, offices } from '../content/site.js'

const topics = {
  admission: 'Admission at Sankalp',
  training: 'Joining the training programme',
  partnership: 'Hiring or partnership',
  other: 'Something else',
}

export default function Contact() {
  const [params, setParams] = useSearchParams()
  const topic = topics[params.get('topic')] ? params.get('topic') : 'other'
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [errors, setErrors] = useState({})
  const [opened, setOpened] = useState(false)

  const set = (key) => (e) => {
    setForm({ ...form, [key]: e.target.value })
    setErrors({ ...errors, [key]: undefined })
    setOpened(false)
  }

  // Phase 1: hands the message to the visitor's own email app.
  // Phase 2 replaces this with a request to the server.
  const submit = (e) => {
    e.preventDefault()
    const found = {}
    if (!form.name.trim()) found.name = 'Enter your name.'
    if (form.phone.replace(/\D/g, '').length < 10) found.phone = 'Enter a phone number with at least 10 digits.'
    if (!form.message.trim()) found.message = 'Write your question.'
    setErrors(found)
    const firstBad = Object.keys(found)[0]
    if (firstBad) { document.getElementById(firstBad).focus(); return }
    const body = `${form.message}\n\nName: ${form.name}\nPhone: ${form.phone}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(topics[topic])}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  const field = (key, label, props = {}) => {
    const Tag = props.rows ? 'textarea' : 'input'
    return (
      <div className="field">
        <label htmlFor={key}>{label}</label>
        <Tag id={key} name={key} value={form[key]} onChange={set(key)} aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `${key}-error` : undefined} {...props} />
        {errors[key] && <p className="error" id={`${key}-error`}>{errors[key]}</p>}
      </div>
    )
  }

  return (
    <>
      <Title>Contact</Title>
      <PageHead title="Contact us">Ask about admission, training or working with the Trust.</PageHead>
      <section className="wrap section contact">
        <div>
          {contact.email ? (
            <form onSubmit={submit} noValidate>
              <div className="field">
                <label htmlFor="topic">What is it about?</label>
                <select id="topic" value={topic} onChange={(e) => setParams({ topic: e.target.value }, { replace: true })}>
                  {Object.entries(topics).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </div>
              {field('name', 'Your name', { autoComplete: 'name' })}
              {field('phone', 'Phone number', { type: 'tel', inputMode: 'tel', autoComplete: 'tel' })}
              {field('message', 'Your question', { rows: 5 })}
              <button className="button" type="submit">Write the email</button>
              <p className="hint" role="status">
                {opened ? `Your email app should now be open. If it isn’t, write to ${contact.email}.` : 'This opens your email app with the message filled in, ready to send.'}
              </p>
            </form>
          ) : (
            <div className="empty">
              <p>Our phone number and email address will be published here soon. We work in Dinara, Rohtas, and in Patna.</p>
              <EditorNote>add the approved email in src/content/site.js and the enquiry form appears.</EditorNote>
            </div>
          )}
        </div>
        <div>
          <dl className="facts">
            {contact.email && <div><dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>}
            {contact.phone && <div><dt>Phone</dt><dd><a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a></dd></div>}
            {contact.hours && <div><dt>Hours</dt><dd>{contact.hours}</dd></div>}
            {offices.map((o) => (
              <div key={o.name}><dt>{o.name}</dt><dd>{o.address}{o.mapUrl && <><br /><a href={o.mapUrl} target="_blank" rel="noreferrer">Open in Maps</a></>}</dd></div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
