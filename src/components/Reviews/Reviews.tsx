import { useRef } from 'react'
import { useReveal } from '@/hooks/useReveal'
import { cssVars } from '@/utils/cssVars'
import css from './Reviews.module.css'

const STARS = [0, 1, 2, 3, 4]

export default function Reviews() {
  const ref = useRef<HTMLElement>(null)

  useReveal(ref)

  return (
    <section className={css.reviews} ref={ref}>
      <div className={`offset ${css.reviewsHead}`}>
        <p className="label reveal" role="img" aria-label="WEBLOOM"></p>
        <h2 className={`headline headlineMd reveal ${css.reviewsHeadline}`}>
          Loved by our clients. See how our personal plans bring more energy,
          focus and confidence every day.
        </h2>
      </div>

      <div className={css.reviewsGrid}>
        <figure className={`${css.reviewsPortrait} reveal`}>
          <img
            src="/images/woman-portrait-birch-forest.webp"
            alt="Portrait of a smiling client in a birch forest"
            loading="lazy"
          />
          <figcaption className={`glass glassWarm ${css.quote}`}>
            <div className={css.stars} role="img" aria-label="5 out of 5 stars">
              {STARS.map((i) => (
                <svg
                  key={i}
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <use href="/sprite.svg#icon-star" />
                </svg>
              ))}
            </div>
            <p>
              “Regular check-ins keep me on track without any <br />
              stress. My nutritionist adjusts the plan as my life is
              <br /> busy, and that support really helps me stay confident.”
            </p>
            <span>MAYA COLLINS</span>
          </figcaption>
        </figure>

        <div>
          <figure
            className={`${css.reviewsPhone} reveal`}
            style={cssVars({ '--d': '100ms' })}
          >
            <picture>
              <source
                media="(max-width: 1440px)"
                srcSet="/images/phone-2.webp"
              />
              <img
                src="/images/phone-mockup-testimonials.webp"
                alt="Phone showing client testimonials"
                loading="lazy"
              />
            </picture>
          </figure>
          <figure
            className={`${css.reviewsYoga} reveal`}
            style={cssVars({ '--d': '200ms' })}
          >
            <img
              src="/images/yoga-mat-and-green-dumbbells.webp"
              alt="Green yoga mat and dumbbells"
              loading="lazy"
            />
          </figure>
        </div>
      </div>
    </section>
  )
}
