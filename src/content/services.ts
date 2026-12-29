import { entries, idMaker, line, lines, type Saved } from '../lib/saved.ts'
import { documentsFor } from './documents.ts'
import data from './services.json' with { type: 'json' }

const saved: Saved<{
  groups: {
    title: string
    summary: string
    services: { title: string; text: string; documents: string; keywords: string }[]
  }[]
}> = data

export type Service = {
  id: string
  title: string
  text: string[]
  /** Extra words people may type in the search. */
  keywords: string
  /** What to bring for this matter. */
  documents: string[]
}

export type ServiceGroup = {
  id: string
  title: string
  summary: string
  services: Service[]
}

const linkId = idMaker()

export const serviceGroups: ServiceGroup[] = entries(saved?.groups)
  .map((group) => ({ ...group, title: line(group.title), summary: line(group.summary) }))
  .filter(({ title }) => title)
  .map(({ title, summary, services }) => ({
    id: linkId(title),
    title,
    summary,
    services: entries(services)
      .map((service) => ({
        title: line(service.title),
        text: lines(service.text),
        keywords: service.keywords ?? '',
        documents: documentsFor(service.documents),
      }))
      .filter((service) => service.title)
      .map((service) => ({ ...service, id: linkId(service.title) })),
  }))

/** The first service with the list of documents that has this saved id. */
export function serviceWithDocuments(savedId: string | null | undefined): Service | undefined {
  const items = documentsFor(savedId)
  // Services with the same list share one array.
  return serviceGroups.flatMap(({ services }) => services).find(({ documents }) => documents === items)
}
