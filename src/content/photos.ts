import files, { type PhotoFile } from 'virtual:photos'

export type PhotoSlot = {
  /** What the photo shows, for people who cannot see it. */
  label: string
  /** The photo chosen in Pages CMS (photos.json). Without it the page leaves the photo out. */
  file?: PhotoFile
}

export const photos = {
  interior: { label: 'Gabinet w\u00a0Kancelarii Notarialnej w\u00a0Ełku', file: files.interior },
  about: { label: 'Wnętrze kancelarii', file: files.about },
  entrance: { label: 'Wejście do kancelarii', file: files.entrance },
} satisfies Record<string, PhotoSlot>
