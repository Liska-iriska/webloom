import { useRef, type ReactNode } from 'react'
import { useCountUp } from '@/hooks/useCountUp'
import { useInView } from '@/hooks/useInView'
import { cssVars } from '@/utils/cssVars'
import css from './Metric.module.css'

interface MetricProps {
  /** відсоток; він же висота стовпчика в px */
  value: number
  name: ReactNode
}

export default function Metric({ value, name }: MetricProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const count = useCountUp(value, inView)

  return (
    <div
      ref={ref}
      className={`${css.metric} ${inView ? css.isVisible : ''}`}
      style={cssVars({ '--h': value })}
    >
      <div className={css.metricNum}>
        <b>{count}</b>%
      </div>
      <div className={css.metricName}>{name}</div>
      <i className={css.metricBar}></i>
    </div>
  )
}
