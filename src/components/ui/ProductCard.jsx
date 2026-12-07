import { Heart } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import StarRating from './StarRating'
import { formatPrice } from '../../utils/formatPrice'

function ProductCard({ product, onAddToCart, onToggleWishlist, isWishlisted = false }) {
  const location = useLocation()
  const productLinkState = { backgroundLocation: location }

  const handleAddToCart = () => {
    if (onAddToCart) onAddToCart(product)
  }

  const handleToggleWishlist = () => {
    if (onToggleWishlist) onToggleWishlist(product)
  }

  return (
    <article className="group flex h-full flex-col">
      <div className="relative overflow-hidden bg-[#EAE7E1]">
        <Link
          to={`/products/${product.id}`}
          state={productLinkState}
          aria-label={`View details for ${product.name}`}
          className="block aspect-square overflow-hidden focus-visible:outline-forest"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={isWishlisted}
          className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center bg-white/90 text-ink backdrop-blur-sm transition-all duration-200 hover:bg-white hover:text-forest"
        >
          <Heart
            className={`h-[18px] w-[18px] transition-colors duration-200 ${isWishlisted ? 'fill-blush text-blush' : ''}`}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </button>

        {product.isFeatured && (
          <span className="absolute top-4 left-4 bg-ivory/95 px-3 py-1.5 text-[10px] font-medium tracking-[0.16em] text-forest uppercase">
            Featured
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <p className="text-[11px] font-medium tracking-[0.16em] text-muted uppercase">
          {product.category}
        </p>
        <div className="mt-1.5 flex items-start justify-between gap-4">
          <h3 className="font-sans text-[16px] font-medium leading-snug tracking-[-0.01em] text-ink">
            <Link
              to={`/products/${product.id}`}
              state={productLinkState}
              className="transition-colors duration-200 hover:text-forest"
            >
              {product.name}
            </Link>
          </h3>
          <p className="shrink-0 font-sans text-[15px] font-semibold tracking-[0.01em] text-ink">
            {formatPrice(product.price)}
          </p>
        </div>

        <div className="mt-2.5">
          <StarRating rating={product.rating} />
        </div>

        <div className="mt-4">
          <button
            type="button"
            onClick={handleAddToCart}
            className="inline-flex min-h-11 w-full items-center justify-center border border-forest px-5 py-2.5 text-[12px] font-medium tracking-[0.14em] text-forest uppercase transition-colors duration-300 hover:bg-forest hover:text-[#F8F5EF]"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
