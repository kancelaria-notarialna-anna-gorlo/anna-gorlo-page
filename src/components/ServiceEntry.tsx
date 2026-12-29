import { useEffect, useState } from 'react'
import { alwaysNeeded } from '../content/documents.ts'
import { office } from '../content/office.ts'
import { openingHours } from '../content/openingHours.ts'
import type { Service } from '../content/services.ts'
import { t } from '../lib/text.ts'
import { Disclosure } from './Disclosure.tsx'
import { Icon } from './Icon.tsx'
import { Seal } from './Seal.tsx'
import styles from './ServiceEntry.module.css'

/** A matter with its description. It opens to show what to bring, and that list can be printed. */
export function ServiceEntry({ service }: { service: Service }) {
  const [printing, setPrinting] = useState(false)

  // Waits for the sheet to be marked, because global.css prints only the marked one.
  useEffect(() => {
    if (!printing) return
    const done = () => setPrinting(false)
    window.addEventListener('afterprint', done)
    window.print()
    return () => window.removeEventListener('afterprint', done)
  }, [printing])

  return (
    <Disclosure id={service.id} title={service.title} intro={service.text} more="Dokumenty" sheet={printing}>
      <div className={styles.details}>
        <div className={styles.lists}>
          <div>
            <h4>{t('Dokumenty do tej sprawy')}</h4>
            {service.documents.length > 0 ? (
              <ul className="checklist">
                {service.documents.map((item, index) => (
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

        <button
          type="button"
          className={`button quiet ${styles.print}`}
          aria-label={`Drukuj listę: ${service.title}`}
          onClick={() => setPrinting(true)}
        >
          <Icon name="print" />
          Drukuj listę
        </button>

        {printing && (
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
        )}
      </div>
    </Disclosure>
  )
}
