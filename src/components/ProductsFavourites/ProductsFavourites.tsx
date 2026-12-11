import { useRef } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '@/components/ProductCard/ProductCard'
import { useModal } from '@/context/ModalContext'
import { featuredProducts } from '@/data/products'
import { useReveal } from '@/hooks/useReveal'
import { cssVars } from '@/utils/cssVars'
import css from './ProductsFavourites.module.css'

export default function ProductsFavourites() {
  const { openModal } = useModal()
  const ref = useRef<HTMLElement>(null)

  useReveal(ref)

  return (
    <section className={css.pfav} id="favorites" ref={ref}>
      <div className={css.pfavHead}>
        <h2 className={`${css.pfavTitle} reveal`}>
          Find your wellness favorites
        </h2>
        <div
          className={`${css.pfavActions} reveal`}
          style={cssVars({ '--d': '100ms' })}
        >
          <Link className={`pill isActive ${css.pfavPill}`} to="#catalog">
            Shop All
          </Link>
          <button
            className={`pill ${css.pfavPill}`}
            type="button"
            onClick={() =>
              openModal(
                'The New Arrivals button works, but this page does not exist yet.',
              )
            }
          >
            New Arrivals
          </button>
        </div>
      </div>

      <div className={css.pfavCards}>
        {featuredProducts.map((product, i) => (
          <ProductCard
            key={product.name}
            product={product}
            variant={product.wide ? 'wide' : 'featured'}
            badge={product.badge}
            delay={i * 100}
          />
        ))}
      </div>
    </section>
  )
}
