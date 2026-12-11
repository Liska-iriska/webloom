import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Заміна "smooth anchor scroll" з main.js для React Router:
 * - зміна сторінки → скрол нагору миттєво (або до #hash)
 * - клік по #hash / logo на тій самій сторінці → плавний скрол
 * (плавність/вимкнення при reduced-motion керує `scroll-behavior` у index.css)
 */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const prevPath = useRef<string | null>(null)

  useEffect(() => {
    const pathChanged = prevPath.current !== pathname
    prevPath.current = pathname
    const behavior: ScrollBehavior = pathChanged ? 'instant' : 'auto'

    const id = hash.slice(1)
    const target = id && id !== 'top' ? document.getElementById(id) : null

    if (target) target.scrollIntoView({ behavior, block: 'start' })
    else window.scrollTo({ top: 0, behavior })
  }, [pathname, hash, key])

  return null
}
