import { AppLink } from '../components/AppLink.tsx'
import { Disclosure } from '../components/Disclosure.tsx'
import { PageHeader } from '../components/PageHeader.tsx'
import { SideNav } from '../components/SideNav.tsx'
import { pageMeta, paths } from '../content/pages.ts'
import { serviceGroups } from '../content/services.ts'
import { texts } from '../content/texts.ts'
import { t } from '../lib/text.ts'
import { usePageMeta } from '../lib/usePageMeta.ts'

export function ServicesPage() {
  usePageMeta(pageMeta.services)

  return (
    <>
      <PageHeader title="Czynności notarialne" lead={texts.servicesLead} />
      <div className="container with-side-nav">
        <SideNav items={serviceGroups} />
        <div>
          {serviceGroups.map((group) => (
            <section key={group.id} id={group.id} className="entry-group">
              <h2>{group.title}</h2>
              {group.summary && <p className="entry-summary">{group.summary}</p>}
              {group.services.map((service) => (
                <Disclosure key={service.id} id={service.id} title={service.title}>
                  {service.text.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                  {service.documents.length > 0 && (
                    <>
                      <h4>{t('Dokumenty do tej sprawy')}</h4>
                      <ul className="checklist">
                        {service.documents.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                      <p>
                        <AppLink to={`${paths.documents}#dokumenty`}>{t('Zobacz też, co jest potrzebne zawsze')}</AppLink>
                      </p>
                    </>
                  )}
                </Disclosure>
              ))}
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
