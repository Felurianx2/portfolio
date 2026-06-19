import { useLang } from '../../i18n/context'
import styles from './Footer.module.css'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={`container ${styles.inner}`}>
        <span className={styles.logo}>isasuarez</span>
        <span className={styles.copy}>{t.footer.tagline}</span>
      </div>
    </footer>
  )
}
