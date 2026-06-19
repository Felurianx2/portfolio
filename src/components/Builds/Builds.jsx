import { useLang } from '../../i18n/context'
import { useReveal } from '../../hooks/useReveal'
import { projects } from '../../data/projects'
import styles from './Builds.module.css'

const ArrowIcon = () => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5"
    width="11" height="11" aria-hidden="true">
    <path d="M2.5 9.5 9.5 2.5M9.5 2.5H4M9.5 2.5v5.5" />
  </svg>
)

const LinkIcon = () => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5"
    width="11" height="11" aria-hidden="true">
    <path d="M5 2H2a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V7" />
    <path d="M8 1h3m0 0v3m0-3L5 7" />
  </svg>
)

function ProjectCard({ project, tProject, tBuilds, delay = 0 }) {
  const ref = useReveal()
  const badgeClass =
    project.awardType === 'gold' ? 'chip chip-gold'
    : project.awardType === 'teal' ? 'chip chip-teal'
    : 'chip chip-muted'

  const desc = tProject?.description ?? project.description

  return (
    <article
      ref={ref}
      className={`${styles.card} ${project.featured ? styles.featured : ''} reveal`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <header className={styles.cardHead}>
        <span className={styles.tech}>{project.tech}</span>
        <span className={badgeClass}>{project.award}</span>
      </header>
      <h3 className={styles.name}>{project.name}</h3>
      <p className={styles.desc}>{desc}</p>
      <footer className={styles.links}>
        {project.demoUrl && (
          <a href={project.demoUrl} className={styles.linkPrimary}
            target="_blank" rel="noopener noreferrer"
            aria-label={`${project.demoLabel ?? tBuilds.liveDemo} — ${project.name}`}>
            <LinkIcon />
            {project.demoLabel ?? tBuilds.liveDemo}
          </a>
        )}
        {project.detailsUrl && (
          <a href={project.detailsUrl} className={styles.linkSecondary}
            target="_blank" rel="noopener noreferrer"
            aria-label={`${project.detailsLabel ?? tBuilds.details} — ${project.name}`}>
            {project.detailsLabel ?? tBuilds.details}
            <ArrowIcon />
          </a>
        )}
      </footer>
    </article>
  )
}

export default function Builds() {
  const { t } = useLang()
  const headRef = useReveal()
  const tBuilds = t.builds

  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  const getTranslated = (id) => tBuilds.projects.find((p) => p.id === id)

  return (
    <section className={`section ${styles.builds}`} id="builds" aria-labelledby="builds-heading">
      <div className="container">
        <header className={styles.sectionHead} ref={headRef}>
          <h2 className={styles.heading} id="builds-heading">
            {tBuilds.heading}
            <br />
            <span>{tBuilds.headingSub}</span>
          </h2>
        </header>

        <div className={styles.featuredRow} role="list">
          {featured.map((p, i) => (
            <ProjectCard key={p.id} project={p} tProject={getTranslated(p.id)}
              tBuilds={tBuilds} delay={i * 0.07} />
          ))}
        </div>

        <div className={styles.grid} role="list">
          {rest.map((p, i) => (
            <ProjectCard key={p.id} project={p} tProject={getTranslated(p.id)}
              tBuilds={tBuilds} delay={i * 0.06} />
          ))}
        </div>
      </div>
    </section>
  )
}
