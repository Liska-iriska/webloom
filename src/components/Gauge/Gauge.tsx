import { useRef } from 'react'
import { useCountUp } from '@/hooks/useCountUp'
import { useInView } from '@/hooks/useInView'
import { cssVars } from '@/utils/cssVars'
import css from './Gauge.module.css'

interface GaugeProps {
  /** наскільки заповнена дуга, 0-100 */
  fill: number
  /** число, яке відраховується в центрі */
  value: number
  caption: string
}

const ARC = 'M3 61C3 28.9675 28.9675 3 61 3C93.0325 3 119 28.9675 119 61'

export default function Gauge({ fill, value, caption }: GaugeProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const count = useCountUp(value, inView)

  return (
    <div
      ref={ref}
      className={`${css.gauge} ${inView ? css.isVisible : ''}`}
      style={cssVars({ '--v': fill })}
    >
      <svg viewBox="0 0 122 64" aria-hidden="true">
        <path className={css.gaugeTrack} d={ARC} pathLength="100" />
        <path className={css.gaugeBar} d={ARC} pathLength="100" />
      </svg>
      <div className={css.gaugeValue}>
        <b>{count}</b>%<small>{caption}</small>
      </div>
    </div>
  )
}
