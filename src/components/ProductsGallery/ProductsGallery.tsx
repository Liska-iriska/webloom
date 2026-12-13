import { useRef } from 'react'
import { useReveal } from '@/hooks/useReveal'
import { cssVars } from '@/utils/cssVars'
import css from './ProductsGallery.module.css'

export default function ProductsGallery() {
  const ref = useRef<HTMLElement>(null)

  useReveal(ref)

  return (
    <section className={css.pgallery} id="gallery" ref={ref}>
      <div className={css.pgalleryHead}>
        <h2 className={`${css.pgalleryTitle} reveal`}>
          Everything you need to cook fresh, hydrate and move with ease at home
        </h2>
        <p
          className={`${css.pgalleryText} reveal`}
          style={cssVars({ '--d': '100ms' })}
        >
          Everything here is picked by our team to fit real life, from a busy
          kitchen to a quick workout in your room. Fresh ideas and practical
          tools for eating well, staying hydrated and keeping movement close,
          every single day. Choose the tools that suit your goals and your home,
          and enjoy setup.
        </p>
      </div>
      <div className={css.pgalleryRow}>
        <figure
          className={`${css.pgalleryItem} ${css.pgalleryItemSide} ${css.pgalleryItemLeft} reveal`}
        >
          <img
            src="/images/gallery-glass-bottle-on-palm-leaf.webp"
            alt="Glass bottle with a bamboo lid next to a palm leaf"
            loading="lazy"
          />
        </figure>
        <figure
          className={`${css.pgalleryItem} ${css.pgalleryItemMain} reveal`}
          style={cssVars({ '--d': '100ms' })}
        >
          <img
            src="/images/gallery-wellness-set-on-white.webp"
            alt="Kettlebell, cookbook, glass bottles, dumbbells, mint and lime on a white surface"
            loading="lazy"
          />
        </figure>
        <figure
          className={`${css.pgalleryItem} ${css.pgalleryItemSide} ${css.pgalleryItemRight} reveal`}
          style={cssVars({ '--d': '200ms' })}
        >
          <img
            src="/images/gallery-egg-salad-bowl-on-marble.webp"
            alt="Bowl of spinach salad with an egg on a marble table"
            loading="lazy"
          />
        </figure>
      </div>
    </section>
  )
}
