import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from './useMediaQuery'

const DURATION = 1500

/** Рахує від 0 до `end` (ease-out cubic), поки active = true; інакше 0 */
export function useCountUp(end: number, active: boolean) {
  const reduceMotion = usePrefersReducedMotion()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!active || reduceMotion) return

    let frame = 0
    const start = performance.now()

    const tick = (now: number) => {
      const p = Math.min((now - start) / DURATION, 1)
      setProgress(1 - Math.pow(1 - p, 3))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      setProgress(0)
    }
  }, [active, reduceMotion])

  if (reduceMotion) return end
  return active ? Math.round(end * progress) : 0
}
