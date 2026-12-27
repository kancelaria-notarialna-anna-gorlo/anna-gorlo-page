import type { PhotoSlot } from '../content/photos.ts'
import styles from './Photo.module.css'

type PhotoProps = {
  photo: PhotoSlot
  /** The size of the photo on the page, in the format of the `sizes` attribute. */
  sizes: string
  /** Load right away instead of lazily. Use it for photos visible without scrolling. */
  eager?: boolean
  className?: string
}

/** Shows the photo chosen in Pages CMS, or nothing when there is none. */
export function Photo({ photo, sizes, eager = false, className = '' }: PhotoProps) {
  if (!photo.file) return null

  return (
    <img
      {...photo.file}
      className={`${styles.photo} ${className}`}
      alt={photo.label}
      sizes={sizes}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
    />
  )
}
