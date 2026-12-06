import { Heart, Star } from 'lucide-react'

function formatPrice(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1.5" aria-label={`Rated ${rating} out of 5`}>
      <div className="flex items-center gap-0.5 text-forest">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-3.5 w-3.5 ${star <= Math.round(rating) ? 'fill-forest' : 'fill-transparent text-sage'}`}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        ))}
      </div>
      <span className="text-[12px] tracking-[0.02em] text-muted">{rating.toFixed(1)}</span>
    </div>
  )
}

function ProductCard({ product, onAddToCart, onToggleWishlist, isWishlisted = false }) {
  const handleAddToCart = () => {
    if (onAddToCart) onAddToCart(product)
  }

  const handleToggleWishlist = () => {
    if (onToggleWishlist) onToggleWishlist(product)
  }

  return (
    <article className="group flex h-full flex-col">
      <div className="relative overflow-hidden bg-[#EAE7E1]">
        <div className="aspect-[4/5] overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </div>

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

      <div className="flex flex-1 flex-col pt-5">
        <p className="text-[11px] font-medium tracking-[0.16em] text-muted uppercase">
          {product.category}
        </p>
        <div className="mt-2 flex items-start justify-between gap-4">
          <h3 className="font-sans text-[17px] font-medium leading-snug tracking-[-0.01em] text-ink">
            {product.name}
          </h3>
          <p className="shrink-0 font-sans text-[16px] font-semibold tracking-[0.01em] text-ink">
            {formatPrice(product.price)}
          </p>
        </div>

        <div className="mt-3">
          <StarRating rating={product.rating} />
        </div>

        <div className="mt-5 pt-1">
          <button
            type="button"
            onClick={handleAddToCart}
            className="inline-flex min-h-11 w-full items-center justify-center border border-forest px-5 py-3 text-[12px] font-medium tracking-[0.14em] text-forest uppercase transition-colors duration-300 hover:bg-forest hover:text-[#F8F5EF]"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
