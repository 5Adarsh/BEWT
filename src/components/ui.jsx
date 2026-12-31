import { site } from '../content/site.js'

export function Title({ children }) {
  return <title>{children ? `${children} | ${site.short}` : `${site.name}, Bihar`}</title>
}

export function Photo({ photo, sizes = '100vw', eager = false, note = true, className = '' }) {
  return (
    <figure className={`photo ${className}`}>
      <img
        src={photo.src}
        srcSet={`${photo.small} 800w, ${photo.src} 1600w`}
        sizes={sizes}
        width="1600"
        height="1067"
        alt={photo.alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
      />
      {note && photo.stock && <figcaption>Representative photo</figcaption>}
    </figure>
  )
}

export function PageHead({ title, children, tone = '' }) {
  return (
    <div className={`page-head ${tone}`}>
      <div className="wrap">
        <h1>{title}</h1>
        {children && <p className="lede">{children}</p>}
      </div>
    </div>
  )
}

// Shown only while you run `npm run dev`. Visitors never see it.
export function EditorNote({ children }) {
  if (!import.meta.env.DEV) return null
  return <p className="editor-note"><strong>Only you see this:</strong> {children}</p>
}
