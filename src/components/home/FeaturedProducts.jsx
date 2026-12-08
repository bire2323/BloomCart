import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { products } from '../../data/products'
import SectionHeading from '../ui/SectionHeading'
import ProductCard from '../ui/ProductCard'

const FEATURED_LIMIT = 4

function FeaturedProducts({ onAddToCart, onToggleWishlist, wishlistIds = [] }) {
  // The homepage shows a small curated selection; the full catalogue lives at /shop.
  const featured = products.filter((product) => product.isFeatured).slice(0, FEATURED_LIMIT)

  return (
    <section id="featured" className="bg-[#FCFAF6] px-5 py-14 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="The collection"
          title="Flowers & Gifts, Thoughtfully Chosen"
          description="A hand-picked selection of our most-loved arrangements and gifts for life's meaningful moments."
          align="left"
        />

        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:mt-12 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4">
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

        <div className="mt-12 flex flex-col items-center gap-3 sm:mt-16">
          <Link
            to="/shop"
            className="group inline-flex min-h-12 items-center justify-center gap-2 border border-forest px-9 py-4 text-[12px] font-medium tracking-[0.16em] text-forest uppercase transition-colors duration-300 hover:bg-forest hover:text-[#F8F5EF]"
          >
            Explore All Collections
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </Link>
          <p className="text-[12px] tracking-[0.06em] text-muted">
            Browse the complete BloomCart catalogue
          </p>
        </div>
      </div>
    </section>
  )
}

export default FeaturedProducts
