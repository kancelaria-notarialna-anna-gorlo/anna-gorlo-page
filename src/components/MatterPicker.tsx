import { useEffect, useRef, useState } from 'react'
import { alwaysNeeded } from '../content/documents.ts'
import { office } from '../content/office.ts'
import { openingHours } from '../content/openingHours.ts'
import { paths } from '../content/pages.ts'
import { serviceGroups } from '../content/services.ts'
import { t } from '../lib/text.ts'
import { Icon } from './Icon.tsx'
import styles from './MatterPicker.module.css'
import { Seal } from './Seal.tsx'
import { SearchBox } from './SearchBox.tsx'

const matters = serviceGroups.flatMap((group) => group.services.map((service) => ({ ...service, group })))

/** The visitor picks a matter and the sheet next to the list shows what it is and what to bring. */
export function MatterPicker() {
  const [matterId, setMatterId] = useState(matters[0]?.id)
  const sheetRef = useRef<HTMLElement>(null)
  const matter = matters.find(({ id }) => id === matterId)

  useEffect(() => {
    const done = () => document.documentElement.removeAttribute('data-print')
    window.addEventListener('afterprint', done)
    return () => window.removeEventListener('afterprint', done)
  }, [])

  if (!matter) return null

  /** On phones the sheet lies below the list, so the page moves to it. */
  function pick(id: string) {
    setMatterId(id)
    if (!window.matchMedia('(max-width: 860px)').matches) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    sheetRef.current?.scrollIntoView({ behavior: still ? 'auto' : 'smooth' })
  }

  /** A matter found in the search opens here. Other results lead to their own page. */
  function pickFound(to: string): boolean {
    const found = matters.find(({ id }) => to === `${paths.services}#${id}`)
    if (found) pick(found.id)
    return Boolean(found)
  }

  function print() {
    document.documentElement.setAttribute('data-print', 'sheet')
    window.print()
  }

  return (
    <div className={styles.picker}>
      <div className={styles.choice}>
        <h2>{t('Co chcą Państwo załatwić?')}</h2>
        <SearchBox label="Szukaj czynności lub dokumentów" placeholder="Szukaj, np. darowizna" onPick={pickFound} />
        <ul className={styles.groups}>
          {serviceGroups.map((group) => {
            const open = group.id === matter.group.id
            return (
              <li key={group.id}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => !open && group.services[0] && setMatterId(group.services[0].id)}
                  >
                    {group.title}
                    <Icon name="plus" size={20} />
                  </button>
                </h3>
                {open && (
                  <ul className={styles.matters}>
                    {group.services.map(({ id, title }) => (
                      <li key={id}>
                        <button type="button" aria-pressed={id === matter.id} aria-controls="sprawa" onClick={() => pick(id)}>
                          {title}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            )
          })}
        </ul>
      </div>

      <article ref={sheetRef} id="sprawa" className={styles.sheet} data-sheet>
        <p className="visually-hidden" role="status">
          {matter.title}
        </p>
        <div key={matter.id} className={styles.content}>
          <h3>{matter.title}</h3>
          {matter.text.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}

          <div className={styles.lists}>
            <div>
              <h4>{t('Dokumenty do tej sprawy')}</h4>
              {matter.documents.length > 0 ? (
                <ul className="checklist">
                  {matter.documents.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>{t('Lista zależy od szczegółów. Podamy ją telefonicznie lub e-mailem.')}</p>
              )}
            </div>
            {alwaysNeeded.length > 0 && (
              <div>
                <h4>Potrzebne zawsze</h4>
                <ul className="checklist">
                  {alwaysNeeded.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className={styles.actions}>
          <a className="button" href={office.phone.href}>
            <Icon name="phone" />
            Zadzwoń: {office.phone.label}
          </a>
          <button type="button" className="button quiet" onClick={print}>
            <Icon name="print" />
            Drukuj listę
          </button>
        </div>

        <div className={styles.letterhead}>
          <Seal inverted />
          <p>
            <strong>{office.name}</strong>
            <br />
            {office.street}, {office.city}
            <br />
            {office.phone.label}, {office.email}
            <br />
            {openingHours.map(({ days, hours }) => hours && `${days} ${hours}`).filter(Boolean).join(', ')}
          </p>
        </div>
      </article>
    </div>
  )
}
