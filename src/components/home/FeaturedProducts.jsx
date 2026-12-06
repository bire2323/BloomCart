import { products } from '../../data/products'
import SectionHeading from '../ui/SectionHeading'
import ProductCard from '../ui/ProductCard'

function FeaturedProducts({ onAddToCart, onToggleWishlist, wishlistIds = [] }) {
  const featured = products.filter((product) => product.isFeatured)

  return (
    <section id="shop" className="bg-[#FCFAF6] px-5 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="The collection"
            title="Flowers & Gifts, Thoughtfully Chosen"
            description="A curated selection of our most-loved arrangements and gifts, made to celebrate life's meaningful moments."
            align="left"
          />
          <p className="max-w-[14rem] text-[13px] leading-[1.8] text-muted md:pb-2 md:text-right">
            Hand-selected blooms, prepared with care and delivered beautifully.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={wishlistIds.includes(product.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedProducts
