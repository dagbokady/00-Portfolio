import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import {
  PAGE_LANGUAGES,
  lang,
  ui,
  identity,
  about,
  research,
  projects,
  experience,
  skills,
  certifications,
  references,
  socials,
  linksName,
  linksPhoto,
} from './data/index.js'
import Education from './Education.jsx'

// Les pages détaillées ne sont chargées que lorsqu'on les ouvre : l'accueil reste léger
const Research = lazy(() => import('./Research.jsx'))
const PromptQA = lazy(() => import('./PromptQA.jsx'))
const CodEval = lazy(() => import('./Projects.jsx').then((m) => ({ default: m.CodEval })))
const EsaticShare = lazy(() => import('./Projects.jsx').then((m) => ({ default: m.EsaticShare })))
const CantineVatel = lazy(() => import('./Projects.jsx').then((m) => ({ default: m.CantineVatel })))
const Finanza = lazy(() => import('./Projects.jsx').then((m) => ({ default: m.Finanza })))

// Langues proposées : français, anglais, japonais, chinois et russe sont de vraies pages
// (/, /en, /ja, /zh, /ru) ; espagnol et allemand sont traduits depuis le français par Google Traduction
const LANGUAGES = [
  { code: 'fr', label: 'Français' },
  { code: 'en', label: 'English' },
  { code: 'ja', label: '日本語' },
  { code: 'zh-CN', label: '中文' },
  { code: 'ru', label: 'Русский' },
  { code: 'es', label: 'Español' },
  { code: 'de', label: 'Deutsch' },
]

// Icônes en couleur : vrais logos pour GitHub, LinkedIn et Gmail, dessins multicolores pour le reste
const ICONS = {
  translate: (
    <>
      <rect x="1" y="1" width="14" height="14" rx="2.5" fill="#4285F4" />
      <text x="8" y="11.6" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">文</text>
      <rect x="9" y="9" width="14" height="14" rx="2.5" fill="#fff" stroke="#DADCE0" />
      <text x="16" y="20.2" textAnchor="middle" fontSize="10" fontWeight="700" fill="#4285F4" fontFamily="Arial, sans-serif">A</text>
    </>
  ),
  pin: (
    <>
      <path fill="#EA4335" d="M12 1.5a7.5 7.5 0 0 0-7.5 7.5c0 5.6 7.5 13.5 7.5 13.5s7.5-7.9 7.5-13.5A7.5 7.5 0 0 0 12 1.5Z" />
      <path fill="#B31412" d="M12 22.5s7.5-7.9 7.5-13.5c0-1.3-.33-2.53-.92-3.6L12 12v10.5Z" opacity=".35" />
      <circle cx="12" cy="9" r="2.8" fill="#fff" />
    </>
  ),
  phone: (
    <path fill="#34A853" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.58.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.6 21 3 13.4 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02L6.6 10.8Z" />
  ),
  mail: (
    <g transform="scale(.5)">
      <path fill="#4CAF50" d="M45 16.2l-5 2.75-5 4.75V40h7c1.66 0 3-1.34 3-3V16.2z" />
      <path fill="#1E88E5" d="M3 16.2l3.61 1.71L13 23.7V40H6c-1.66 0-3-1.34-3-3V16.2z" />
      <path fill="#E53935" d="M35 11.2 24 19.45 13 11.2l-1 5.8 1 6.7 11 8.25 11-8.25 1-6.7z" />
      <path fill="#C62828" d="M3 12.3v3.9l10 7.5V11.2L9.88 8.86A4.3 4.3 0 0 0 7.3 8 4.3 4.3 0 0 0 3 12.3z" />
      <path fill="#FBC02D" d="M45 12.3v3.9l-10 7.5V11.2l3.12-2.34A4.3 4.3 0 0 1 40.7 8 4.3 4.3 0 0 1 45 12.3z" />
    </g>
  ),
  github: (
    <path
      fill="currentColor"
      d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"
    />
  ),
  linkedin: (
    <>
      <rect x="1" y="1" width="22" height="22" rx="3" fill="#0A66C2" />
      <path
        fill="#fff"
        d="M6.94 5.5a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5ZM5.4 10.1h3.08V19H5.4v-8.9Zm4.99 0h2.95v1.22h.04c.41-.78 1.42-1.6 2.92-1.6 3.13 0 3.7 2.06 3.7 4.73V19h-3.08v-4.33c0-1.03-.02-2.36-1.44-2.36-1.44 0-1.66 1.12-1.66 2.28V19h-3.08v-8.9Z"
      />
    </>
  ),
  instagram: (
    <>
      <defs>
        <linearGradient id="instagram-gradient" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#FEDA75" />
          <stop offset=".3" stopColor="#FA7E1E" />
          <stop offset=".6" stopColor="#D62976" />
          <stop offset="1" stopColor="#4F5BD5" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="22" height="22" rx="6" fill="url(#instagram-gradient)" />
      <rect x="5" y="5" width="14" height="14" rx="4.2" fill="none" stroke="#fff" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.3" fill="none" stroke="#fff" strokeWidth="1.8" />
      <circle cx="16.1" cy="7.9" r="1.1" fill="#fff" />
    </>
  ),
  tiktok: (
    <>
      <rect x="1" y="1" width="22" height="22" rx="6" fill="#000" />
      <g fill="none" strokeWidth="2.3">
        <path stroke="#25F4EE" d="M12.3 5v9.3a2.7 2.7 0 1 1-2.7-2.7M12.3 5c.2 2.2 1.8 3.8 4 4" />
        <path stroke="#FE2C55" d="M13.5 6v9.3a2.7 2.7 0 1 1-2.7-2.7M13.5 6c.2 2.2 1.8 3.8 4 4" />
        <path stroke="#fff" d="M12.9 5.5v9.3a2.7 2.7 0 1 1-2.7-2.7M12.9 5.5c.2 2.2 1.8 3.8 4 4" />
      </g>
    </>
  ),
  file: (
    <>
      <path fill="#E53935" d="M5 1.5h9.5L20 7v14.5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-19a1 1 0 0 1 1-1Z" />
      <path fill="#FFCDD2" d="M14.5 1.5V7H20l-5.5-5.5Z" />
      <text x="12" y="17.5" textAnchor="middle" fontSize="6.2" fontWeight="700" fill="#fff" fontFamily="Arial, sans-serif">PDF</text>
    </>
  ),
}

