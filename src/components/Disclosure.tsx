import type { ReactNode } from 'react'
import styles from './Disclosure.module.css'
import { Icon } from './Icon.tsx'

type Props = {
  id: string
  title: string
  /** Date of the entry (yyyy-mm-dd), shown next to the title. */
  date?: string
  /** Paragraphs that stay visible while the entry is closed. */
  intro?: string[]
  /** Says next to the plus sign what the entry opens. */
  more?: string
  /** Marks the entry as the only thing to print (see global.css). */
  sheet?: boolean
  heading?: 'h2' | 'h3'
  children: ReactNode
}

const dateFormat = new Intl.DateTimeFormat('pl-PL', { dateStyle: 'long', timeZone: 'UTC' })

/** Expandable entry that can be linked to by its id. */
export function Disclosure({ id, title, date, intro = [], more, sheet, heading: Heading = 'h3', children }: Props) {
  return (
    <details
      id={id}
      className={date ? `${styles.disclosure} ${styles.dated}` : styles.disclosure}
      data-sheet={sheet ? '' : undefined}
    >
      <summary>
        {date && <time dateTime={date}>{dateFormat.format(new Date(date))}</time>}
        <div className={styles.heading}>
          <Heading>{title}</Heading>
          {intro.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <span className={more ? `${styles.more} ${styles.words}` : styles.more}>
          {more}
          <Icon name="plus" size={22} />
        </span>
      </summary>
      <div className={styles.content}>{children}</div>
    </details>
  )
}
