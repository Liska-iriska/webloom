import { useEffect, type RefObject } from 'react'
import { usePrefersReducedMotion } from './useMediaQuery'

/** Паралакс для hero-картинки (як у main.js: scrollY * 0.18, scale 1.08) */
export function useParallax(ref: RefObject<HTMLElement | null>) {
  const reduceMotion = usePrefersReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || reduceMotion) return

    let ticking = false

    const update = () => {
      const y = window.scrollY
      if (y < window.innerHeight * 1.2) {
        el.style.transform = `translate3d(0,${(y * 0.18).toFixed(1)}px,0) scale(1.08)`
      }
      ticking = false
    }

    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      el.style.transform = ''
    }
  }, [ref, reduceMotion])
}