// Drapeaux dessinés en SVG : les émojis drapeaux ne s'affichent pas sous Windows
const FLAGS = {
  fr: (
    <>
      <rect width="10" height="20" fill="#002395" />
      <rect x="10" width="10" height="20" fill="#fff" />
      <rect x="20" width="10" height="20" fill="#ED2939" />
    </>
  ),
  gb: (
    <>
      <rect width="30" height="20" fill="#012169" />
      <path d="M0 0 30 20M30 0 0 20" stroke="#fff" strokeWidth="4" />
      <path d="M0 0 30 20M30 0 0 20" stroke="#C8102E" strokeWidth="1.6" />
      <path d="M15 0v20M0 10h30" stroke="#fff" strokeWidth="6" />
      <path d="M15 0v20M0 10h30" stroke="#C8102E" strokeWidth="3.4" />
    </>
  ),
  jp: (
    <>
      <rect width="30" height="20" fill="#fff" />
      <circle cx="15" cy="10" r="6" fill="#BC002D" />
    </>
  ),
}

function Flag({ code }) {
  return (
    <svg className="flag" viewBox="0 0 30 20" aria-hidden="true">
      {FLAGS[code]}
    </svg>
  )
}

function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      {ICONS[name]}
    </svg>
  )
}

function Section({ id, title, children }) {
  return (
    <section id={id}>
      <h2 className="section-title"><span className="section-tab">{title}</span></h2>
      {children}
    </section>
  )
}

function currentLanguage() {
  if (lang !== 'fr') return lang
  const match = document.cookie.match(/googtrans=\/fr\/([^;]+)/)
  return match ? match[1] : 'fr'
}

// Google Traduction lit le cookie « googtrans » au chargement : on le règle puis on recharge.
function setLanguage(code) {
  const host = window.location.hostname
  const expired = 'expires=Thu, 01 Jan 1970 00:00:00 GMT'
  document.cookie = `googtrans=; path=/; ${expired}`
  document.cookie = `googtrans=; path=/; domain=${host}; ${expired}`
  document.cookie = `googtrans=; path=/; domain=.${host}; ${expired}`
  // Langue qui a sa propre page (le français garde la page détaillée en cours)
  if (PAGE_LANGUAGES[code] && code !== 'fr') return window.location.assign(PAGE_LANGUAGES[code].path)
  if (code !== 'fr') document.cookie = `googtrans=/fr/${code}; path=/`
  // Depuis une version traduite à la main, on repart de la page française
  if (lang !== 'fr') window.location.assign('/')
  else window.location.reload()
}

