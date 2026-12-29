import { useRef } from 'react'
import styles from './Seal.module.css'
import { sealShapes } from './sealShapes.ts'
import { useScaleMotion } from './useScaleMotion.ts'

type SealProps = {
  /** The simplified version without lettering, for small sizes. */
  small?: boolean
  /** White with a navy drawing, for navy backgrounds. With "in-dark" only in the dark theme. */
  inverted?: boolean | 'in-dark'
  className?: string
}

function Scale({ cordWidth }: { cordWidth: number }) {
  const { stand, beam, left, right } = sealShapes
  return (
    <>
      <path d={stand} />
      <path data-part="beam" d={beam} />
      {([['left', left], ['right', right]] as const).map(([part, { cords, pan }]) => (
        <g key={part} data-part={part}>
          <path d={cords} fill="none" stroke="currentColor" strokeWidth={cordWidth} strokeLinecap="round" />
          <path d={pan} />
        </g>
      ))}
    </>
  )
}

/** The office's seal. The scale moves only while the pointer is over it. */
export function Seal({ small = false, inverted = false, className = '' }: SealProps) {
  const ref = useRef<SVGSVGElement>(null)
  useScaleMotion(ref)

  return (
    <svg
      ref={ref}
      className={`${styles.seal} ${inverted === 'in-dark' ? styles.invertedInDark : inverted ? styles.inverted : ''} ${className}`}
      viewBox="0 0 200 200"
      aria-hidden="true"
    >
      <path className={styles.ground} d={sealShapes.edge} />
      <g className={styles.drawing}>
        <path fillRule="evenodd" d={small ? sealShapes.smallRings : sealShapes.rings} />
        {small ? (
          <g transform="translate(100 100) scale(1.32) translate(-100 -99.5)">
            <Scale cordWidth={2.8} />
          </g>
        ) : (
          <>
            <path d={sealShapes.lettering} />
            <Scale cordWidth={2.4} />
          </>
        )}
      </g>
    </svg>
  )
}
