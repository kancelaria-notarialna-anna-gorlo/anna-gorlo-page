import { Announcements } from '../components/Announcements.tsx'
import { AppLink } from '../components/AppLink.tsx'
import { ChamberLogo } from '../components/ChamberLogo.tsx'
import { Icon } from '../components/Icon.tsx'
import { Missing } from '../components/Missing.tsx'
import { Photo } from '../components/Photo.tsx'
import { Seal } from '../components/Seal.tsx'
import { SearchBox } from '../components/SearchBox.tsx'
import { office } from '../content/office.ts'
import { openingHours } from '../content/openingHours.ts'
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
          <div className={styles.intro}>
            <h1>
              <span>{office.notaryTitle}</span> {office.notary}
            </h1>
            {texts.home.lead && <p className={styles.lead}>{texts.home.lead}</p>}
            <div className={styles.actions}>
              <a className="button" href={office.phone.href}>
                Zadzwoń: {office.phone.label}
              </a>
              <AppLink className="button quiet" to={`${paths.contact}#dojazd`}>
                Zobacz dojazd
              </AppLink>
            </div>
          </div>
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
            </div>
          </dl>
          <div className={styles.seal}>
            <Seal />
          </div>
        </div>
        <div className={styles.photo}>
          <Photo photo={photos.interior} eager sizes="(max-width: 860px) 100vw, 56vw" />
        </div>
      </section>

      <Announcements />

      <section className={`section ${styles.matters}`}>
        <div className={`container ${styles.halves}`}>
          <div>
            <h2>{t('Co chcą Państwo załatwić?')}</h2>
            <SearchBox label="Szukaj czynności lub dokumentów" placeholder="Szukaj, np. darowizna" />
            {texts.home.matters.length > 0 && (
              <div className={styles.common}>
                <h3>Najczęstsze sprawy</h3>
                <ul>
                  {texts.home.matters.map(({ label, to }, index) => (
                    <li key={index}>
                      <AppLink to={to}>{label}</AppLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <ul className={styles.groups}>
            {serviceGroups.map(({ id, title }) => (
              <li key={id}>
                <AppLink to={`${paths.services}#${id}`}>
                  {title}
                  <Icon name="arrow" size={24} />
                </AppLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {texts.home.steps.length > 0 && (
        <section className={`container section ${styles.halves}`}>
          <div>
            <h2>Jak przygotować się do wizyty</h2>
            {texts.home.reminder && <p className={styles.reminder}>{texts.home.reminder}</p>}
          </div>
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
        </section>
      )}

      <section className={styles.about} data-photo={photos.about.file ? '' : undefined} data-flush>
        <Photo photo={photos.about} className={styles.aboutPhoto} sizes="(max-width: 860px) 100vw, 44vw" />
        <div className={styles.aboutText}>
          <h2>{t('O kancelarii')}</h2>
          {texts.home.aboutLead && <p className={styles.aboutLead}>{texts.home.aboutLead}</p>}
          {texts.home.about.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          {office.deputy && (
            <p>
              Zastępca notarialny: <strong>{office.deputy}</strong>
            </p>
          )}
          <div className={styles.chamber}>
            <ChamberLogo />
            <strong>{office.chamber}</strong>
          </div>
        </div>
      </section>
    </>
  )
}
