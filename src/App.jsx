import {
  ArrowUpRight,
  Award,
  ArrowRight,
  ArrowLeft,
  BriefcaseBusiness,
  Code2,
  FileText,
  Link,
  Mail,
  MapPin,
  Volume2,
  VolumeX,
  Wrench,
  Database,
  Sparkles,
  Menu,
  X as CloseIcon,
  Cat,
  Waves,
  Coffee,
  Music2,
  Laptop,
} from 'lucide-react'
import { Analytics } from '@vercel/analytics/react'
import { useEffect, useRef, useState } from 'react'
import ContactForm from './components/ContactForm'
import CertificationList from './components/CertificationList'
import CertificationsPage from './components/CertificationsPage'
import CustomCursor, { interactiveControlSelector } from './components/CustomCursor'
import PortfolioDialog from './components/PortfolioDialog'
import PortfolioChat from './components/PortfolioChat'
import ProjectsPage from './components/ProjectsPage'
import { portfolioData as data } from './data/portfolioData'

const navigation = [
  ['./readme', '#about'],
  ['git log', '#git-log'],
  ['stack', '#stack'],
  ['work', '#projects'],
  ['records', '#records'],
  ['status', '#status'],
  ['./contact', '#contact'],
]

const skillGroupIcons = {
  'Programming & Web Development': Code2,
  'Frameworks & Libraries': BriefcaseBusiness,
  Databases: Database,
  'Development Tools & Platforms': Link,
  'AI-Assisted Development Tools': Sparkles,
  'IT Support & Troubleshooting': Wrench,
  'Design & Systems Practice': Award,
}
const skillBrandIcons = {
  'Visual Studio Code': 'vscode',
  'Git & GitHub': 'github',
  Vercel: 'vercel',
  Canva: 'canva',
  Figma: 'figma',
  ChatGPT: 'openai',
  Claude: 'anthropic',
  'GitHub Copilot': 'githubcopilot',
}

function getPageFromHash() {
  if (window.location.hash.startsWith('#/projects')) return 'projects'
  if (window.location.hash.startsWith('#/certifications')) return 'certifications'
  return 'home'
}

function Panel({ id, icon: Icon, title, className = '', action, isHighlighted = false, children }) {
  return (
    <section className={`panel ${className}${isHighlighted ? ' section-highlighted' : ''}`} id={id}>
      <div className="panel-heading">
        <span className="panel-icon"><Icon size={15} aria-hidden="true" /></span>
        <h2>{title}</h2>
        {action}
      </div>
      {children}
    </section>
  )
}

