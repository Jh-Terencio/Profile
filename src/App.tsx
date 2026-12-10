import { useCallback, useEffect, useMemo, useState } from 'react'
import { ArchitectureDiagram } from './components/ArchitectureDiagram'
import { CommandPalette, type Command } from './components/CommandPalette'
import { Icon } from './components/Icon'
import { Section } from './components/Section'
import {
  education,
  experience,
  languages,
  learning,
  profile,
  projects,
  skills,
  ui,
  type Lang,
} from './data/resume'
import { useActiveSection } from './hooks/useActiveSection'
import { useLang } from './hooks/useLang'
import { useTheme } from './hooks/useTheme'

const YEAR = new Date().getFullYear()
const IS_MAC = /Mac|iPhone|iPad/.test(navigator.userAgent)

const nav = [
  ['sobre', ui.about],
  ['experiencia', ui.experience],
  ['projetos', ui.projects],
  ['competencias', ui.skills],
  ['formacao', ui.education],
] as const
const navIds = nav.map(([id]) => id)

// O primeiro projeto da lista ganha o destaque com o diagrama de arquitetura
const [featured, ...otherProjects] = projects

function goTo(id: string) {
  const el = document.getElementById(id)
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  el?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
  el?.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true })
}

export default function App() {
  const { lang, toggle: toggleLang } = useLang()
  const { theme, toggle: toggleTheme } = useTheme()
  const active = useActiveSection(navIds)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [toast, setToast] = useState('')
  const t = (text: Record<Lang, string>) => text[lang]

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.links.email)
      setToast(ui.emailCopied[lang])
    } catch {
      window.location.href = `mailto:${profile.links.email}`
    }
  }, [lang])

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(''), 3500)
    return () => clearTimeout(id)
  }, [toast])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setPaletteOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const commands = useMemo<Command[]>(
    () => [
      ...nav.map(([id, label]) => ({
        id,
        label: label[lang],
        group: ui.section[lang],
        keywords: `${label.pt} ${label.en}`,
        run: () => goTo(id),
      })),
      { id: 'email', label: ui.copyEmail[lang], group: ui.action[lang], keywords: 'email e-mail contato contact', run: copyEmail },
      { id: 'linkedin', label: ui.openLinkedin[lang], group: ui.action[lang], run: () => window.open(profile.links.linkedin, '_blank', 'noopener') },
      { id: 'github', label: ui.openGithub[lang], group: ui.action[lang], keywords: 'codigo code', run: () => window.open(profile.links.github, '_blank', 'noopener') },
      {
        id: 'theme',
        label: theme === 'dark' ? ui.themeLight[lang] : ui.themeDark[lang],
        group: ui.action[lang],
        keywords: 'tema theme claro escuro light dark',
        run: toggleTheme,
      },
      { id: 'lang', label: ui.switchLabel[lang], group: ui.action[lang], keywords: 'idioma language english portugues', run: toggleLang },
    ],
    [lang, theme, copyEmail, toggleTheme, toggleLang],
  )

  return (
    <>
      <a className="skip-link" href="#conteudo">{t(ui.skip)}</a>

      <div className="layout">
        <header className="sidebar">
          <div>
            <p className="status">
              <span className="status-dot" aria-hidden="true" />
              {t(ui.available)}
            </p>
            <h1 className="name">{profile.name}</h1>
            <p className="headline">{t(profile.headline)}</p>
            <p className="tagline">{t(profile.tagline)}</p>

            <nav className="nav" aria-label={lang === 'pt' ? 'Seções' : 'Sections'}>
              <ul>
                {nav.map(([id, label]) => (
                  <li key={id}>
                    <a href={`#${id}`} aria-current={active === id ? 'true' : undefined}>
                      {t(label)}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <button className="palette-trigger" onClick={() => setPaletteOpen(true)}>
              <span>{t(ui.goTo)}</span>
              <kbd>{IS_MAC ? '⌘' : 'Ctrl'} K</kbd>
            </button>
          </div>

          <div className="sidebar-foot">
            <div className="links">
              <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Icon name="github" size={20} />
              </a>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Icon name="linkedin" size={20} />
              </a>
              <a href={`mailto:${profile.links.email}`} aria-label={t(ui.sendEmail)}>
                <Icon name="mail" size={20} />
              </a>
            </div>
            <div className="toggles">
              <button className="toggle" onClick={toggleLang} aria-label={t(ui.switchLabel)}>
                {t(ui.switchTo)}
              </button>
              <button
                className="toggle"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? t(ui.themeLight) : t(ui.themeDark)}
              >
                <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
              </button>
            </div>
          </div>
        </header>

        <main id="conteudo" className="content">
          <Section id="sobre" title={t(ui.about)}>
            <p className="lead">{t(profile.summary)}</p>
            <dl className="facts">
              <div>
                <dt>{t(ui.focus)}</dt>
                <dd>{t(learning.now)}</dd>
              </div>
              <div>
                <dt>{t(ui.languages)}</dt>
                <dd>{t(languages)}</dd>
              </div>
              <div>
                <dt>{lang === 'pt' ? 'Onde' : 'Based in'}</dt>
                <dd>{profile.location}</dd>
              </div>
            </dl>
          </Section>

          <Section id="experiencia" title={t(ui.experience)}>
            <ol className="jobs">
              {experience.map((job) => (
                <li key={job.period.en} className="row">
                  <p className="period">{t(job.period)}</p>
                  <div>
                    <h3>
                      {t(job.role)}
                      <span className="company">{job.company}</span>
                    </h3>
                    <ul className="bullets">
                      {job.bullets[lang].map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                    <p className="tech">{job.tags.join(', ')}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="projetos" title={t(ui.projects)}>
            <article className="featured">
              <p className="kicker">
                {t(ui.featured)}, {featured.context}
              </p>
              <h3 className="featured-title">{t(featured.title)}</h3>
              <p className="featured-text">{t(featured.description)}</p>
              <ArchitectureDiagram lang={lang} />
            </article>

            <h3 className="subhead">{t(ui.otherProjects)}</h3>
            <ul className="projects">
              {otherProjects.map((p) => (
                <li key={p.title.en} className="project">
                  <h4>
                    {p.link ? (
                      <a href={p.link} target="_blank" rel="noreferrer">
                        {t(p.title)}
                        <Icon name="arrowUpRight" size={16} />
                      </a>
                    ) : (
                      t(p.title)
                    )}
                    <span className="company">{p.context}</span>
                  </h4>
                  <p>{t(p.description)}</p>
                  <p className="tech">{p.tags.join(', ')}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="competencias" title={t(ui.skills)}>
            <dl className="facts">
              {skills.map((s) => (
                <div key={s.area.en}>
                  <dt>{t(s.area)}</dt>
                  <dd>{s.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="formacao" title={t(ui.education)}>
            <ul className="jobs">
              {education.map((e) => (
                <li key={e.school} className="row">
                  <p className="period">{t(e.period)}</p>
                  <div>
                    <h3>
                      {t(e.degree)}
                      <span className="company">{e.school}</span>
                    </h3>
                  </div>
                </li>
              ))}
            </ul>
          </Section>

          <footer className="footer">
            <p className="footer-cta">{t(ui.contactText)}</p>
            <p className="footer-actions">
              <a className="btn" href={`mailto:${profile.links.email}`}>
                <Icon name="mail" /> {profile.links.email}
              </a>
              <button className="btn ghost" onClick={copyEmail}>
                {t(ui.copyEmail)}
              </button>
            </p>
            <p className="fineprint">
              © {YEAR} {profile.name}. {t(ui.builtWith)}
            </p>
          </footer>
        </main>
      </div>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        commands={commands}
        placeholder={t(ui.palettePlaceholder)}
        label={t(ui.paletteLabel)}
        empty={t(ui.noResults)}
        closeLabel={t(ui.closePalette)}
        closeText={t(ui.close)}
      />

      <div className={`toast${toast ? ' show' : ''}`} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  )
}
