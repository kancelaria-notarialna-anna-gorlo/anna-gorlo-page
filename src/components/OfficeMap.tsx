import { lazy, Suspense } from 'react'
import styles from './OfficeMap.module.css'
import { Seal } from './Seal.tsx'

const MapDrawing = lazy(() => import('./MapDrawing.tsx'))

/**
 * Map of the surroundings, drawn from OpenStreetMap data and kept in the site itself, so no visitor data
 * reaches a third party.
 */
export function OfficeMap() {
  return (
    <div className={styles.map}>
      <Suspense>
        <MapDrawing />
      </Suspense>
      <div className={styles.pin}>
        <Seal small />
      </div>
      <a className={styles.source} href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
        © autorzy OpenStreetMap
      </a>
    </div>
  )
}