function useGoogleTranslate() {
  useEffect(() => {
    // Les versions traduites à la main ne passent pas par Google Traduction
    if (lang !== 'fr' || document.getElementById('google-translate-script')) return
    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: 'fr',
          includedLanguages: LANGUAGES.map((l) => l.code).join(','),
          autoDisplay: false,
        },
        'google_translate_element',
      )
    }
    const script = document.createElement('script')
    script.id = 'google-translate-script'
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'
    document.body.appendChild(script)
  }, [])
}

function LanguagePicker() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const active = currentLanguage()
  useGoogleTranslate()

  useEffect(() => {
    if (!open) return
    const close = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [open])

  return (
    <div className="lang notranslate" ref={ref} translate="no">
      <button
        className="lang-button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={ui.translate}
        title={ui.translate}
      >
        <Icon name="translate" />
      </button>
      {open && (
        <ul className="lang-menu">
          {LANGUAGES.map((lang) => (
            <li key={lang.code}>
              <button
                className={lang.code === active ? 'active' : ''}
                onClick={() => setLanguage(lang.code)}
              >
                {lang.label}
              </button>
            </li>
          ))}
        </ul>
      )}
      <div id="google_translate_element" hidden />
    </div>
  )
}

// Adresse de la page, sans barre oblique finale
const path = window.location.pathname.replace(/\/+$/, '')

// Sur une page détaillée, les liens ramènent aux sections de la page d'accueil
function TopNav({ home }) {
  const base = home ? '' : '/'
  return (
    <nav className="topnav">
      <div className="topnav-inner">
        <div className="topnav-links">
          <a href={`${base}#top`} className="brand">{ui.home}</a>
          {ui.nav.map((item) => (
            <a key={item.id} href={`${base}#${item.id}`}>{item.label}</a>
          ))}
          <a href="/liens">{ui.links}</a>
        </div>
        <LanguagePicker />
      </div>
    </nav>
  )
}

const contactHref = `mailto:${identity.email}?subject=${encodeURIComponent(ui.contactSubject)}`

// Bandeau visible dès l'arrivée : disponibilité pour le stage et contact direct
function AvailabilityBanner() {
  return (
    <div className="availability" role="status">
      <div className="availability-inner">
        <span className="availability-text">{ui.available}</span>
        <a className="cta-button cta-primary availability-cta" href={contactHref}>
          <Icon name="mail" />
          {ui.contact}
        </a>
      </div>
    </div>
  )
}

// Affiche le nom en toutes lettres tant que le fichier du logo n'est pas présent
function CompanyLogo({ src, name }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <span className="logo-fallback">{name}</span>
  return <img src={src} alt={name} onError={() => setFailed(true)} />
}

// Masqué tant que le fichier du logo n'est pas présent
function SchoolLogo({ src }) {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  return <img className="school-logo" src={src} alt="ESATIC" onError={() => setFailed(true)} />
}

// Photo dans son cadre doré
function Avatar({ src = identity.photo }) {
  return (
    <div className="avatar-wrap">
      <img className="gold-frame" src="/files/cadre-dore.webp" alt="" aria-hidden="true" />
      <img className="avatar" src={src} alt={identity.name} />
    </div>
  )
}

