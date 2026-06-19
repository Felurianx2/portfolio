import { useLang } from '../../i18n/context'
import styles from './LangSwitcher.module.css'

const langs = [
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' },
  { code: 'pt', label: 'PT' },
]

export default function LangSwitcher() {
  const { lang, setLang } = useLang()

  return (
    <div className={styles.switcher} role="group" aria-label="Language selector">
      {langs.map((l, i) => (
        <button
          key={l.code}
          className={`${styles.btn} ${lang === l.code ? styles.active : ''}`}
          onClick={() => setLang(l.code)}
          aria-pressed={lang === l.code}
          aria-label={`Switch to ${l.label}`}
        >
          {l.label}
        </button>
      ))}
    </div>
  )
}
