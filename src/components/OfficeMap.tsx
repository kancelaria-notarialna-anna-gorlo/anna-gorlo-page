import { t } from '../lib/text.ts'
import { mapShapes } from './mapShapes.ts'
import styles from './OfficeMap.module.css'
import { Seal } from './Seal.tsx'

/** Names along the streets. Each path runs in the reading direction. */
const streets = [
  { name: 'ul. Wojska Polskiego', d: 'M693 362C780 400 850 430 925 474C1010 524 1090 575 1157 632', at: '45%' },
  { name: 'ul. Nadjeziorna', d: 'M388 292C440 345 480 366 548 384C600 398 640 440 694 466', at: '37%' },
  { name: 'ul. Kościuszki', d: 'M758 284L1062 176L1300 82', at: '40%' },
  { name: 'ul. Kilińskiego', d: 'M1176 690C1180 780 1184 850 1222 1000', at: '42%' },
  { name: 'ul. Parkowa', d: 'M782 790L960 545', at: '46%' },
]

/**
 * Map of the surroundings, drawn from OpenStreetMap data and kept in the site itself, so no visitor data
 * reaches a third party. The drawing covers only the current address (see mapShapes.ts).
 */
export default function OfficeMap() {
  return (
    <div className={styles.map}>
      <svg
        viewBox="0 0 1400 1000"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={t('Mapa: kancelaria przy ul. Nadjeziornej 23, nad Jeziorem Ełckim, obok ul. Wojska Polskiego')}
      >
        <defs>
          {streets.map(({ name, d }, index) => (
            <path key={name} id={`street-${index}`} d={d} />
          ))}
        </defs>
        <g className={styles.drawing}>
          <path className={styles.water} d={mapShapes.water} />
          <path className={styles.green} d={mapShapes.green} />
          <g className={styles.roads}>
            <path strokeWidth="2.5" d={mapShapes.foot} />
            <path strokeWidth="5" d={mapShapes.service} />
            <path strokeWidth="13" d={mapShapes.street} />
            <path strokeWidth="20" d={mapShapes.main} />
          </g>
          <path className={styles.buildings} d={mapShapes.buildings} />
          <path className={styles.office} d={mapShapes.office} />
          {streets.map(({ name, at }, index) => (
            <text key={name} className={styles.street} dy="0.33em">
              <textPath href={`#street-${index}`} startOffset={at} textAnchor="middle">
                {name}
              </textPath>
            </text>
          ))}
          <text className={styles.lake} x="395" y="600" textAnchor="middle">
            Jezioro Ełckie
          </text>
        </g>
      </svg>
      <div className={styles.pin}>
        <Seal small />
      </div>
      <a className={styles.source} href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
        © autorzy OpenStreetMap
      </a>
    </div>
  )
}
