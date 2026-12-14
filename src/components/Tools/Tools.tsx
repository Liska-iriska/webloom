import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useReveal } from '@/hooks/useReveal'
import { cssVars } from '@/utils/cssVars'
import css from './Tools.module.css'

export default function Tools() {
  const ref = useRef<HTMLElement>(null)

  useReveal(ref)

  return (
    <section className={css.tools} ref={ref}>
      <div className={css.toolsGrid}>
        <figure className={`${css.toolsImg} reveal`}>
          <img
            src="/images/water-bottle-by-mossy-waterfall.webp"
            alt="Green water bottle on moss by a waterfall"
            loading="lazy"
          />
        </figure>
        <div
          className={`${css.toolsCard} reveal`}
          style={cssVars({ '--d': '120ms' })}
        >
          <div>
            <p
              className={`label reveal ${css.toolsLabel}`}
              role="img"
              aria-label="WEBLOOM"
            ></p>
            <h2 className={css.toolsTitle}>Tools for balance</h2>
            <p className={`${css.toolsP} ${css.toolsPFirst}`}>
              Fitness bands, dumbbells and bottles that make every workout feel
              even easier and more fun, chosen by our studio experts.
            </p>
            <p className={css.toolsP}>
              Designed to support your active lifestyle all year round, at home,
              outdoors or at the gym. Pick your favorites and keep your energy
              and motivation high. Small daily steps lead to big changes.
            </p>
          </div>
          <Link className="btn btnOutline" to="/products">
            View Products
          </Link>
        </div>
      </div>
    </section>
  )
}
