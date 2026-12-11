import { useEffect, type RefObject } from 'react'

/**
 * Scroll-reveal: спостерігає всі елементи з класом `reveal` всередині ref
 * (і сам ref-елемент, якщо в нього є цей клас) та додає `isVisible`.
 */
export function useReveal(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current
    if (!root) return

    const targets = [
      root,
      ...root.querySelectorAll<HTMLElement>('.reveal'),
    ].filter((el) => el.classList.contains('reveal'))

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('isVisible')
          io.unobserve(entry.target)
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -6% 0px' },
    )

    targets.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ref])
}
