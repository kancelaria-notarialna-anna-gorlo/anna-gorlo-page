import { ContactSection } from '../components/ContactSection.tsx'
import { Photo } from '../components/Photo.tsx'
import { pageMeta } from '../content/pages.ts'
import { photos } from '../content/photos.ts'
import { texts } from '../content/texts.ts'
import { usePageMeta } from '../lib/usePageMeta.ts'
import styles from './ContactPage.module.css'

export function ContactPage() {
  usePageMeta(pageMeta.contact)

  return (
    <>
      <ContactSection className={styles.contact} directions={texts.contact.directions}>
        <h1>Kontakt</h1>
        {texts.contact.lead && <p className="lead">{texts.contact.lead}</p>}
      </ContactSection>

      {photos.entrance.file && (
        <div className="container section">
          <Photo photo={photos.entrance} className={styles.entrance} sizes="90vw" />
        </div>
      )}
    </>
  )
}
