import { useRef } from 'react'
import { useParallax } from '@/hooks/useParallax'
import { useReveal } from '@/hooks/useReveal'
import { cssVars } from '@/utils/cssVars'
import css from './ProductsHero.module.css'

export default function ProductsHero() {
  const sectionRef = useRef<HTMLElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)

  useReveal(sectionRef)
  useParallax(imgRef)

  return (
    <section className={css.hero} id="hero" ref={sectionRef}>
      <picture>
        <source
          media="(max-width: 767px)"
          srcSet="/images/products-hero-mobile-woman-in-grass1.webp"
        />
        <source
          media="(max-width: 1500px)"
          srcSet="/images/tablet-woman.webp"
        />
        <img
          ref={imgRef}
          className={css.heroImg}
          src="/images/products-hero-woman-in-grass.webp"
          alt="Woman lying in the grass"
        />
      </picture>
      <div className={css.heroShade}></div>

      <div className={css.heroContent}>
        <h1 className={`${css.heroTitle} reveal`}>
          Everyday wellness essentials.
        </h1>
        <p
          className={`${css.heroNote} reveal`}
          style={cssVars({ '--d': '120ms' })}
        >
          Chosen by our nutritionists for your everyday routine.
        </p>
      </div>
    </section>
  )
}
