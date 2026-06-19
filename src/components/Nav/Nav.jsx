import { useEffect, useState } from 'react'
import { useLang } from '../../i18n/context'
import LangSwitcher from '../LangSwitcher/LangSwitcher'
import styles from './Nav.module.css'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const { t } = useLang()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`} role="banner">
      <a href="#top" className={styles.logo} aria-label="isasuarez — home">
        isasuarez
      </a>
      <div className={styles.right}>
        <nav aria-label="Main navigation">
          <ul className={styles.links}>
            <li><a href="#background">{t.nav.background}</a></li>
            <li><a href="#builds">{t.nav.builds}</a></li>
            <li><a href="#writing">{t.nav.writing}</a></li>
            <li><a href="#contact">{t.nav.contact}</a></li>
          </ul>
        </nav>
        <LangSwitcher />
      </div>
    </header>
  )
}
