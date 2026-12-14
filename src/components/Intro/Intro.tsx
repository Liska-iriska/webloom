import { useRef } from 'react'
import { useModal } from '@/context/ModalContext'
import { useReveal } from '@/hooks/useReveal'
import { cssVars } from '@/utils/cssVars'
import Cards from '@/components/Cards/Cards'
import css from './Intro.module.css'

const trio = [
  {
    src: '/images/salad-bowl-top-view.webp',
    alt: 'Fresh salad bowl, top view',
  },
  {
    src: '/images/green-juice-bottle-in-hand.webp',
    alt: 'Hand holding a green juice bottle',
  },
  {
    src: '/images/green-kettlebell-3kg.webp',
    alt: 'Green 3 kg kettlebell',
  },
]

export default function Intro() {
  const { openModal } = useModal()
  const sectionRef = useRef<HTMLElement>(null)

  useReveal(sectionRef)

  return (
    <section className={css.intro} id="about" ref={sectionRef}>
      <div className="offset">
        <div className="label reveal" role="img" aria-label="WEBLOOM"></div>
        <h2 className="headline reveal">
          Longevity nutrition built around your unique body and daily routines,{' '}
          <span className="muted">
            guided by experienced experts, and designed to support the way you
            live every day.
          </span>
        </h2>

        <div className={css.trio}>
          {trio.map(({ src, alt }, i) => (
            <figure
              key={src}
              className={`${css.trioItem} reveal`}
              style={cssVars({ '--d': `${i * 100}ms` })}
            >
              <img src={src} alt={alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>

      <div className={`offset ${css.introSecond}`}>
        <h2 className={`headline reveal ${css.secondHeadline}`}>
          Nutrition is the foundation{' '}
          <img
            className="inlineImg"
            src="/images/inline-avocado-circle.webp"
            alt="inline avocado circle"
            loading="lazy"
          />{' '}
          for lasting health, real strength{' '}
          <img
            className="inlineImg"
            src="/images/inline-yellow-flowers-circle.webp"
            alt="inline yellow flowers circle"
            loading="lazy"
          />
          , and inner balance{' '}
          <img
            className="inlineImg"
            src="/images/inline-moss-leaf-circle.webp"
            alt="inline moss leaf circle"
            loading="lazy"
          />{' '}
          in everyday life.
        </h2>
        <button
          className="btn btnOutline reveal"
          type="button"
          onClick={() =>
            openModal(
              'The Read More button works, but this page does not exist yet.',
            )
          }
        >
          Read More
        </button>
      </div>

      <Cards />
    </section>
  )
}
