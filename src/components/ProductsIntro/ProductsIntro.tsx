import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useReveal } from '@/hooks/useReveal'
import { cssVars } from '@/utils/cssVars'
import css from './ProductsIntro.module.css'

export default function ProductsIntro() {
  const ref = useRef<HTMLElement>(null)

  useReveal(ref)

  return (
    <section className={css.pintro} id="intro" ref={ref}>
      <h2 className={`headline reveal ${css.pintroHeadline}`}>
        Great tools are the support
        <img
          className={`inlineImg ${css.pintroImg}`}
          src="/images/inline-lime-circle.webp"
          alt="inline lime circle"
          loading="lazy"
        />{' '}
        for balanced meals, easy hydration
        <img
          className={`inlineImg ${css.pintroImg} ${css.pintroImgSp}`}
          src="/images/inline-bottle-mint-circle.webp"
          alt="inline bottle with mint"
          loading="lazy"
        />
        , and daily rituals
        <img
          className={`inlineImg ${css.pintroImg}`}
          src="/images/inline-waterfall-circle.webp"
          alt="inline waterfall circle"
          loading="lazy"
        />{' '}
        every&nbsp;day.
      </h2>

      <div className={css.pfeature}>
        <figure className={`${css.pfeatureImg} reveal`}>
          <img
            src="/images/feature-glass-bottle-with-limes.webp"
            alt="Green glass bottle with a bamboo lid surrounded by limes and mint"
            loading="lazy"
          />
        </figure>
        <div
          className={`${css.pfeatureCard} reveal`}
          style={cssVars({ '--d': '120ms' })}
        >
          <div>
            <p
              className={`label ${css.pfeatureLabel}`}
              role="img"
              aria-label="WEBLOOM"
            ></p>
            <h3 className={css.pfeatureTitle}>
              The glass bottles with bamboo lid
            </h3>
            <p className={`${css.pfeatureP} ${css.pfeaturePFirst}`}>
              A durable glass bottle with a silicone sleeve and bamboo lid that
              make every workout feel easier and safer, chosen by our studio
              experts.
            </p>
            <p className={css.pfeatureP}>
              Designed to support your active lifestyle all year round, at the
              gym, outdoors or at home. Pick your favorite color and keep your
              energy and motivation at a high level. Small daily steps lead to
              big changes.
            </p>
          </div>
          <Link className={`btn btnOutline ${css.pfeatureBtn}`} to="#catalog">
            View Products
          </Link>
        </div>
      </div>
    </section>
  )
}
