import { useRef } from 'react'
import { useReveal } from '@/hooks/useReveal'
import { cssVars } from '@/utils/cssVars'
import type { Product } from '@/data/products'
import css from './ProductCard.module.css'

interface ProductCardProps {
  product: Product
  variant: 'grid' | 'featured' | 'wide'
  cols?: number
  categoryLabel?: string
  badge?: string

  delay?: number
}

const money = (n: number) => `$${n.toFixed(2)}`

export default function ProductCard({
  product,
  variant,
  cols,
  categoryLabel,
  badge,
  delay = 0,
}: ProductCardProps) {
  const ref = useRef<HTMLElement>(null)
  const { id, name, price, oldPrice, image, imageMobile, alt } = product

  useReveal(ref)

  const variantClass =
    variant === 'grid'
      ? `${css.pcardGrid} ${cols === 2 ? css.pcardCols2 : ''}`
      : variant === 'wide'
        ? `${css.pcardFeat} ${css.pcardWide}`
        : css.pcardFeat

  return (
    <article
      ref={ref}
      className={`${css.pcard} ${variantClass} reveal`}
      style={cssVars({ '--d': `${delay}ms` })}
    >
      {badge && <span className={css.pcardBadge}>{badge}</span>}
      {categoryLabel && <span className={css.pcardCat}>{categoryLabel}</span>}
      <picture>
        {imageMobile && (
          <source media="(max-width: 767px)" srcSet={imageMobile} />
        )}
        <img className={css.pcardImg} src={image} alt={alt} loading="lazy" />
      </picture>
      <div className={css.pcardMeta}>
        <span className={css.pcardId}>({id})</span>
        <h3 className={css.pcardName}>{name}</h3>
        <span className={css.pcardPrice}>
          {oldPrice !== undefined && <s>{money(oldPrice)}</s>} {money(price)}
        </span>
      </div>
    </article>
  )
}
