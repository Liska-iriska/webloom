import { useRef } from 'react'
import { useParallax } from '@/hooks/useParallax'
import css from './ProductsHero.module.css'

export default function ProductsHero() {
  const imgRef = useRef<HTMLImageElement>(null)

  useParallax(imgRef)

  return (
    <section className={css.hero} id="hero">
      <picture>
        <source
          media="(max-width: 520px)"
          srcSet="/images/products-hero-mobile-woman-in-grass.webp"
        />
        <source
          media="(max-width: 1500px)"
          srcSet="/images/tablet-woman.webp"
        />
        <img
          ref={imgRef}
          fetchPriority="high"
          className={css.heroImg}
          src="/images/products-hero-woman-in-grass.webp"
          alt="Woman lying in the grass"
        />
      </picture>
      <div className={css.heroShade}></div>

      <div className={css.heroContent}>
        <h1 className={css.heroTitle}>Everyday wellness essentials.</h1>
        <p className={css.heroNote}>
          Chosen by our nutritionists for your everyday routine.
        </p>
      </div>
    </section>
  )
}