// La colonne de gauche défile au même rythme que la page : quand on arrive en bas à droite,
// elle est arrivée en bas elle aussi
function Sidebar() {
  const ref = useRef(null)
  useEffect(() => {
    const sync = () => {
      const aside = ref.current
      const pageRange = document.documentElement.scrollHeight - window.innerHeight
      const asideRange = aside.scrollHeight - aside.clientHeight
      if (pageRange <= 0 || asideRange <= 0) return
      aside.scrollTop = (window.scrollY / pageRange) * asideRange
    }
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    return () => {
      window.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
    }
  }, [])
  return (
    <aside className="sidebar" ref={ref}>
      {/* En haut de la colonne : photo, titre, langues. Sur téléphone, reste avant le contenu */}
      <div className="side-head">
        <Avatar />
        <h1 className="name">{identity.name}</h1>
        <div className="role">{identity.role}</div>
        <div className="degree">{identity.degree}</div>
        <SchoolLogo src={identity.schoolLogo} />
        <p className="bio">
          {identity.bio.map((line, i) => (
            <span key={i} className="bio-line">{line}</span>
          ))}
        </p>
        <ul className="side-languages">
          {identity.languages.map((lang) => (
            <li key={lang.label}>
              {lang.label}
              <Flag code={lang.flag} />
            </li>
          ))}
        </ul>
        {/* Sur téléphone : le bouton contact passe ici, juste avant « À propos » */}
        <a className="cta-button cta-primary side-contact" href={contactHref}>
          <Icon name="mail" />
          {ui.contact}
        </a>
      </div>
      {/* Compétences transversales, contacts et CV : sur téléphone, passent en bas de page */}
      <div className="side-footer">
        <h2 className="side-title">{ui.softSkills}</h2>
        <ul className="side-soft-skills">
          {identity.softSkills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
        <ul className="side-links">
          <li><Icon name="pin" />{identity.location}</li>
          <li>
            <Icon name="mail" />
            <a href={`mailto:${identity.email}`}>{ui.email}</a>
          </li>
          <li>
            <Icon name="phone" />
            <a href={`tel:${identity.phone.replace(/\s/g, '')}`}>{identity.phone}</a> · <a href={`https://wa.me/${identity.phone.replace(/\D/g, '')}`} {...external('https://wa.me/')}>WhatsApp</a>
          </li>
          {identity.links.map((link) => (
            <li key={link.href}>
              <Icon name={link.icon} />
              <a href={link.href} {...external(link.href)}>{link.label}</a>
            </li>
          ))}
        </ul>
        <a className="cta-button cta-primary" href={identity.cv} download>
          <Icon name="file" />
          {ui.downloadCv}
        </a>
      </div>
    </aside>
  )
}

// Les liens vers une autre page du site restent dans l'onglet courant
function external(href) {
  return href.startsWith('/') ? {} : { target: '_blank', rel: 'noreferrer' }
}

// Année de début, titre, lieu, auteurs, encadrement, puis le lien vers la recherche
function Paper({ paper }) {
  return (
    <li className="paper">
      <span className="venue-tag">[{paper.year}]</span>{' '}
      <a className="paper-title" href={paper.page}>{paper.title}</a>.{' '}
      {paper.venue}{paper.status && ` (${paper.status})`}.{' '}
      <em className="paper-authors">{paper.authors}</em>{paper.supervisor && `, ${paper.supervisor}`}.{' '}
      {paper.links.map((link) => (
        <a key={link.href} className="paper-link" href={link.href} {...external(link.href)}>
          {link.label}
        </a>
      ))}
    </li>
  )
}

// Les sections montent légèrement en apparaissant, une seule fois
function useSectionReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const sections = [...document.querySelectorAll('.content > section')]
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    sections.forEach((section) => {
      section.classList.add('reveal')
      observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])
}

