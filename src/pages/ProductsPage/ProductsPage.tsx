import css from './ProductsPage.module.css'
import ProductsHero from '@/components/ProductsHero/ProductsHero'
import ProductsIntro from '@/components/ProductsIntro/ProductsIntro'
import ProductsFavourites from '@/components/ProductsFavourites/ProductsFavourites'
import ProductsGallery from '@/components/ProductsGallery/ProductsGallery'
import Catalog from '@/components/Catalog/Catalog'

export default function ProductsPage() {
  return (
    <div className={css.pageProducts}>
      <ProductsHero />
      <ProductsIntro />
      <ProductsFavourites />
      <ProductsGallery />
      <Catalog />
    </div>
  )
}
