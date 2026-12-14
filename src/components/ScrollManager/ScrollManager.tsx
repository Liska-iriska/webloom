import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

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
