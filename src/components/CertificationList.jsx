import { Award } from 'lucide-react'

export default function CertificationList({ certifications, onView, className = '' }) {
  return (
    <div className={`certification-list ${className}`.trim()}>
      {certifications.map((item) => (
        <article
          className="certification-item"
          key={item.id}
          role="button"
          tabIndex={0}
          onClick={() => onView(item)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              onView(item)
            }
          }}
        >
          {item.image
            ? <img className="certification-thumbnail" src={item.image} alt="" />
            : <span className="certification-mark"><Award size={15} aria-hidden="true" /></span>}
          <div>
            <h3>{item.name}</h3>
            <p>{item.provider}</p>
          </div>
          <small>{item.year}</small>
          <span className="certification-view" aria-hidden="true">View</span>
        </article>
      ))}
    </div>
  )
}
