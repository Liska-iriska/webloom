import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useParallax } from '@/hooks/useParallax'
import css from './Hero.module.css'

export default function Hero() {
  const imgRef = useRef<HTMLImageElement>(null)

  useParallax(imgRef)

  return (
    <section className={css.hero} id="hero">
      <picture>
        <source
          media="(max-width: 520px)"
          srcSet="/images/hero-mobile-woman-lying-on-moss-forest.webp"
        />
        <source
          media="(max-width: 1500px)"
          srcSet="/images/main-tablet-hero.webp"
        />
        <img
          ref={imgRef}
          fetchPriority="high"
          className={css.heroImg}
          src="/images/hero-woman-lying-on-moss-forest.webp"
          alt="Woman lying on moss in a forest"
        />
      </picture>
      <div className={css.heroShade}></div>

      <div className={css.heroContent}>
        <h1 className={css.heroTitle}>
          Transform your
          <br />
          body and spirit
        </h1>

        <div className={css.heroSide}>
          <p>
            WEBLOOM is a longevity nutrition studio. Our doctors and
            nutritionists turn your blood work and daily habits into a personal
            meal plan built around you and your goals, then guide you step by
            step with regular follow-up consultations, so you feel more energy
            and focus, see clearer, glowing skin and gain more healthy years.
          </p>
          <div className={css.heroBtns}>
            <Link className="btn btnWhite" to="#about">
              Read More
            </Link>
            <Link className="btn btnGlass" to="/products">
              View Products
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