export default function App() {
  const [page, setPage] = useState(getPageFromHash)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeNav, setActiveNav] = useState('')
  const [soundEnabled, setSoundEnabled] = useState(() => {
    const savedPreference = window.localStorage.getItem('portfolio-hover-sound')
      || window.localStorage.getItem('portfolio-click-sound')
    return savedPreference !== 'off'
  })
  const [highlightedSection, setHighlightedSection] = useState('')
  const [activeCertificate, setActiveCertificate] = useState(null)
  const [contactPrefill, setContactPrefill] = useState(null)
  const audioContextRef = useRef(null)
  const audioUnlockedRef = useRef(false)
  const audioUnlockingRef = useRef(false)
  const highlightTimeoutRef = useRef(null)

  useEffect(() => {
    function syncPageFromHash() {
      setPage(getPageFromHash())
      setMobileMenuOpen(false)
      const targetId = window.location.hash.slice(1)
      if (targetId && !targetId.startsWith('/')) flashSection(targetId)
    }

    window.addEventListener('hashchange', syncPageFromHash)
    return () => {
      window.removeEventListener('hashchange', syncPageFromHash)
      window.clearTimeout(highlightTimeoutRef.current)
    }
  }, [])

  useEffect(() => {
    window.localStorage.setItem('portfolio-hover-sound', soundEnabled ? 'on' : 'off')
  }, [soundEnabled])

  useEffect(() => {
    const route = window.location.hash
    if (!route.startsWith('#/projects#')) return
    const targetId = route.split('#')[2]
    if (targetId) window.setTimeout(() => document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' }), 80)
  }, [page])

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const selector = page === 'projects' ? '.project-page-item' : '.panel'
    const elements = [...document.querySelectorAll(selector)]
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.08 })
    elements.forEach((element) => {
      element.classList.add('scroll-reveal')
      observer.observe(element)
    })
    return () => observer.disconnect()
  }, [page])

  useEffect(() => {
    if (page !== 'home' || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActiveNav(entry.target.id) })
    }, { rootMargin: '-20% 0px -65% 0px' })
    navigation.forEach(([, href]) => {
      const section = document.getElementById(href.slice(1))
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [page])

  function flashSection(id) {
    window.clearTimeout(highlightTimeoutRef.current)
    setHighlightedSection(id)
    highlightTimeoutRef.current = window.setTimeout(() => setHighlightedSection(''), 1500)
  }

  function prepareAudio() {
    if (!window.AudioContext) return

    const AudioContextConstructor = window.AudioContext
    const context = audioContextRef.current || new AudioContextConstructor()
    audioContextRef.current = context

    if (context.state === 'suspended') {
      if (audioUnlockingRef.current) return
      audioUnlockingRef.current = true
      context.resume().then(() => {
        audioUnlockedRef.current = true
      }).catch((error) => {
        if (error.name !== 'NotAllowedError') console.error('Could not enable hover sounds.', error)
      }).finally(() => {
        audioUnlockingRef.current = false
      })
      return
    }

    audioUnlockedRef.current = true
  }

  function playHoverSound() {
    const context = audioContextRef.current
    if (!soundEnabled || !audioUnlockedRef.current || !context || context.state !== 'running') return

    const now = context.currentTime
    const notes = [
      { frequency: 880, delay: 0, duration: 0.038 },
      { frequency: 1_174.66, delay: 0.034, duration: 0.042 },
      { frequency: 1_567.98, delay: 0.071, duration: 0.06 },
    ]

    notes.forEach(({ frequency, delay, duration }) => {
      const start = now + delay
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.type = 'triangle'
      oscillator.frequency.setValueAtTime(frequency, start)
      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.linearRampToValueAtTime(0.045, start + 0.004)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
      oscillator.connect(gain)
      gain.connect(context.destination)
      oscillator.start(start)
      oscillator.stop(start + duration)
    })
  }

  function handlePointerDownCapture(event) {
    if (soundEnabled && event.pointerType === 'mouse') prepareAudio()
  }

  function handleControlPointerOver(event) {
    if (!soundEnabled || event.pointerType !== 'mouse') return
    if (!(event.target instanceof Element)) return

    const control = event.target.closest(interactiveControlSelector)
    if (!control) return
    if (event.relatedTarget instanceof Node && control.contains(event.relatedTarget)) return
    playHoverSound()
  }

  function handleSoundToggle() {
    const nextEnabled = !soundEnabled
    setSoundEnabled(nextEnabled)
    if (nextEnabled) prepareAudio()
  }

  const studyItems = [
    ...data.education.map((item) => ({
      title: item.degree,
      subtitle: item.school,
      detail: item.period,
    })),
    // ...data.activities.map((item) => ({
    //   title: item.role,
    //   subtitle: item.organization,
    //   detail: item.period,
    // })),
  ]
  function requestProjectDemo(project) {
    setContactPrefill({
      id: `${project.id}-${Date.now()}`,
      message: `Hi Grace, I’d like to request a demo of ${project.name}. Please let me know if one is available.`,
    })
    window.setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  return (
    <div
      className="portfolio"
      onPointerDownCapture={handlePointerDownCapture}
      onPointerOverCapture={handleControlPointerOver}
    >
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label={`${data.name} home`}>
          <span>grace@portfolio:~</span><i>$</i>
        </a>
        {page !== 'home'
          ? <nav className="nav-links archive-navigation" aria-label="Archive navigation"><a className="archive-back-link" href="#home"><ArrowLeft size={14} aria-hidden="true" /> Back to portfolio</a></nav>
          : <nav className={`nav-links${mobileMenuOpen ? ' is-open' : ''}`} id="main-navigation" aria-label="Main navigation">
            {navigation.map(([label, href]) => (
              <a key={href} href={href} className={activeNav === href.slice(1) ? 'active' : ''} aria-current={activeNav === href.slice(1) ? 'location' : undefined} onClick={() => { flashSection(href.slice(1)); setMobileMenuOpen(false) }}>{label}</a>
            ))}
          </nav>}
        {page === 'home' && (
          <button className="mobile-menu-toggle" type="button" aria-expanded={mobileMenuOpen} aria-controls="main-navigation" onClick={() => setMobileMenuOpen((open) => !open)}>
            {mobileMenuOpen ? <CloseIcon size={15} aria-hidden="true" /> : <Menu size={15} aria-hidden="true" />}
            <span>{mobileMenuOpen ? 'Close' : 'Menu'}</span>
          </button>
        )}
        <div className="topbar-actions">
          <button
            className="sound-toggle"
            type="button"
            aria-label="Hover sounds"
            aria-pressed={soundEnabled}
            title={soundEnabled ? 'Turn hover sounds off' : 'Turn hover sounds on'}
            onClick={handleSoundToggle}
          >
            {soundEnabled ? <Volume2 size={14} aria-hidden="true" /> : <VolumeX size={14} aria-hidden="true" />}
            {/* <span>sound {soundEnabled ? 'on' : 'off'}</span> */}
          </button>
          <a className="topbar-contact" href={data.github} target="_blank" rel="noreferrer" aria-label="Grace's GitHub profile">
            portal <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          {data.resumePdf
            ? <a className="resume-link" href={data.resumePdf} target="_blank" rel="noreferrer" aria-label="Open resume PDF">resume.pdf <ArrowUpRight size={13} aria-hidden="true" /></a>
            : <span className="resume-unavailable" aria-disabled="true" title="Add your resume PDF to public/resume and set its path in portfolioData.js">resume.pdf</span>}
        </div>
      </header>

      {page === 'projects'
        ? <ProjectsPage projects={data.projects} onRequestDemo={requestProjectDemo} />
        : page === 'certifications'
          ? <CertificationsPage certifications={data.certifications} onViewCertificate={setActiveCertificate} />
          : <main className="dashboard" id="home">
            <section className="profile-card" aria-labelledby="profile-name">
              <div className="profile-layout">
                <div className="hero-portrait">
                  {data.portrait
                    ? <img src={data.portrait} alt={`Portrait of ${data.name}`} />
                    : <div className="hero-portrait-placeholder" role="img" aria-label="Portrait photo placeholder for Grace Faith Musa"><span>GFM</span><small>Add portrait<br />to public/images/grace-portrait.jpg</small></div>}
                </div>
                <div className="profile-main">
                  <div className="profile-copy">
                    <p className="profile-terminal"><span>grace@portfolio:~$</span> whoami</p>
                    <div className="profile-name-line">
                      <h1 id="profile-name"><span>{data.name}</span><span className="terminal-caret" aria-hidden="true" /></h1>
                    </div>
                    <p className="profile-role">{data.role} <span>·</span> Aspiring IT Professional</p>
                    <p className="profile-location"><MapPin size={13} aria-hidden="true" /> {data.location}</p>
                  </div>
                  <div className="profile-actions">
                    <a className="button button-primary" href={`mailto:${data.email}`}>
                      <Mail size={14} aria-hidden="true" /> Email me
                    </a>
                    <a className="button button-secondary" href="#/projects">
                      <BriefcaseBusiness size={14} aria-hidden="true" /> Projects
                    </a>
                    {data.resumePdf
                      ? <a className="button button-secondary" href={data.resumePdf} target="_blank" rel="noreferrer">
                        <FileText size={14} aria-hidden="true" /> Resume <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                      : <span className="button button-secondary resume-shortcut-disabled" aria-disabled="true" title="Add your resume PDF to public/resume and set its path in portfolioData.js">
                        <FileText size={14} aria-hidden="true" /> Resume PDF
                      </span>}
                    {/* <a className="button button-secondary" href={data.github} target="_blank" rel="noreferrer">
                      <Code2 size={14} aria-hidden="true" /> GitHub <ArrowUpRight size={12} aria-hidden="true" />
                    </a> */}
                  </div>
                </div>
                <aside className={`right-now-panel${highlightedSection === 'status' ? ' section-highlighted' : ''}`} aria-labelledby="right-now-title">
                  <p className="right-now-label" id="right-now-title">// right now</p>
                  <p className="current-status" id="status"><i /> {data.currentStatus}</p>
                  <p className="current-work-label">BUILDING</p>
                  <h2>{data.currentWork.name}</h2>
                  <p className="current-work-description">{data.currentWork.description}</p>
                  <span className="current-work-state">{data.currentWork.status}</span>
                </aside>
              </div>
            </section>

            <div className="panel-grid">
              <Panel id="about" icon={BriefcaseBusiness} title="About" className="about-panel" isHighlighted={highlightedSection === 'about'}>
                <p className="about-lead">I am a fourth-year Information Technology student who enjoys exploring technology, learning new things, and finding practical ways to solve problems. I am interested in web development, IT support, and how technology can be used to create useful solutions.</p>
                <p className="panel-copy">
                  Through my academic and personal projects, I've gained experience in <b>web development</b>, <b>interface design</b>, <b>database management</b>, and <b>system planning</b>.
                  I enjoy figuring out how things work, <b>troubleshooting technical issues</b>, and turning ideas into working solutions.
                  <br></br>I'm also curious about <b>emerging technologies</b>, particularly <b>AI</b>,
                  and explore <b>AI-assisted tools</b> to support my learning, experimentation, and development process.
                  I'm always open to learning new things, trying different tools, and improving my skills along the way.
                </p>
                <div className="goal-note"><span className="goal-dot" /> Growing through practice, curiosity, and continuous learning.</div>
              </Panel>

              <Panel id="git-log" icon={Award} title="Education" className="background-panel" isHighlighted={highlightedSection === 'git-log'}>
                <div className="timeline">
                  {studyItems.map((item) => (
                    <article className="timeline-item" key={`${item.title}-${item.detail}`}>
                      <span className="timeline-dot" />
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.subtitle}</p>
                        <small>{item.detail}</small>
                      </div>
                    </article>
                  ))}
                </div>
              </Panel>

              <Panel id="stack" icon={Code2} title="Technical Skills and Tools" className="stack-panel" isHighlighted={highlightedSection === 'stack'}>
                <div className="stack-groups">
                  {Object.entries(data.skills).map(([group, skills]) => (
                    <div className="stack-row" key={group}>
                      <h3>{(() => { const Icon = skillGroupIcons[group] || Code2; return <><Icon size={14} aria-hidden="true" /> {group}</> })()}</h3>
                      <div className="tags">{skills.map((skill) => <span className="skill-chip" key={skill}>{skillBrandIcons[skill] && <img src={`https://cdn.simpleicons.org/${skillBrandIcons[skill]}`} alt="" aria-hidden="true" loading="lazy" onError={(event) => event.currentTarget.remove()} />}{skill}</span>)}</div>
                    </div>
                  ))}
                </div>
              </Panel>

              <Panel
                id="projects"
                icon={BriefcaseBusiness}
                title="Recent projects"
                className="projects-panel"
                isHighlighted={highlightedSection === 'projects'}
                action={(
                  <a className="panel-action" href="#/projects" aria-label={`View all ${data.projects.length} projects`}>
                    View all <span className="panel-action-count">{String(data.projects.length).padStart(2, '0')}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </a>
                )}
              >
                <div className="project-list">
                  {data.projects.filter((project) => project.recent).map((project) => (
                    <a className="project-item" key={project.id} href={`#/projects#project-${project.id}`} aria-label={`View ${project.name} on the projects page`}>
                      {project.images?.[0]
                        ? <img className="project-mark-image" src={project.images[0]} alt="" />
                        : <span className={`project-mark ${project.visual}`} aria-hidden="true">
                          {project.name.split(' ').map((word) => word[0]).join('')}
                        </span>}
                      <div className="project-copy">
                        <div className="project-title-line">
                          <h3>{project.name}</h3>
                          <span>{project.year}</span>
                        </div>
                        <p className="project-full-name">{project.fullName}</p>
                        <p>{project.description}</p>
                        <div className="tags project-tags">
                          {project.technologies.slice(0, 4).map((tech) => <span key={tech}>{tech}</span>)}
                        </div>
                        <span className="project-more">Full project details <ArrowRight size={14} aria-hidden="true" /></span>
                      </div>
                    </a>
                  ))}
                </div>
              </Panel>

              <Panel
                id="records"
                icon={Award}
                title="Certifications"
                className="certifications-panel"
                isHighlighted={highlightedSection === 'records'}
                action={(
                  <a className="panel-action" href="#/certifications" aria-label={`View all ${data.certifications.length} certifications`}>
                    View all <span className="panel-action-count">{String(data.certifications.length).padStart(2, '0')}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </a>
                )}
              >
                <CertificationList certifications={data.certifications} onView={setActiveCertificate} />
                {/* <h3 className="activities-title">Leadership & activities</h3>
            {data.activities.map((item) => (
              <p className="activity-item" key={item.role}>
                <strong>{item.role}</strong><span>{item.organization} · {item.period}</span>
              </p>
            ))} */}
              </Panel>
            </div>

            <section className={`contact-panel${highlightedSection === 'contact' ? ' section-highlighted' : ''}`} id="contact">
              <div className="contact-copy">
                <span className="contact-eyebrow">LET’S CONNECT</span>
                <h2>Have an opportunity in mind?</h2>
                <p>I'm currently open to OJT opportunities where I can gain hands-on experience, apply my technical skills, and learn from a professional team in the IT field. I'd also be happy to connect regarding freelance projects and collaborations.</p>
                <a className="contact-email" href={`mailto:${data.email}`}>{data.email} <ArrowUpRight size={17} /></a>
                <div className="social-links">
                  <a href={data.github} target="_blank" rel="noreferrer"><Code2 size={15} aria-hidden="true" /> GitHub</a>
                  <a href={data.linkedin} target="_blank" rel="noreferrer"><Link size={15} aria-hidden="true" /> LinkedIn</a>
                  <a href={data.instagram} target="_blank" rel="noreferrer"><Link size={15} aria-hidden="true" /> Instagram</a>
                  <a href={data.facebook} target="_blank" rel="noreferrer"><Link size={15} aria-hidden="true" /> Facebook</a>
                </div>
              </div>
              <ContactForm prefillRequest={contactPrefill} />
            </section>


          </main>}
      <footer className="site-footer">
        <a className="wordmark" href="#home"><span>{data.initials}</span><i>.</i></a>
        <p>Designed & built with curiosity.</p>
        <div className="footer-pet-note" aria-label="Things Grace likes: a cat, the sea, coffee, music, and a laptop">
          <Cat size={15} aria-hidden="true" />
          <Waves size={15} aria-hidden="true" />
          <Coffee size={14} aria-hidden="true" />
          <Music2 size={14} aria-hidden="true" />
          <Laptop size={15} aria-hidden="true" />
          <span className="footer-like-mark">= <b aria-hidden="true">♡</b></span>
        </div>
        <span>© {new Date().getFullYear()} {data.name}</span>
      </footer>
      <PortfolioDialog
        id="certificate-preview"
        title={activeCertificate?.name || 'Certificate preview'}
        isOpen={Boolean(activeCertificate)}
        onClose={() => setActiveCertificate(null)}
        className="certificate-dialog"
      >
        {activeCertificate && (
          <div className="certificate-preview">
            <div className="certificate-image-frame">
              {activeCertificate.image
                ? <img src={activeCertificate.image} alt={`${activeCertificate.name} certificate`} />
                : <div className="certificate-image-placeholder">
                  <Award size={42} aria-hidden="true" />
                  <strong>Certificate scan not added yet</strong>
                  <span>{activeCertificate.provider} · {activeCertificate.year}</span>
                  <code>public/images/certifications/{activeCertificate.id}.jpg</code>
                </div>}
            </div>
            <div className="certificate-caption">
              <div><h3>{activeCertificate.name}</h3><p>{activeCertificate.provider}</p></div>
              <span>{activeCertificate.year}</span>
            </div>
          </div>
        )}
      </PortfolioDialog>

      <PortfolioChat welcomeEnabled={page === 'home'} />
      <CustomCursor />
      <Analytics />
    </div>
  )
}
