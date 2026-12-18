import { ArrowRight, ExternalLink, Image } from 'lucide-react'
import { useState } from 'react'

export default function ProjectsPage({ projects, onRequestDemo }) {
  const [expandedGalleries, setExpandedGalleries] = useState({})
  const projectOrder = { 'bh-management': 0, 'rsu-vpass': 1, 'rsu-reqs': 2 }
  const orderedProjects = [...projects].sort((a, b) => (projectOrder[a.id] ?? 99) - (projectOrder[b.id] ?? 99))
  return (
    <main className="archive-page">
      <header className="archive-page-header">
        <p className="profile-terminal"><span>grace@portfolio:~/work$</span> ls -la</p>
        <div className="archive-page-title-row">
          <div>
            <p className="archive-page-kicker">PROJECT ARCHIVE</p>
            <h1>Projects<span className="terminal-caret" aria-hidden="true" /></h1>
          </div>
          <span className="archive-page-count">{String(projects.length).padStart(2, '0')} projects</span>
        </div>
        <p className="archive-page-description">
          A collection of academic projects, personal builds, and selected work showcasing my skills and ongoing learning.
        </p>
      </header>

      <div className="project-list project-list-all">
        {orderedProjects.map((project) => (
          <article className="project-item project-page-item" id={`project-${project.id}`} key={project.id}>
            {project.images?.length
              ? <div className={`project-page-gallery${project.images.length === 1 ? ' single' : ''}`}>
                {(expandedGalleries[project.id] ? project.images : project.images.slice(0, 3)).map((image, index) => (
                  <a className="project-gallery-image-link" href={image} target="_blank" rel="noreferrer" aria-label={`Open full-size ${project.name} screenshot ${index + 1}`} key={image}>
                    <img className="project-mark-image" src={image} alt={`${project.name} screenshot ${index + 1}`} loading="lazy" />
                  </a>
                ))}
                {project.images.length > 3 && <button className="project-gallery-more" type="button" aria-expanded={Boolean(expandedGalleries[project.id])} onClick={() => setExpandedGalleries((current) => ({ ...current, [project.id]: !current[project.id] }))}>{expandedGalleries[project.id] ? 'Show fewer screenshots' : `View gallery · ${project.images.length} screenshots`}</button>}
              </div>
              : <div className="project-page-image-placeholder"><Image size={28} aria-hidden="true" /><span>Project screenshots coming soon</span></div>}
            <div className="project-copy">
              <div className="project-labels"><span className="project-category-label">{project.category || 'Project'}</span>{project.status && <span className="project-state-label">{project.status}</span>}</div>
              <div className="project-title-line">
                <h3>{project.name}</h3>
                <span>{project.year}</span>
              </div>
              {project.role && <p className="project-role">{project.role}</p>}
              <p className="project-full-name">{project.fullName}</p>
              <p>{project.description}</p>
              {project.problem && <><h4>Need addressed</h4><p>{project.problem}</p></>}
              {project.features?.length > 0 && <><h4>{project.status === 'In progress' ? 'Planned areas' : 'Project focus'}</h4><ul className="project-contributions">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></>}
              {project.contributions?.length > 0 && <><h4>My contributions</h4><ul className="project-contributions">{project.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}</ul></>}
              {project.isSample && <div className="project-labels"><span className="project-sample-label">Sample concept</span></div>}
              {project.note && <p className="project-detail-note">{project.note}</p>}
              {project.technologies.length > 0 && (
                <div className="tags project-tags">
                  {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
              )}
              <div className="project-inline-links">
                {project.links?.liveDemo && <a className="project-more" href={project.links.liveDemo} target="_blank" rel="noreferrer">Live project <ExternalLink size={14} aria-hidden="true" /></a>}
                {project.links?.sourceCode && <a className="project-more" href={project.links.sourceCode} target="_blank" rel="noreferrer">Source code <ExternalLink size={14} aria-hidden="true" /></a>}
                {project.links?.setupGuide && <a className="project-more" href={project.links.setupGuide} target="_blank" rel="noreferrer">Setup guide <ExternalLink size={14} aria-hidden="true" /></a>}
                {project.status === 'In progress' && <button className="project-more" type="button" onClick={() => onRequestDemo(project)}>Ask about this project <ArrowRight size={14} aria-hidden="true" /></button>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}
