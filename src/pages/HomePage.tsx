import { Announcements } from '../components/Announcements.tsx'
import { AppLink } from '../components/AppLink.tsx'
import { Icon } from '../components/Icon.tsx'
import { Missing } from '../components/Missing.tsx'
import { Photo } from '../components/Photo.tsx'
import { Seal } from '../components/Seal.tsx'
import { SearchBox } from '../components/SearchBox.tsx'
import { office } from '../content/office.ts'
import { hoursNote, openingHours } from '../content/openingHours.ts'
import { pageMeta, paths } from '../content/pages.ts'
import { photos } from '../content/photos.ts'
import { serviceGroups } from '../content/services.ts'
import { texts } from '../content/texts.ts'
import { t } from '../lib/text.ts'
import { usePageMeta } from '../lib/usePageMeta.ts'
import styles from './HomePage.module.css'

export function HomePage() {
  usePageMeta(pageMeta.home)

  return (
    <>
      <section className={styles.hero}>
        <div className={`on-navy ${styles.column}`}>
          <h1>{office.officeName}</h1>
          <p className={styles.notary}>
            {office.notaryTitle} {office.notary}
          </p>
          {texts.home.lead && <p className={styles.lead}>{texts.home.lead}</p>}
          <div className={styles.actions}>
            <a className="button" href={office.phone.href}>
              Zadzwoń: {office.phone.label}
            </a>
            <AppLink className="button quiet" to={`${paths.contact}#dojazd`}>
              Zobacz dojazd
            </AppLink>
          </div>
          <div className={styles.seal}>
            <Seal />
          </div>
        </div>
        <div className={styles.photo}>
          <Photo photo={photos.interior} eager sizes="(max-width: 860px) 100vw, 64vw" />
        </div>
      </section>

      <Announcements />

      <section className="container" aria-label="Dane kontaktowe">
        <dl className={styles.facts}>
          <div>
            <dt>Adres</dt>
            <dd>
              {office.street}
              <br />
              {office.city}
            </dd>
          </div>
          <div>
            <dt>Godziny otwarcia</dt>
            {openingHours.map(({ shortDays, hours }) => (
              <dd key={shortDays}>
                {shortDays} {hours ?? <Missing />}
              </dd>
            ))}
            {hoursNote && <dd>{hoursNote}</dd>}
          </div>
          <div>
            <dt>{t('Telefon i e-mail')}</dt>
            <dd>
              <a href={office.phone.href}>{office.phone.label}</a>
            </dd>
            {office.secondPhone && (
              <dd>
                <a href={office.secondPhone.href}>{office.secondPhone.label}</a>
              </dd>
            )}
            <dd>
              <a href={`mailto:${office.email}`}>{office.email}</a>
            </dd>
          </div>
        </dl>
      </section>

      <section className="container section">
        <div className={styles.servicesHeader}>
          <h2>Czynności notarialne</h2>
          <SearchBox label="Szukaj czynności lub dokumentów" placeholder="Czego Państwo szukają? Np. darowizna" />
        </div>
        <ul className={styles.services}>
          {serviceGroups.map((group) => (
            <li key={group.id}>
              <AppLink to={`${paths.services}#${group.id}`}>
                <h3>{group.title}</h3>
                {group.summary && <p>{group.summary}</p>}
                <Icon name="arrow" size={24} />
              </AppLink>
            </li>
          ))}
        </ul>
      </section>

      {texts.home.steps.length > 0 && (
        <section className={`section ${styles.visit}`}>
          <div className="container">
            <h2>Jak przygotować się do wizyty</h2>
            <ol className={styles.steps}>
              {texts.home.steps.map((step, index) => (
                <li key={index}>
                  <h3>{step.title}</h3>
                  {step.text.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>{paragraph}</p>
                  ))}
                </li>
              ))}
            </ol>
            <div className={styles.reminder}>
              {texts.home.reminder && <p>{texts.home.reminder}</p>}
              <AppLink className="button" to={`${paths.documents}#dokumenty`}>
                Sprawdź potrzebne dokumenty
              </AppLink>
            </div>
          </div>
        </section>
      )}

      <section className={`container section ${styles.about}`} data-photo={photos.about.file ? '' : undefined}>
        <Photo photo={photos.about} className={styles.aboutPhoto} sizes="(max-width: 860px) 90vw, 31rem" />
        <div>
          <h2>{t('O kancelarii')}</h2>
          {texts.home.aboutLead && <p className={styles.aboutLead}>{texts.home.aboutLead}</p>}
          {texts.home.about.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <dl className={styles.people}>
            <div>
              <dt>Notariusz</dt>
              <dd>{office.notary}</dd>
            </div>
            {office.deputy && (
              <div>
                <dt>Zastępca notarialny</dt>
                <dd>{office.deputy}</dd>
              </div>
            )}
            <div>
              <dt>Izba</dt>
              <dd>{office.chamber}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="on-navy section">
        <div className={`container ${styles.contact}`}>
          <Seal inverted className={styles.contactSeal} />
          <div>
            <h2>Zapraszamy do kancelarii</h2>
            <p className={styles.address}>
              {office.street}
              <br />
              {office.city}
            </p>
            <div className={styles.actions}>
              <a className="button" href={office.phone.href}>
                Zadzwoń: {office.phone.label}
              </a>
              <a className="button quiet" href={`mailto:${office.email}`}>
                Napisz e-mail
              </a>
              <AppLink className="button quiet" to={`${paths.contact}#dojazd`}>
                Zobacz dojazd
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
