import { Heart } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import StarRating from './StarRating'
import { formatPrice } from '../../utils/formatPrice'

function ProductCard({ product, onAddToCart, onToggleWishlist, isWishlisted = false, variant = 'grid' }) {
  const location = useLocation()
  const productLinkState = { backgroundLocation: location }

  const handleAddToCart = (event) => {
    event.preventDefault()
    event.stopPropagation()
    if (onAddToCart) onAddToCart(product)
  }

  const handleToggleWishlist = (event) => {
    event.preventDefault()
    event.stopPropagation()
    if (onToggleWishlist) onToggleWishlist(product)
  }

  const badge = product.isNew ? 'New' : product.isFeatured ? 'Featured' : null

  const wishlistButton = (
    <button
      type="button"
      onClick={handleToggleWishlist}
      aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
      aria-pressed={isWishlisted}
      className="absolute top-2.5 right-2.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink backdrop-blur-sm transition-all duration-200 hover:bg-white hover:text-forest sm:top-4 sm:right-4 sm:h-10 sm:w-10 sm:rounded-none"
    >
      <Heart
        className={`h-4 w-4 transition-colors duration-200 sm:h-[18px] sm:w-[18px] ${isWishlisted ? 'fill-blush text-blush' : ''}`}
        strokeWidth={1.5}
        aria-hidden="true"
      />
    </button>
  )

  const badgeEl = badge && (
    <span className="absolute top-2.5 left-2.5 bg-ivory/95 px-2 py-1 text-[9px] font-medium tracking-[0.14em] text-forest uppercase sm:top-4 sm:left-4 sm:px-3 sm:py-1.5 sm:text-[10px] sm:tracking-[0.16em]">
      {badge}
    </span>
  )

  if (variant === 'list') {
    return (
      <article className="group flex gap-4 border-b border-line pb-5 sm:gap-6 sm:pb-6">
        <div className="relative w-28 shrink-0 overflow-hidden bg-[#EAE7E1] sm:w-40">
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
          {badgeEl}
          {wishlistButton}
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <p className="text-[10px] font-medium tracking-[0.16em] text-muted uppercase sm:text-[11px]">
            {product.category}
          </p>
          <h3 className="mt-1 font-serif text-[0.95rem] font-medium leading-snug tracking-[-0.01em] text-ink sm:text-[1.05rem]">
            <Link
              to={`/products/${product.id}`}
              state={productLinkState}
              className="transition-colors duration-200 hover:text-forest"
            >
              {product.name}
            </Link>
          </h3>

          <div className="mt-1.5">
            <StarRating rating={product.rating} />
          </div>

          {product.shortDescription && (
            <p className="mt-2 hidden max-w-md text-[13px] leading-[1.7] text-muted sm:line-clamp-2">
              {product.shortDescription}
            </p>
          )}

          <div className="mt-auto flex items-center justify-between gap-3 pt-3">
            <p className="font-sans text-[15px] font-semibold tracking-[0.01em] text-ink">
              {formatPrice(product.price)}
            </p>
            <button
              type="button"
              onClick={handleAddToCart}
              className="inline-flex min-h-10 items-center justify-center border border-forest px-4 py-2.5 text-[11px] font-medium tracking-[0.1em] text-forest uppercase transition-colors duration-300 hover:bg-forest hover:text-[#F8F5EF] sm:px-6 sm:text-[12px] sm:tracking-[0.14em]"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </article>
    )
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

        {wishlistButton}
        {badgeEl}
      </div>

      <div className="flex flex-1 flex-col pt-3 sm:pt-4">
        <p className="text-[10px] font-medium tracking-[0.14em] text-muted uppercase sm:text-[11px] sm:tracking-[0.16em]">
          {product.category}
        </p>
        <div className="mt-1 flex items-start justify-between gap-2 sm:mt-1.5 sm:gap-4">
          <h3 className="font-sans text-[13.5px] font-medium leading-snug tracking-[-0.01em] text-ink sm:text-[16px]">
            <Link
              to={`/products/${product.id}`}
              state={productLinkState}
              className="transition-colors duration-200 hover:text-forest"
            >
              {product.name}
            </Link>
          </h3>
          <p className="shrink-0 font-sans text-[13.5px] font-semibold tracking-[0.01em] text-ink sm:text-[15px]">
            {formatPrice(product.price)}
          </p>
        </div>

        <div className="mt-1.5 sm:mt-2.5">
          <StarRating rating={product.rating} />
        </div>

        <div className="mt-auto pt-3 sm:pt-4">
          <button
            type="button"
            onClick={handleAddToCart}
            className="inline-flex min-h-10 w-full items-center justify-center border border-forest px-2 py-2.5 text-[11px] font-medium tracking-[0.1em] text-forest uppercase transition-colors duration-300 hover:bg-forest hover:text-[#F8F5EF] sm:min-h-11 sm:px-5 sm:text-[12px] sm:tracking-[0.14em]"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