// Bouton « Voir » en fin de description : ouvre un petit menu (détails, site, dépôt)
function ProjectMenu({ project }) {
  const [open, setOpen] = useState(false)
  const [alignRight, setAlignRight] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    if (!open) return undefined
    const close = (e) => { if (!ref.current?.contains(e.target)) setOpen(false) }
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])
  const items = [
    project.page && { href: project.page, label: ui.more },
    project.url && { href: project.url, label: ui.site, external: true },
    project.repo && { href: project.repo, label: ui.repo, external: true },
  ].filter(Boolean)
  return (
    <span className="project-menu" ref={ref}>
      <button type="button" className="view-button" aria-expanded={open} onClick={(e) => {
          // Si le bouton est trop près du bord droit, le menu s'ouvre vers la gauche
          setAlignRight(e.currentTarget.getBoundingClientRect().left + 240 > window.innerWidth)
          setOpen(!open)
        }}>
        {ui.view}
        <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
      </button>
      {open && (
        <span className={alignRight ? 'view-menu view-menu-right' : 'view-menu'} role="menu">
          {items.map((item) => (
            <a
              key={item.href}
              role="menuitem"
              href={item.href}
              {...(item.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              onClick={() => setOpen(false)}
            >
              {item.label.charAt(0).toUpperCase() + item.label.slice(1)}
              {item.external && <span className="view-ext" aria-hidden="true">↗</span>}
            </a>
          ))}
        </span>
      )}
    </span>
  )
}

function Home() {
  useSectionReveal()
  return (
    <>
      <a className="skip-link" href="#main">{ui.skip}</a>
      <TopNav home />
      <AvailabilityBanner />
      <div className="layout" id="top">
        <Sidebar />
        <main className="content" id="main">
          <Section id="about" title={ui.sections.about}>
            <p>{about.intro}</p>
            <p>{about.interests}</p>
            <ul className="topics">
              {about.topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
            <p>
              {ui.email} : <a href={`mailto:${identity.email}`}>{identity.email}</a>
              <br />
              <a href={`tel:${identity.phone.replace(/\s/g, '')}`}>{identity.phone}</a> · <a href={`https://wa.me/${identity.phone.replace(/\D/g, '')}`} {...external('https://wa.me/')}>WhatsApp</a>
              <br />
              {ui.location} : {identity.location}
            </p>
          </Section>

          <Section id="projects" title={ui.sections.projects}>
            <ol className="papers">
              {projects.map((p) => (
                <li key={p.title} className="paper">
                  <span className="venue-tag">[{p.tag}]</span>{' '}
                  {p.page ? <a className="project-title" href={p.page}><strong>{p.title}</strong></a> : <strong>{p.title}</strong>}.
                  <div className="project-text">
                    {p.text} <ProjectMenu project={p} />
                  </div>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="research" title={ui.sections.research}>
            <ol className="papers">
              {research.map((paper) => (
                <Paper key={paper.title} paper={paper} />
              ))}
            </ol>
          </Section>

          <Section id="experience" title={ui.sections.experience}>
            <h3 className="sub-title">{ui.experience}</h3>
            <ul className="timeline">
              {experience.map((e) => (
                <li key={e.title} className="experience">
                  <span className="date-label">{e.date}</span>
                  <div className="experience-row">
                    <div className="experience-text">
                      <strong>{e.title}</strong>, {e.org}. {e.text}
                    </div>
                    {e.logo && (
                      <div className="experience-logo">
                        <CompanyLogo src={e.logo} name={e.logoAlt} />
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <h3 className="sub-title">{ui.skills}</h3>
            <ul className="topics">
              {skills.map((group) => (
                <li key={group.name}>
                  <strong>{group.name}</strong> : {group.items.join(', ')}
                </li>
              ))}
            </ul>

            <h3 className="sub-title">{ui.certifications}</h3>
            <ul className="topics">
              {certifications.map((c) => (
                <li key={c.href}>
                  {c.title}{' '}
                  <a className="paper-link" href={c.href} target="_blank" rel="noreferrer">[{ui.certificate}]</a>
                </li>
              ))}
            </ul>

            <h3 className="sub-title">{ui.education}</h3>
            <Education />

            <h3 className="sub-title">{ui.references}</h3>
            <ul className="topics">
              {references.map((r) => (
                <li key={r.email}>
                  <strong>{r.name}</strong>, {r.role} ·{' '}
                  <a href={`mailto:${r.email}`}>{r.email}</a>
                </li>
              ))}
            </ul>
          </Section>

          <footer className="footer">
            © {new Date().getFullYear()} {identity.name} · {identity.fullName} (Phanuel Dagbo, Kady Dagbo)
          </footer>
        </main>
      </div>
    </>
  )
}

// Page « Liens » : tous les réseaux au même endroit (contenu : `socials` dans data/portfolio.jsx)
function Links() {
  return (
    <main className="links-page">
      <Avatar src={linksPhoto} />
      <h1 className="name">{linksName}</h1>
      <div className="role">{identity.role}</div>
      <ul className="links-list">
        {socials.map((link) => (
          <li key={link.href}>
            <a className="link-card" href={link.href} {...external(link.href)}>
              <Icon name={link.icon} />
              <span className="link-label">{link.label}</span>
              <span className="link-handle notranslate" translate="no">{link.handle}</span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  )
}

// Chaque page détaillée a sa propre adresse ; vercel.json renvoie ces adresses vers index.html
const PAGES = {
  '/recherche/promptqa': PromptQA,
  '/recherche/codeval': Research,
  '/projets/codeval': CodEval,
  '/projets/esaticshare': EsaticShare,
  '/projets/cantine-vatel': CantineVatel,
  '/projets/finanza': Finanza,
  '/liens': Links,
}

function App() {
  const Page = PAGES[path]
  if (!Page) return <Home />
  return (
    <>
      {/* La page « Liens » s'affiche seule, sans barre de navigation */}
      {Page !== Links && <TopNav />}
      <Suspense fallback={null}>
        <Page />
      </Suspense>
      <footer className="footer page-footer">© {new Date().getFullYear()} {Page === Links ? linksName : identity.name}</footer>
    </>
  )
}

export default App
