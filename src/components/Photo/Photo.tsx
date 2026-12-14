import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useReveal } from '@/hooks/useReveal'
import { cssVars } from '@/utils/cssVars'
import css from './Photo.module.css'

export default function Photo() {
  const ref = useRef<HTMLElement>(null)

  useReveal(ref)

  return (
    <section className={css.photo} id="fresh" ref={ref}>
      <picture>
        <source media="(max-width: 500px)" srcSet="/images/mobile-hands.webp" />
        <img
          className={css.photoImg}
          src="/images/hands-holding-green-sprout.webp"
          alt="Hands holding a green sprout"
          loading="lazy"
        />
      </picture>
      <div className={css.photoShade}></div>
      <div className={css.photoTop}>
        <Link to="/" aria-label="WEBLOOM — back to top">
          <img
            className={css.photoLogo}
            src="/logo.svg"
            alt="WEBLOOM"
            loading="lazy"
          />
        </Link>
        <svg className="infinity" viewBox="0 0 32 16" aria-hidden="true">
          <use href="/sprite.svg#icon-infinity" />
        </svg>
      </div>
      <div className={css.photoBottom}>
        <h2 className={`${css.photoTitle} reveal`}>
          Freshness that renews
          <br />
          your natural health core
        </h2>
        <p
          className={`${css.photoText} reveal`}
          style={cssVars({ '--d': '120ms' })}
        >
          Build a healthier lifestyle that grows with you.
          <br />
          Small daily steps leading to deep transformation.
        </p>
      </div>
    </section>
  )
}
