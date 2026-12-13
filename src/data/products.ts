export type Category =
  'nutrition-tools' | 'sets' | 'daily-rituals' | 'hydration'

export interface Product {
  id: number
  name: string
  price: number
  oldPrice?: number
  image: string
  imageMobile?: string
  alt: string
}

export interface CatalogProduct extends Product {
  categories: Category[]

  categoryLabel: string
}

export interface FeaturedProduct extends Product {
  badge?: string
  wide?: boolean
  imageMobile?: string
}

export const filters: { value: 'all' | Category; label: string }[] = [
  { value: 'all', label: 'Shop All' },
  { value: 'nutrition-tools', label: 'Nutrition Tools' },
  { value: 'sets', label: 'Sets' },
  { value: 'daily-rituals', label: 'Daily Rituals' },
  { value: 'hydration', label: 'Hydration' },
]

export const catalogProducts: CatalogProduct[] = [
  {
    id: 37,
    name: 'Kettlebell 7kg (gray)',
    price: 26,
    categories: ['daily-rituals'],
    categoryLabel: 'daily rituals',
    image: '/images/product-kettlebell-7kg-gray.webp',
    alt: 'Gray 7 kg kettlebell',
  },
  {
    id: 31,
    name: 'Dumbbells 1kg (deep moss)',
    price: 35,
    categories: ['daily-rituals'],
    categoryLabel: 'daily rituals',
    image: '/images/product-dumbbells-1kg-deep-moss.webp',
    alt: 'Pair of 1 kg dumbbells in deep moss green',
  },
  {
    id: 17,
    name: 'WEBLOOM cookbook',
    price: 79,
    categories: ['nutrition-tools'],
    categoryLabel: 'nutrition tools',
    image: '/images/product-webloom-cookbook.webp',
    alt: 'WEBLOOM nutrition studio cookbook',
  },
  {
    id: 8,
    name: '4-section divided plate (gray)',
    price: 45,
    categories: ['nutrition-tools'],
    categoryLabel: 'nutrition tools',
    image: '/images/product-plate-4-section-gray.webp',
    alt: '4-section divided plate in gray',
  },
  {
    id: 40,
    name: 'Glass bottle (deep moss)',
    price: 26,
    categories: ['hydration'],
    categoryLabel: 'hydration',
    image: '/images/product-glass-bottle-deep-moss.webp',
    alt: 'Glass bottle with a deep moss silicone sleeve and bamboo lid',
  },
  {
    id: 33,
    name: 'Wellness set',
    price: 249,
    oldPrice: 312,
    categories: ['daily-rituals', 'sets'],
    categoryLabel: 'daily rituals',
    image: '/images/product-wellness-cookbook-set.webp',
    alt: 'Yoga mat, dumbbells and the WEBLOOM cookbook set',
  },
  {
    id: 7,
    name: '4-section divided plate (deep moss)',
    price: 45,
    categories: ['nutrition-tools'],
    categoryLabel: 'nutrition tools',
    image: '/images/product-plate-4-section-deep-moss.webp',
    alt: '4-section divided plate in deep moss green',
  },
  {
    id: 35,
    name: 'Kettlebell 3kg (deep moss)',
    price: 26,
    categories: ['daily-rituals'],
    categoryLabel: 'daily rituals',
    image: '/images/product-kettlebell-3kg-deep-moss.webp',
    alt: 'Deep moss 3 kg kettlebell',
  },
  {
    id: 12,
    name: '3-section divided plate (deep moss)',
    price: 45,
    categories: ['nutrition-tools'],
    categoryLabel: 'nutrition tools',
    image: '/images/product-plate-3-section-deep-moss.webp',
    alt: '3-section divided plate in deep moss green',
  },
  {
    id: 41,
    name: 'Glass bottle (gray)',
    price: 26,
    categories: ['hydration'],
    categoryLabel: 'hydration',
    image: '/images/product-glass-bottle-gray.webp',
    alt: 'Glass bottle with a gray silicone sleeve and bamboo lid',
  },
  {
    id: 31,
    name: 'Fitness mat (gray)',
    price: 36,
    categories: ['daily-rituals'],
    categoryLabel: 'daily rituals',
    image: '/images/product-fitness-mat-gray.webp',
    alt: 'Rolled gray fitness mat',
  },
  {
    id: 30,
    name: 'Fitness mat (deep moss)',
    price: 36,
    categories: ['daily-rituals'],
    categoryLabel: 'daily rituals',
    image: '/images/product-fitness-mat-deep-moss.webp',
    alt: 'Rolled deep moss fitness mat',
  },
]

export const featuredProducts: FeaturedProduct[] = [
  {
    id: 12,
    name: '3-section divided plate (deep moss)',
    price: 45,
    image: '/images/product-plate-3-section-deep-moss2.webp',
    alt: '3-section divided plate in deep moss green',
  },
  {
    id: 40,
    name: 'Glass bottle (deep moss)',
    price: 26,
    image: '/images/product-glass-bottle-deep-moss2.webp',
    alt: 'Glass bottle with a deep moss silicone sleeve and bamboo lid',
  },
  {
    id: 33,
    name: 'Wellness & cookbook set',
    price: 249,
    oldPrice: 312,
    badge: 'Sale',
    wide: true,
    image: '/images/product-wellness-cookbook-set2.webp',
    imageMobile: '/images/product-wellness-cookbook-set.webp',
    alt: 'Yoga mat, dumbbells and the WEBLOOM cookbook set',
  },
]
