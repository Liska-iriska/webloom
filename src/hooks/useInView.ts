import { useEffect, useState, type RefObject } from 'react'

/** true, поки елемент у в'юпорті (і false, коли виходить) */
export function useInView(ref: RefObject<Element | null>, threshold = 0.6) {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref, threshold])

  return inView
}
