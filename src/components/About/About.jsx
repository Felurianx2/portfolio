import { useLang } from '../../i18n/context'
import { useReveal } from '../../hooks/useReveal'
import styles from './About.module.css'

export default function About() {
  const { t } = useLang()
  const r1 = useReveal()
  const r2 = useReveal()
  const r3 = useReveal()
  const r4 = useReveal()

  return (
    <section className={`section ${styles.about}`} id="about" aria-labelledby="about-heading">
      <div className={`container ${styles.inner}`}>

        <div className={styles.left}>
          <h2 className={styles.heading} id="about-heading">
            {t.about.heading}
            <br />
            <span>{t.about.headingSub}</span>
          </h2>
          <div className={styles.stats} role="list">
            {t.about.stats.map((s, i) => (
              <div
                key={s.label}
                className={`${styles.stat} reveal`}
                ref={i === 0 ? r1 : i === 1 ? r2 : r3}
                style={{ transitionDelay: `${i * 0.08}s` }}
                role="listitem"
              >
                <span className={styles.statNum}>{s.num}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.body}>
          <p ref={r1} className="reveal">{t.about.p1}</p>
          <p className="reveal" style={{ transitionDelay: '0.08s' }}>{t.about.p2}</p>
          <p ref={r2} className="reveal" style={{ transitionDelay: '0.14s' }}>{t.about.p3}</p>
          <div
            ref={r3}
            className={`${styles.chips} reveal`}
            style={{ transitionDelay: '0.2s' }}
            role="list"
            aria-label="Focus areas"
          >
            {t.about.chips.map((label, i) => (
              <span key={label} className={`chip ${i % 2 === 0 ? 'chip-gold' : 'chip-teal'}`} role="listitem">
                {label}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
