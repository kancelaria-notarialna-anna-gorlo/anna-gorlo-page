import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { office } from '../content/office.ts'
import { paths } from '../content/pages.ts'
import { useTheme } from '../lib/theme.ts'
import { useNavigation } from '../lib/useNavigation.ts'
import { AppLink } from './AppLink.tsx'
import styles from './Header.module.css'
import { Icon } from './Icon.tsx'
import { Seal } from './Seal.tsx'
import { SearchBox } from './SearchBox.tsx'
import { ThemeSwitch } from './ThemeSwitch.tsx'

type Panel = 'menu' | 'search'

export function Header() {
  const { pathname } = useLocation()
  const theme = useTheme()
  const navigation = useNavigation()
  const [open, setOpen] = useState<Panel | null>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLButtonElement>(null)

  const close = () => setOpen(null)

  useEffect(() => {
    if (open === 'search') panelRef.current?.querySelector('input')?.focus()
  }, [open])

  useEffect(() => {
    if (!open) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setOpen(null)
      const button = open === 'menu' ? menuRef : searchRef
      button.current?.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <AppLink to={paths.home} className={styles.brand} aria-label={`${office.name}, strona główna`} onClick={close}>
          <Seal small inverted={theme === 'dark'} className={styles.mark} />
          <span>
            <b>{office.officeName}</b>
            <span className={styles.notary}>
              {office.notaryTitle} {office.notary}
            </span>
          </span>
        </AppLink>

        <nav className={styles.nav} aria-label="Menu główne">
          {navigation.map(({ to, label }) => (
            <NavLink key={to} to={to} end viewTransition={to !== pathname} onClick={close}>
              {label}
            </NavLink>
          ))}
        </nav>

        <a className={styles.phone} href={office.phone.href}>
          <Icon name="phone" />
          {office.phone.label}
        </a>

        <div className={styles.tools}>
          <button
            ref={searchRef}
            type="button"
            aria-label={open === 'search' ? 'Zamknij wyszukiwarkę' : 'Szukaj na stronie'}
            aria-expanded={open === 'search'}
            aria-controls="header-panel"
            onClick={() => setOpen(open === 'search' ? null : 'search')}
          >
            <Icon name={open === 'search' ? 'close' : 'search'} size={22} />
          </button>
          <ThemeSwitch />
          <button
            ref={menuRef}
            type="button"
            className={styles.menuButton}
            aria-label={open === 'menu' ? 'Zamknij menu' : 'Otwórz menu'}
            aria-expanded={open === 'menu'}
            aria-controls="header-panel"
            onClick={() => setOpen(open === 'menu' ? null : 'menu')}
          >
            <Icon name={open === 'menu' ? 'close' : 'menu'} size={24} />
          </button>
        </div>
      </div>

      <div ref={panelRef} id="header-panel" className={styles.panel} data-open={open ?? undefined} inert={!open}>
        <div className={`container ${styles.panelInner}`}>
          <SearchBox label="Szukaj na stronie" placeholder="Szukaj, np. testament" onNavigate={close} />
          {open !== 'search' && (
            <>
              <nav aria-label="Menu mobilne">
                {navigation.map(({ to, label }) => (
                  <NavLink key={to} to={to} end viewTransition={to !== pathname} onClick={close}>
                    {label}
                  </NavLink>
                ))}
              </nav>
              <a className="button" href={office.phone.href}>
                <Icon name="phone" />
                {office.phone.label}
              </a>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
