import { lazy, Suspense, type ReactNode } from 'react'
import { office } from '../content/office.ts'
import { hoursNote, openingHours } from '../content/openingHours.ts'
import styles from './ContactSection.module.css'
import { Missing } from './Missing.tsx'

const OfficeMap = lazy(() => import('./OfficeMap.tsx'))

type ContactSectionProps = {
  /** What stands above the phone number. */
  children: ReactNode
  /** How to get there, in paragraphs. */
  directions?: string[]
  className?: string
}

/** Everything needed to call, write or come: the phone number, address and hours next to the map. */
export function ContactSection({ children, directions = [], className = '' }: ContactSectionProps) {
  return (
    <div className={`${styles.section} ${className}`} data-flush>
      <div className={styles.details}>
        {children}
        <p id="kontakt" className={styles.phones}>
          <a href={office.phone.href}>{office.phone.label}</a>
          {office.secondPhone && <a href={office.secondPhone.href}>{office.secondPhone.label}</a>}
        </p>
        <a className={styles.email} href={`mailto:${office.email}`}>
          {office.email}
        </a>
        <dl className={styles.facts}>
          <div>
            <dt>Adres</dt>
            <dd>
              {office.street}
              <br />
              {office.city}
            </dd>
          </div>
          <div id="godziny">
            <dt>Godziny otwarcia</dt>
            {openingHours.map(({ days, hours }) => (
              <dd key={days}>
                {days}
                <br />
                {hours ?? <Missing />}
              </dd>
            ))}
            {hoursNote && <dd>{hoursNote}</dd>}
          </div>
        </dl>
        {directions.map((paragraph, index) => (
          <p key={index} className={styles.directions}>
            {paragraph}
          </p>
        ))}
        <a className={`button ${styles.route}`} href={office.directionsUrl} target="_blank" rel="noreferrer">
          Wyznacz trasę
        </a>
      </div>
      {office.onMap && (
        <div id="dojazd" className={styles.map}>
          <Suspense>
            <OfficeMap />
          </Suspense>
        </div>
      )}
    </div>
  )
}
