import { office } from './office.ts'

const street = office.street.replace(/\s/g, ' ')

export const paths = {
  home: '/',
  contact: '/kontakt',
  services: '/czynnosci-notarialne',
  documents: '/dokumenty-i-oplaty',
  news: '/aktualnosci',
  privacy: '/polityka-prywatnosci',
} as const

export type PageKey = keyof typeof paths

/** Browser tab titles and descriptions shown in search results. The home page has its own title below. */
export const pageMeta: Record<PageKey, { title: string | null; description: string }> = {
  home: {
    title: null,
    description:
      `Kancelaria Notarialna w Ełku, notariusz Anna Gorlo, ${street}. Akty notarialne, sprawy spadkowe, pełnomocnictwa i poświadczenia.`,
  },
  contact: {
    title: 'Kontakt',
    description:
      `Adres, telefon, e-mail, godziny otwarcia i dojazd do Kancelarii Notarialnej w Ełku, ${street}.`,
  },
  services: {
    title: 'Czynności notarialne',
    description:
      'Sprzedaż i darowizna nieruchomości, testamenty, sprawy spadkowe, umowy majątkowe, spółki, pełnomocnictwa i poświadczenia w Ełku.',
  },
  documents: {
    title: 'Dokumenty i opłaty',
    description:
      'Jakie dokumenty przygotować na wizytę u notariusza w Ełku i z czego składa się koszt czynności notarialnej.',
  },
  news: {
    title: 'Aktualności',
    description:
      'Bieżące informacje i ogłoszenia Kancelarii Notarialnej w Ełku: zmiany godzin otwarcia, dni wolne i komunikaty dla klientów.',
  },
  privacy: {
    title: 'Polityka prywatności',
    description:
      'Jakie dane osobowe przetwarza Kancelaria Notarialna w Ełku, w jakim celu i jak długo, oraz jakie prawa przysługują klientom.',
  },
}

/** People search for "notariusz", so the title of the home page starts with it. */
const homeTitle = `Notariusz ${office.notary} – Kancelaria Notarialna w Ełku`

/** The whole title of a page, as in the browser tab. */
export function fullTitle(title: string | null): string {
  return title ? `${title} | ${office.name}` : homeTitle
}

/** The main menu. The news page joins it only when there is an announcement (see lib/useNavigation.ts). */
export const navigation = [
  { to: paths.home, label: 'Kancelaria' },
  { to: paths.services, label: 'Czynności notarialne' },
  { to: paths.documents, label: 'Dokumenty i\u00a0opłaty' },
  { to: paths.news, label: 'Aktualności' },
  { to: paths.contact, label: 'Kontakt' },
]
