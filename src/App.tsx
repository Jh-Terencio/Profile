import { useState } from 'react'
import { Icon } from './components/Icon'
import { Section } from './components/Section'
import { Tags } from './components/Tags'
import {
  education,
  experience,
  highlights,
  languages,
  learning,
  profile,
  projects,
  skills,
  ui,
  type Experience,
  type Lang,
} from './data/resume'
import { useLang } from './hooks/useLang'
import { useReveal } from './hooks/useReveal'
import { useTheme } from './hooks/useTheme'

const YEAR = new Date().getFullYear()

// Agrupa cargos consecutivos da mesma empresa (ex.: estágio e efetivação no BOCOM BBM)
const companies = experience.reduce<{ company: string; roles: Experience[] }[]>((acc, job) => {
  const last = acc.at(-1)
  if (last && last.company === job.company) last.roles.push(job)
  else acc.push({ company: job.company, roles: [job] })
  return acc
}, [])

const nav = [
  ['sobre', ui.about],
  ['experiencia', ui.experience],
  ['projetos', ui.projects],
  ['competencias', ui.skills],
  ['formacao', ui.education],
  ['contato', ui.contact],
] as const

export default function App() {
  const { lang, toggle: toggleLang } = useLang()
  const { theme, toggle: toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  useReveal()
  const t = (text: Record<Lang, string>) => text[lang]

  return (
    <>
      <a className="skip-link" href="#conteudo">{t(ui.skip)}</a>

      <header className="topbar">
        <nav className="container topbar-inner" aria-label="Principal">
          <a href="#" className="brand" aria-label={profile.name}>
            <span className="brand-mark">JT</span>
          </a>
          <ul id="menu" className={`nav-links${menuOpen ? ' open' : ''}`}>
            {nav.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} onClick={() => setMenuOpen(false)}>{t(label)}</a>
              </li>
            ))}
          </ul>
          <div className="topbar-actions">
            <button className="icon-btn lang-btn" onClick={toggleLang} aria-label={t(ui.switchLabel)}>
              {t(ui.switchTo)}
            </button>
            <button
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t(ui.themeLight) : t(ui.themeDark)}
            >
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
            </button>
            <button
              className="icon-btn menu-btn"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="menu"
              aria-label={t(ui.menu)}
            >
              <Icon name={menuOpen ? 'close' : 'menu'} />
            </button>
          </div>
        </nav>
      </header>

      <main id="conteudo" className="container">
        <section className="hero">
          <p className="status">
            <span className="status-dot" aria-hidden="true" />
            {t(ui.available)}
          </p>
          <h1>{profile.name}</h1>
          <p className="headline">{t(profile.headline)}</p>
          <p className="stackline">
            {profile.stack} <span aria-hidden="true">/</span> {t(profile.focus)}
          </p>
          <p className="location">
            <Icon name="pin" size={16} /> {profile.location}
          </p>
          <div className="actions">
            <a className="btn primary" href={`mailto:${profile.links.email}`}>
              <Icon name="mail" /> {t(ui.sendEmail)}
            </a>
            <a className="btn" href={profile.links.linkedin} target="_blank" rel="noreferrer">
              <Icon name="linkedin" /> LinkedIn
            </a>
            <a className="btn" href={profile.links.github} target="_blank" rel="noreferrer">
              <Icon name="github" /> GitHub
            </a>
          </div>

          <dl className="stats">
            {highlights.map((h) => (
              <div key={h.value} className="stat">
                <dt>{t(h.label)}</dt>
                <dd>{h.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Section id="sobre" index="01" title={t(ui.about)}>
          <div className="about">
            <p className="lead">{t(profile.summary)}</p>
            <aside className="card focus-card">
              <h3><Icon name="sparkles" /> {t(ui.focusTitle)}</h3>
              <p>{t(learning.now)}</p>
              <p className="muted small">{t(languages)}</p>
            </aside>
          </div>
        </Section>

        <Section id="experiencia" index="02" title={t(ui.experience)}>
          <ol className="timeline">
            {companies.map(({ company, roles }) => (
              <li key={company} className="company">
                <h3 className="company-name">{company}</h3>
                {roles.map((job) => (
                  <article key={job.period.en} className="role">
                    <div className="role-head">
                      <h4>{t(job.role)}</h4>
                      <span className="period">{t(job.period)}</span>
                    </div>
                    <ul className="bullets">
                      {job.bullets[lang].map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                    <Tags items={job.tags} />
                  </article>
                ))}
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projetos" index="03" title={t(ui.projects)}>
          <div className="grid">
            {projects.map((p) => (
              <article key={p.title.en} className="card project">
                <p className="eyebrow">{p.context}</p>
                <h3>{t(p.title)}</h3>
                <p>{t(p.description)}</p>
                <Tags items={p.tags} />
                {p.link && (
                  <a className="card-link" href={p.link} target="_blank" rel="noreferrer">
                    {t(ui.viewCode)} <Icon name="arrowUpRight" size={16} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </Section>

        <Section id="competencias" index="04" title={t(ui.skills)}>
          <div className="grid skills">
            {skills.map((s) => (
              <div key={s.area.en} className="card skill">
                <h3>{t(s.area)}</h3>
                <Tags items={s.items} />
              </div>
            ))}
          </div>
        </Section>

        <Section id="formacao" index="05" title={t(ui.education)}>
          <ul className="edu-list">
            {education.map((e) => (
              <li key={e.school} className="edu">
                <Icon name="graduation" size={20} />
                <div>
                  <h3>{t(e.degree)}</h3>
                  <p className="muted">{e.school}</p>
                </div>
                <span className="period">{t(e.period)}</span>
              </li>
            ))}
          </ul>
          <div className="certs">
            <h3>{t(ui.certifications)}</h3>
            <Tags items={learning.certifications} />
          </div>
        </Section>

        <Section id="contato" index="06" title={t(ui.contact)}>
          <div className="card contact">
            <p className="lead">{t(ui.contactText)}</p>
            <div className="actions">
              <a className="btn primary" href={`mailto:${profile.links.email}`}>
                <Icon name="mail" /> {profile.links.email}
              </a>
              <a className="btn" href={profile.links.linkedin} target="_blank" rel="noreferrer">
                <Icon name="linkedin" /> LinkedIn
              </a>
            </div>
          </div>
        </Section>
      </main>

      <footer className="footer container">
        <span>© {YEAR} {profile.name}</span>
        <span className="mono">Vite · React · TypeScript</span>
      </footer>
    </>
  )
}
