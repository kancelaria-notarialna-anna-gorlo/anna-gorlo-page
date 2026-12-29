import { useLocation } from 'react-router'
import { office } from '../content/office.ts'
import { paths } from '../content/pages.ts'
import { useToday } from '../lib/useToday.ts'
import { useNavigation } from '../lib/useNavigation.ts'
import { AppLink } from './AppLink.tsx'
import styles from './Footer.module.css'
import { Seal } from './Seal.tsx'

export function Footer() {
  const { pathname } = useLocation()
  const navigation = useNavigation()
  const year = useToday().slice(0, 4)
  // The contact page already has these details in large type.
  const showContact = pathname !== paths.contact

  return (
    <footer className={`on-navy ${styles.footer}`}>
      <div className={`container ${styles.top}`}>
        <div className={styles.brand}>
          <Seal small inverted className={styles.mark} />
          <p>
            <strong>{office.officeName}</strong>
            {office.notaryTitle} {office.notary}
          </p>
        </div>
        {showContact && (
          <address>
            <a className={styles.phone} href={office.phone.href}>
              {office.phone.label}
            </a>
            <a href={`mailto:${office.email}`}>{office.email}</a>
            <span>
              {office.street}, {office.city}
            </span>
          </address>
        )}
        <nav aria-label="Menu w stopce">
          {navigation.map(({ to, label }) => (
            <AppLink key={to} to={to}>
              {label}
            </AppLink>
          ))}
        </nav>
      </div>
      <div className={`container ${styles.credit}`}>
        <p>
          © {year} {office.name}
        </p>
        <AppLink to={paths.privacy}>Polityka prywatności</AppLink>
        <p>
          Projekt i{'\u00a0'}wykonanie strony:{' '}
          <a href="https://www.linkedin.com/in/arseni-lysak-10lk/" target="_blank" rel="noreferrer">
            Arseni{'\u00a0'}Lysak
          </a>
        </p>
      </div>
    </footer>
  )
}
