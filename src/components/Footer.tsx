import { office } from '../content/office.ts'
import { navigation, paths } from '../content/pages.ts'
import { useTheme } from '../lib/theme.ts'
import { AppLink } from './AppLink.tsx'
import styles from './Footer.module.css'
import { Seal } from './Seal.tsx'

const year = new Date().getFullYear()

export function Footer() {
  const theme = useTheme()

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <Seal small inverted={theme === 'dark'} className={styles.mark} />
          <p>
            <strong>{office.officeName}</strong>
            {office.notaryTitle} {office.notary}
          </p>
        </div>
        <address>
          {office.street}
          <br />
          {office.city}
        </address>
        <p>
          <a href={office.phone.href}>{office.phone.label}</a>
          <br />
          {office.secondPhone && (
            <>
              <a href={office.secondPhone.href}>{office.secondPhone.label}</a>
              <br />
            </>
          )}
          <a href={`mailto:${office.email}`}>{office.email}</a>
        </p>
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
