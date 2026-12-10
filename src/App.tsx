import { Section } from './components/Section'
import {
  academicProject,
  education,
  experience,
  languages,
  learning,
  profile,
  skills,
  ui,
} from './data/resume'
import { useLang } from './i18n'

const YEAR = new Date().getFullYear()

export default function App() {
  const { lang, toggle } = useLang()
  const t = (text: Record<'pt' | 'en', string>) => text[lang]

  const nav = [
    ['sobre', ui.about],
    ['experiencia', ui.experience],
    ['projeto', ui.project],
    ['formacao', ui.education],
    ['competencias', ui.skills],
    ['contato', ui.contact],
  ] as const

  return (
    <>
      <header className="topbar">
        <nav className="container topbar-inner">
          <a href="#" className="brand">JT</a>
          <ul className="nav-links">
            {nav.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`}>{t(label)}</a>
              </li>
            ))}
          </ul>
          <button className="lang-toggle" onClick={toggle} aria-label={t(ui.switchLabel)}>
            {t(ui.switchTo)}
          </button>
        </nav>
      </header>

      <main className="container">
        <section className="hero">
          <h1>{profile.name}</h1>
          <p className="headline">
            {t(profile.headline)} <span className="sep">|</span> {profile.stack}{' '}
            <span className="sep">|</span> {t(profile.focus)}
          </p>
          <p className="location">{profile.location}</p>
          <div className="hero-links">
            <a className="btn primary" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn" href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn" href={`mailto:${profile.links.email}`}>E-mail</a>
          </div>
        </section>

        <Section id="sobre" title={t(ui.about)}>
          <p className="lead">{t(profile.summary)}</p>
        </Section>

        <Section id="experiencia" title={t(ui.experience)}>
          <ol className="timeline">
            {experience.map((job) => (
              <li key={job.company + job.period.en} className="job">
                <div className="job-head">
                  <h3>
                    {t(job.role)} <span className="company">· {job.company}</span>
                  </h3>
                  <span className="period">{t(job.period)}</span>
                </div>
                <ul>
                  {job.bullets[lang].map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projeto" title={t(ui.project)}>
          <article className="card">
            <div className="job-head">
              <h3>{t(academicProject.title)}</h3>
              <span className="badge">{t(academicProject.badge)}</span>
            </div>
            <ul>
              {academicProject.bullets[lang].map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            {academicProject.repo && (
              <a href={academicProject.repo} target="_blank" rel="noreferrer">{t(ui.repo)} →</a>
            )}
          </article>
        </Section>

        <Section id="formacao" title={t(ui.education)}>
          {education.map((e) => (
            <div key={e.school} className="job-head edu">
              <h3>
                {t(e.degree)} <span className="company">· {e.school}</span>
              </h3>
              <span className="period">{t(e.period)}</span>
            </div>
          ))}
          <p className="muted">{t(learning.now)}</p>
          <p className="certs">
            <strong>{t(ui.certifications)}:</strong> {learning.certifications.join(' · ')}
          </p>
        </Section>

        <Section id="competencias" title={t(ui.skills)}>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.area.en} className="skill-row">
                <dt>{t(s.area)}</dt>
                <dd>{typeof s.items === 'string' ? s.items : t(s.items)}</dd>
              </div>
            ))}
            <div className="skill-row">
              <dt>{t(ui.languages)}</dt>
              <dd>{t(languages)}</dd>
            </div>
          </dl>
        </Section>

        <Section id="contato" title={t(ui.contact)}>
          <p className="lead">{t(ui.contactText)}</p>
          <div className="hero-links">
            <a className="btn primary" href={`mailto:${profile.links.email}`}>{profile.links.email}</a>
            <a className="btn" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </Section>
      </main>

      <footer className="footer container">
        © {YEAR} {profile.name}
      </footer>
    </>
  )
}
