import type { CSSProperties } from 'react'

/** Дозволяє передавати кастомні CSS-змінні в style: cssVars({ '--d': '120ms' }) */
export const cssVars = (vars: Record<string, string | number>) =>
  vars as CSSProperties
