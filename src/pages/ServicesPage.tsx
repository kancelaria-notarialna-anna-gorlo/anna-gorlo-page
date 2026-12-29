import { PageHeader } from '../components/PageHeader.tsx'
import { ServiceEntry } from '../components/ServiceEntry.tsx'
import { SideNav } from '../components/SideNav.tsx'
import { pageMeta } from '../content/pages.ts'
import { serviceGroups } from '../content/services.ts'
import { texts } from '../content/texts.ts'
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
                <ServiceEntry key={service.id} service={service} />
              ))}
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
