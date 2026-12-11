import { useEffect, useRef, useState } from 'react'
import ProductCard from '@/components/ProductCard/ProductCard'
import {
  catalogProducts,
  filters,
  type Category,
  type CatalogProduct,
} from '@/data/products'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useReveal } from '@/hooks/useReveal'
import { cssVars } from '@/utils/cssVars'
import css from './Catalog.module.css'

type Filter = 'all' | Category
type Sort = 'featured' | 'price-asc' | 'price-desc' | 'name'

const sortOptions: { value: Sort; label: string }[] = [
  { value: 'featured', label: 'featured' },
  { value: 'price-asc', label: 'price: low to high' },
  { value: 'price-desc', label: 'price: high to low' },
  { value: 'name', label: 'name: A–Z' },
]

const viewButtons = [
  { cols: 1, viewBox: '0 0 17 17', className: css.pviewBtnOne },
  { cols: 2, viewBox: '0 0 17 17', className: css.pviewBtnTwo },
  { cols: 3, viewBox: '0 0 26 17', className: css.pviewBtnThree },
  { cols: 4, viewBox: '0 0 35 17', className: css.pviewBtnFour },
]

/*  Скільки карток у ряд (mobile first):
    < 768px      : 1 або 2 (за замовч. 1 → 3 картки; при 2 в ряд → 4 картки)
    768–1439px   : 2 або 3 (за замовч. 3)
    1440px+      : 3 або 4 (за замовч. 4) */
const COLS_BY_BREAKPOINT = {
  mobile: { def: 1, list: [1, 2] },
  tablet: { def: 3, list: [2, 3] },
  desktop: { def: 4, list: [3, 4] },
} as const

const MOBILE_STEP_1 = 3
const MOBILE_STEP_2 = 4

function sortProducts(products: CatalogProduct[], sort: Sort) {
  const indexed = products.map((product, order) => ({ product, order }))
  indexed.sort((a, b) => {
    switch (sort) {
      case 'price-asc':
        return a.product.price - b.product.price || a.order - b.order
      case 'price-desc':
        return b.product.price - a.product.price || a.order - b.order
      case 'name':
        return a.product.name.localeCompare(b.product.name) || a.order - b.order
      default:
        return a.order - b.order
    }
  })
  return indexed.map(({ product }) => product)
}

export default function Catalog() {
  const sectionRef = useRef<HTMLElement>(null)
  const sortRef = useRef<HTMLDivElement>(null)

  const isTablet = useMediaQuery('(min-width: 768px)')
  const isDesktop = useMediaQuery('(min-width: 1440px)')
  const breakpoint = isDesktop ? 'desktop' : isTablet ? 'tablet' : 'mobile'
  const isMobile = breakpoint === 'mobile'

  const [filter, setFilter] = useState<Filter>('all')
  const [sort, setSort] = useState<Sort>('featured')
  const [sortOpen, setSortOpen] = useState(false)
  // вибір кількості в ряд пам'ятається окремо для кожного breakpoint
  const [chosenCols, setChosenCols] = useState<Partial<Record<string, number>>>(
    {},
  )
  // скільки разів натиснули "Show More"; скидається при зміні фільтра / колонок
  const [more, setMore] = useState({ key: '', clicks: 0 })

  useReveal(sectionRef)

  const { def, list } = COLS_BY_BREAKPOINT[breakpoint]
  const picked = chosenCols[breakpoint]
  const cols =
    picked !== undefined && (list as readonly number[]).includes(picked)
      ? picked
      : def

  const step = isMobile && cols === 2 ? MOBILE_STEP_2 : MOBILE_STEP_1
  const moreKey = `${breakpoint}|${filter}|${cols}`
  const clicks = more.key === moreKey ? more.clicks : 0

  const matched = sortProducts(catalogProducts, sort).filter(
    (p) => filter === 'all' || p.categories.includes(filter),
  )
  const visible = isMobile ? matched.slice(0, step * (clicks + 1)) : matched
  const hasMore = isMobile && visible.length < matched.length

  const count =
    filter === 'all'
      ? `${catalogProducts.length} products`
      : `${matched.length} ${matched.length === 1 ? 'product' : 'products'}`

  // dropdown сортування: закриття кліком поза ним і Escape
  useEffect(() => {
    if (!sortOpen) return
    const onClick = (e: MouseEvent) => {
      if (!sortRef.current?.contains(e.target as Node)) setSortOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSortOpen(false)
    }
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [sortOpen])

  const currentSort = sortOptions.find((o) => o.value === sort)!

  return (
    <section className={css.pshop} id="catalog" ref={sectionRef}>
      <div
        className={css.pfilters}
        role="group"
        aria-label="Product categories"
      >
        {filters.map(({ value, label }) => (
          <button
            key={value}
            className={`pill ${css.pfilterBtn} ${filter === value ? 'isActive' : ''}`}
            type="button"
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className={css.ptoolbar}>
        <div className={css.psort} ref={sortRef}>
          <span id="sortLabel">Sort:</span>
          <button
            className={css.psortBtn}
            id="sortBtn"
            type="button"
            aria-haspopup="listbox"
            aria-expanded={sortOpen}
            aria-labelledby="sortLabel sortBtn"
            onClick={() => setSortOpen((open) => !open)}
          >
            <span>{currentSort.label}</span>
          </button>
          <ul
            className={`${css.psortList} ${sortOpen ? css.isOpen : ''}`}
            role="listbox"
            tabIndex={-1}
            aria-labelledby="sortLabel"
          >
            {sortOptions.map(({ value, label }) => (
              <li
                key={value}
                role="option"
                aria-selected={sort === value}
                onClick={() => {
                  setSort(value)
                  setSortOpen(false)
                }}
              >
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className={css.ptoolbarRight}>
          <span aria-live="polite">{count}</span>
          <div className={css.pview} role="group" aria-label="Products per row">
            {viewButtons.map(({ cols: n, viewBox, className }) => (
              <button
                key={n}
                type="button"
                className={`${css.pviewBtn} ${className}`}
                aria-label={`${n} per row`}
                aria-pressed={cols === n}
                onClick={() =>
                  setChosenCols((prev) => ({ ...prev, [breakpoint]: n }))
                }
              >
                <svg viewBox={viewBox} aria-hidden="true" fill="currentColor">
                  <use href={`/sprite.svg#icon-view-${n}`} />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        className={css.pgrid}
        data-cols={cols}
        style={cssVars({ '--cols': cols })}
      >
        {visible.map((product, i) => (
          <ProductCard
            key={product.name}
            product={product}
            variant="grid"
            cols={cols}
            categoryLabel={product.categoryLabel}
            delay={(i % 4) * 70}
          />
        ))}
      </div>

      {hasMore && (
        <div className={css.pshopMore}>
          <button
            className={`btn btnOutline ${css.pshopMoreBtn}`}
            type="button"
            onClick={() => setMore({ key: moreKey, clicks: clicks + 1 })}
          >
            Show More
          </button>
        </div>
      )}
    </section>
  )
}
