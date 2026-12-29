import { line, type Saved } from '../lib/saved.ts'
import data from './office.json' with { type: 'json' }

const saved: Saved<{
  phone: string
  secondPhone: string
  email: string
  deputy: string
  address: { street: string; city: string }
}> = data

type Phone = { label: string; href: string }

function phone(number: string | null | undefined): Phone | null {
  const label = line(number)
  const digits = label.replace(/[^\d+]/g, '').replace(/^00/, '+')
  if (!digits) return null
  return { label, href: `tel:${digits.startsWith('+') ? digits : `+48${digits}`}` }
}

const street = line(saved?.address?.street)
const city = line(saved?.address?.city)

/** The map is a drawing of one place (components/mapShapes.ts), so it disappears when the address changes. */
const onMap = /^ul\.\sNadjeziorna\s23\b/.test(street)

export const office = {
  name: 'Kancelaria Notarialna w\u00a0Ełku, notariusz Anna\u00a0Gorlo',
  officeName: 'Kancelaria Notarialna w\u00a0Ełku',
  notaryTitle: 'Notariusz',
  notary: 'Anna Gorlo',
  deputy: line(saved?.deputy),
  street,
  city,
  region: 'woj. warmińsko-mazurskie',
  /** The main number, and the second one if there is any. */
  phone: phone(saved?.phone) ?? phone(saved?.secondPhone) ?? { label: '', href: '' },
  secondPhone: phone(saved?.phone) && phone(saved?.secondPhone),
  email: (saved?.email ?? '').trim(),
  chamber: 'Izba Notarialna w\u00a0Białymstoku',
  onMap,
  /** The center of the drawing. Search engines read it (see structuredData.ts). */
  coordinates: onMap ? { lat: 53.817991, lng: 22.350674 } : null,
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=' +
    // Without the number of the unit, which Google Maps does not know.
    encodeURIComponent(`${street.replace(/\/.*/, '')}, ${city}`.replace(/\s/g, ' ')),
}
