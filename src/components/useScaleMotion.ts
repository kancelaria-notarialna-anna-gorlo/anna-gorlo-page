import { useEffect, type RefObject } from 'react'

/** Center of the beam, half of its length, and how far below the center the cords are attached. */
const PIVOT = { x: 100, y: 76 }
const ARM = 36
const DROP = 1

/** How far the beam leans when the pointer is at the edge of the seal, in degrees. */
const LEAN = 8

/**
 * Tips the scale in the seal towards the pointer, only while the pointer is over the seal
 * (or over the link around it). Otherwise the scale stands still.
 */
export function useScaleMotion(ref: RefObject<SVGSVGElement | null>) {
  useEffect(() => {
    const svg = ref.current
    const beam = svg?.querySelector<SVGGElement>('[data-part="beam"]')
    const left = svg?.querySelector<SVGGElement>('[data-part="left"]')
    const right = svg?.querySelector<SVGGElement>('[data-part="right"]')
    if (!svg || !beam || !left || !right) return

    const area: Element = svg.closest('a') ?? svg
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    let hovered = false
    let target = 0
    let angle = 0
    let speed = 0
    let swing = 0
    let swingSpeed = 0
    let frame = 0
    let time = 0

    function draw() {
      const radians = (angle * Math.PI) / 180
      const cos = Math.cos(radians)
      const sin = Math.sin(radians)
      beam!.setAttribute('transform', `rotate(${angle.toFixed(3)} ${PIVOT.x} ${PIVOT.y})`)
      for (const [pan, arm] of [[left!, -ARM], [right!, ARM]] as const) {
        // The pans follow the ends of the beam, but keep hanging down.
        const x = arm * cos - DROP * sin - arm
        const y = arm * sin + DROP * cos - DROP
        pan.setAttribute(
          'transform',
          `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${swing.toFixed(2)} ${PIVOT.x + arm} ${PIVOT.y + DROP})`,
        )
      }
    }

    function step(now: number) {
      const seconds = Math.min(0.032, (now - time) / 1000)
      time = now
      // After the pointer leaves, stronger damping brings the scale to rest without further swinging.
      speed += ((target - angle) * 38 - speed * (hovered ? 3.4 : 11)) * seconds
      angle += speed * seconds
      swingSpeed += ((-speed * 0.16 - swing) * 60 - swingSpeed * (hovered ? 4 : 14)) * seconds
      swing += swingSpeed * seconds

      const moving = Math.abs(speed) + Math.abs(target - angle) + Math.abs(swingSpeed) + Math.abs(swing) > 0.04
      if (!moving) {
        angle = target
        speed = swing = swingSpeed = 0
      }
      draw()
      frame = moving ? requestAnimationFrame(step) : 0
    }

    function wake() {
      if (frame) return
      time = performance.now()
      frame = requestAnimationFrame(step)
    }

    function onMove(event: Event) {
      const { pointerType, clientX } = event as PointerEvent
      if (pointerType === 'touch' || reducedMotion.matches) return
      const { left: start, width } = svg!.getBoundingClientRect()
      const offset = (clientX - start) / width - 0.5
      hovered = true
      target = Math.max(-1, Math.min(1, offset * 2)) * LEAN
      wake()
    }

    function onLeave() {
      if (!hovered) return
      hovered = false
      target = 0
      wake()
    }

    area.addEventListener('pointermove', onMove)
    area.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      area.removeEventListener('pointermove', onMove)
      area.removeEventListener('pointerleave', onLeave)
    }
  }, [ref])
}
