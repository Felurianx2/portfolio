import { useLang } from '../../i18n/context'
import { useReveal } from '../../hooks/useReveal'
import styles from './Background.module.css'

const credentialIcons = [
  /* Graduation cap */
  <svg key="grad" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4"
    width="20" height="20" aria-hidden="true">
    <path d="M10 2 1 7l9 5 9-5-9-5Z" />
    <path d="M1 7v6" strokeLinecap="round" />
    <path d="M5 9.5v4c0 1.657 2.239 3 5 3s5-1.343 5-3v-4" />
  </svg>,
  /* Certificate / document */
  <svg key="cert" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4"
    width="20" height="20" aria-hidden="true">
    <rect x="3" y="2" width="14" height="16" rx="2" />
    <path d="M7 7h6M7 10h6M7 13h4" strokeLinecap="round" />
  </svg>,
  /* Chain links */
  <svg key="chain" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4"
    width="20" height="20" aria-hidden="true">
    <path d="M8.5 11.5a4.243 4.243 0 0 0 6 0l2-2a4.243 4.243 0 0 0-6-6l-1 1" strokeLinecap="round" />
    <path d="M11.5 8.5a4.243 4.243 0 0 0-6 0l-2 2a4.243 4.243 0 0 0 6 6l1-1" strokeLinecap="round" />
  </svg>,
  /* Research / flask */
  <svg key="research" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4"
    width="20" height="20" aria-hidden="true">
    <path d="M7 2h6M8 2v6L4 16a1 1 0 0 0 .894 1.447h10.212A1 1 0 0 0 16 16l-4-8V2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M6 14h8" strokeLinecap="round" />
  </svg>,
]

function CredentialCard({ label, sub, iconIndex, delay }) {
  const ref = useReveal()
  return (
    <div
      ref={ref}
      className={`${styles.credential} reveal`}
      style={{ transitionDelay: `${delay}s` }}
      role="listitem"
    >
      <span className={styles.credIcon}>{credentialIcons[iconIndex]}</span>
      <div>
        <p className={styles.credLabel}>{label}</p>
        <p className={styles.credSub}>{sub}</p>
      </div>
    </div>
  )
}

function BodyPara({ text, delay }) {
  const ref = useReveal()
  return (
    <p ref={ref} className="reveal" style={{ transitionDelay: `${delay}s` }}>
      {text}
    </p>
  )
}

export default function Background() {
  const { t } = useLang()
  const headRef = useReveal()
  const b = t.background

  return (
    <section className={`section ${styles.bg}`} id="background" aria-labelledby="background-heading">
      <div className={`container ${styles.inner}`}>

        <header className={styles.header} ref={headRef}>
          <h2 className={styles.heading} id="background-heading">
            {b.heading}
            <br />
            <span>{b.headingSub}</span>
          </h2>
        </header>

        <div className={styles.layout}>
          <div className={styles.credentials} role="list">
            {b.credentials.map((c, i) => (
              <CredentialCard
                key={c.label}
                label={c.label}
                sub={c.sub}
                iconIndex={i}
                delay={i * 0.07}
              />
            ))}
          </div>

          <div className={styles.body}>
            {[b.p1, b.p2, b.p3, b.p4].map((p, i) => (
              <BodyPara key={i} text={p} delay={i * 0.07} />
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
