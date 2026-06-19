import { useLang } from '../../i18n/context'
import { useReveal } from '../../hooks/useReveal'
import { writings } from '../../data/projects'
import styles from './Writing.module.css'

const XIcon = () => (
  <svg viewBox="0 0 16 16" fill="currentColor" width="13" height="13" aria-hidden="true">
    <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z" />
  </svg>
)

const ArrowRight = () => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6"
    width="11" height="11" aria-hidden="true">
    <path d="M2 6h8M7 3l3 3-3 3" />
  </svg>
)

function WritingCard({ item, tItem, t, delay = 0 }) {
  const ref = useReveal()
  const isArticle = item.type === 'article'
  const readLabel = isArticle ? t.writing.readArticle : t.writing.readThread
  const platformLabel = isArticle ? 'Article on X' : 'Thread on X'
  const title = tItem?.title ?? item.title
  return (
    <article ref={ref} className={`${styles.card} reveal`} style={{ transitionDelay: `${delay}s` }}>
      <div className={styles.platform}>
        <XIcon />
        {platformLabel}
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.excerpt}>{tItem?.excerpt ?? item.excerpt}</p>
      <a href={item.url} className={styles.readLink}
        target="_blank" rel="noopener noreferrer"
        aria-label={`${readLabel}: ${title}`}>
        {readLabel}
        <ArrowRight />
      </a>
    </article>
  )
}

export default function Writing() {
  const { t } = useLang()
  const headRef = useReveal()

  return (
    <section className={`section ${styles.writing}`} id="writing" aria-labelledby="writing-heading">
      <div className="container">
        <header className={styles.sectionHead} ref={headRef}>
          <h2 className={styles.heading} id="writing-heading">
            {t.writing.heading}
            <br />
            <span>{t.writing.headingSub}</span>
          </h2>
        </header>
        <div className={styles.grid} role="list">
          {writings.map((w, i) => (
            <WritingCard
              key={w.id}
              item={w}
              tItem={t.writing.items.find((ti) => ti.id === w.id)}
              t={t}
              delay={i * 0.07}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
