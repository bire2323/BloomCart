import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Heart,
  ShoppingBag,
  X,
  ArrowLeft,
  Share2,
  Truck,
  Gift,
  Scissors,
  BookOpen,
} from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { formatPrice } from '../../utils/formatPrice'
import ProductGallery from './ProductGallery'
import QuantitySelector from '../ui/QuantitySelector'
import StarRating from '../ui/StarRating'

function DetailList({ items }) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[14px] leading-[1.7] text-muted">
          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sage" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

const productBenefits = [
  { icon: Truck, label: 'Same-day delivery available' },
  { icon: Gift, label: 'Signature linen wrap and ribbon' },
  { icon: Scissors, label: 'Hand-tied daily by master florists' },
  { icon: BookOpen, label: 'Flower care guide included' },
]

function normalizeSizes(product) {
  const raw = Array.isArray(product.sizeOptions) ? product.sizeOptions : []
  return raw.map((option) =>
    typeof option === 'string'
      ? { label: option, price: product.price }
      : { label: option.label ?? option.name ?? 'Size', price: option.price ?? product.price },
  )
}

function ProductDetail({ product, variant = 'modal', onClose }) {
  const { addToCart, openCart, toggleWishlist, wishlistIds, cartCount, isCartOpen, showNotice } =
    useStore()
  const navigate = useNavigate()
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  const sizes = normalizeSizes(product)
  const [selectedSize, setSelectedSize] = useState(0)
  const activeSize = sizes[selectedSize]
  const unitPrice = activeSize ? activeSize.price : product.price
  const hasVariantPricing = sizes.some((size) => size.price !== product.price)

  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)

  const isModal = variant === 'modal'
  const isWishlisted = wishlistIds.includes(product.id)

  // Keep the latest close callback without re-running the dialog effects.
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  })

  // Read the cart state inside the key handler without re-running the effects.
  const isCartOpenRef = useRef(isCartOpen)
  useEffect(() => {
    isCartOpenRef.current = isCartOpen
  })

  useEffect(() => {
    const previousTitle = document.title
    document.title = `${product.name} | BloomCart`
    return () => {
      document.title = previousTitle
    }
  }, [product.name])

  // Modal-only: scroll lock, initial focus, focus trap, Escape, focus restore.
  useEffect(() => {
    if (!isModal) return undefined

    const previouslyFocused = document.activeElement
    const previousBodyOverflow = document.body.style.overflow
    const previousRootOverflow = document.documentElement.style.overflow
    // Lock both the body and the root element so the page behind the modal
    // cannot scroll on any browser (some use <html> as the scroll container).
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    const raf = window.requestAnimationFrame(() => closeButtonRef.current?.focus())

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        // If the cart drawer is open above the modal, let it handle Escape.
        if (isCartOpenRef.current) return
        event.preventDefault()
        onCloseRef.current?.()
        return
      }

      if (event.key !== 'Tab' || !dialogRef.current) return
      const focusable = Array.from(
        dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0)
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (event.shiftKey && active === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      window.cancelAnimationFrame(raf)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousBodyOverflow
      document.documentElement.style.overflow = previousRootOverflow
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [isModal])

  const handleAddToCart = () => {
    addToCart(product, quantity)
    setAdded(true)
  }

  const handleBack = () => {
    if (isModal) {
      onCloseRef.current?.()
    } else {
      navigate('/')
    }
  }

  const handleShare = async () => {
    const url = `${window.location.origin}/products/${product.id}`
    try {
      if (navigator.share) {
        await navigator.share({ title: product.name, url })
        return
      }
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url)
        showNotice?.('Product link copied to clipboard.')
      } else {
        window.prompt('Copy this product link:', url)
      }
    } catch {
      // User cancelled the native share sheet, or clipboard was blocked.
    }
  }

  const dialogContent = (
    <div
      ref={dialogRef}
      role={isModal ? 'dialog' : 'region'}
      aria-modal={isModal ? 'true' : undefined}
      aria-labelledby="product-detail-title"
      className={
        isModal
          ? 'relative flex h-[100dvh] max-h-[100dvh] w-full flex-col overflow-hidden bg-[#FCFAF6] sm:h-auto sm:max-h-[90dvh] sm:max-w-5xl sm:shadow-[0_24px_70px_rgba(37,41,35,0.22)]'
          : 'relative flex flex-col border border-line bg-[#FCFAF6]'
      }
    >
      {/* Desktop-only floating close for the modal */}
      {isModal && (
        <button
          ref={closeButtonRef}
          type="button"
          onClick={() => onCloseRef.current?.()}
          aria-label="Close product details"
          className="absolute right-3 top-3 z-20 hidden h-10 w-10 items-center justify-center bg-ivory/90 text-ink shadow-sm backdrop-blur-sm transition-colors duration-200 hover:bg-white hover:text-forest sm:right-4 sm:top-4 sm:bg-transparent sm:shadow-none lg:inline-flex"
        >
          <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
        </button>
      )}

      {/* Mobile product navigation header */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-line bg-[#FCFAF6] px-2 py-2 lg:hidden">
        <button
          type="button"
          onClick={handleBack}
          aria-label="Go back"
          className="inline-flex h-10 w-10 items-center justify-center text-ink transition-colors duration-200 hover:text-forest"
        >
          <ArrowLeft className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
        </button>

        <p className="min-w-0 flex-1 truncate text-center text-[13px] font-medium text-ink">
          {product.name}
        </p>

        <div className="flex items-center">
          <button
            type="button"
            onClick={handleShare}
            aria-label="Share product"
            className="inline-flex h-10 w-10 items-center justify-center text-ink transition-colors duration-200 hover:text-forest"
          >
            <Share2 className="h-[19px] w-[19px]" strokeWidth={1.6} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-pressed={isWishlisted}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
            className="inline-flex h-10 w-10 items-center justify-center text-ink transition-colors duration-200 hover:text-forest"
          >
            <Heart
              className={`h-[19px] w-[19px] ${isWishlisted ? 'fill-blush text-blush' : ''}`}
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Modal owns its scroll surface; the standalone page scrolls with the document. */}
      <div
        className={
          isModal
            ? 'min-h-0 flex-1 overflow-y-auto overscroll-contain [-webkit-overflow-scrolling:touch]'
            : undefined
        }
      >
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="bg-[#EAE7E1]">
            <ProductGallery key={product.id} images={product.images} name={product.name} />
          </div>

          <div className="px-5 pb-8 pt-5 sm:px-8 sm:pt-8 lg:px-10 lg:py-10">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
              {product.category}
            </p>
            <h2
              id="product-detail-title"
              className="mt-2.5 font-serif text-[1.35rem] leading-[1.15] tracking-[-0.01em] text-ink sm:text-[1.6rem]"
            >
              {product.name}
            </h2>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <StarRating rating={product.rating} size="md" />
              <span className="h-3 w-px bg-line" aria-hidden="true" />
              <span
                className={`text-[12px] font-medium tracking-[0.04em] ${
                  product.availability === 'In stock' ? 'text-forest' : 'text-muted'
                }`}
              >
                {product.availability}
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="font-sans text-[20px] font-semibold tracking-[0.01em] text-ink">
                {formatPrice(unitPrice)}
              </p>
              <div className="flex items-center gap-3">
                {isWishlisted && (
                  <span className="hidden items-center gap-1.5 text-[12px] text-blush sm:flex">
                    <Heart className="h-3.5 w-3.5 fill-blush" strokeWidth={1.5} aria-hidden="true" />
                    Saved in Wishlist
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-pressed={isWishlisted}
                  aria-label={
                    isWishlisted
                      ? `Remove ${product.name} from wishlist`
                      : `Save ${product.name} to wishlist`
                  }
                  className="inline-flex h-11 w-11 items-center justify-center border border-line bg-white text-ink transition-colors duration-200 hover:border-forest hover:text-forest"
                >
                  <Heart
                    className={`h-[18px] w-[18px] ${isWishlisted ? 'fill-blush text-blush' : ''}`}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            {product.shortDescription && (
              <p className="mt-5 text-[14px] leading-[1.8] text-muted">{product.shortDescription}</p>
            )}

            {/* Size selection (only for products that define sizes) */}
            {sizes.length > 0 && (
              <div className="mt-6">
                <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.16em] text-ink">
                  Select size
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {sizes.map((size, index) => {
                    const isSelected = index === selectedSize
                    return (
                      <button
                        key={size.label}
                        type="button"
                        onClick={() => setSelectedSize(index)}
                        aria-pressed={isSelected}
                        className={`inline-flex items-center gap-2 border px-4 py-2.5 text-[13px] transition-colors duration-200 ${
                          isSelected
                            ? 'border-forest bg-forest text-[#F8F5EF]'
                            : 'border-line bg-white text-ink hover:border-sage'
                        }`}
                      >
                        <span>{size.label}</span>
                        {hasVariantPricing && (
                          <span className={isSelected ? 'text-[#F8F5EF]/80' : 'text-muted'}>
                            {formatPrice(size.price)}
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            <div className="mt-6 hidden lg:block">
              <div className="flex items-center gap-3">
                <QuantitySelector value={quantity} onChange={setQuantity} />
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 bg-forest px-6 py-3.5 text-[12px] font-medium tracking-[0.16em] text-[#F8F5EF] uppercase transition-colors duration-300 hover:bg-[#1c3228]"
                >
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  Add to Cart
                </button>
              </div>
              <div className="mt-3 flex items-center justify-between gap-3 text-[12px] text-muted">
                <button
                  type="button"
                  onClick={openCart}
                  className="underline decoration-sage underline-offset-4 transition-colors duration-200 hover:text-forest hover:decoration-forest"
                >
                  View bag{cartCount > 0 ? ` (${cartCount})` : ''}
                </button>
                {added && <span className="text-forest">Added to your bag</span>}
              </div>
            </div>

            {product.description && (
              <div className="mt-8 border-t border-line pt-6">
                <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.16em] text-ink">
                  Description
                </h3>
                <p className="mt-3 text-[14px] leading-[1.8] text-muted">{product.description}</p>
              </div>
            )}

            {product.productDetails?.length > 0 && (
              <div className="mt-6 border-t border-line pt-6">
                <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.16em] text-ink">
                  Product details
                </h3>
                <DetailList items={product.productDetails} />
              </div>
            )}

            <div className="mt-6 border-t border-line pt-6">
              <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.16em] text-ink">
                Why BloomCart
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {productBenefits.map((benefit) => {
                  const Icon = benefit.icon
                  return (
                    <li key={benefit.label} className="flex items-center gap-3 text-[13px] text-muted">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-line bg-white text-forest">
                        <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <span className="leading-snug">{benefit.label}</span>
                    </li>
                  )
                })}
              </ul>
            </div>

            {product.careInstructions?.length > 0 && (
              <div className="mt-6 border-t border-line pt-6">
                <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.16em] text-ink">
                  Care &amp; longevity
                </h3>
                <DetailList items={product.careInstructions} />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile purchase bar */}
      <div
        className={`z-10 shrink-0 border-t border-line bg-[#FCFAF6] px-4 pt-3 lg:hidden ${
          isModal ? '' : 'sticky bottom-0 shadow-[0_-10px_30px_rgba(37,41,35,0.08)]'
        }`}
        style={{ paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))' }}
      >
        <div className="flex items-center gap-3">
          <QuantitySelector value={quantity} onChange={setQuantity} />
          <button
            type="button"
            onClick={handleAddToCart}
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 bg-forest px-4 py-3 text-[12px] font-medium tracking-[0.14em] text-[#F8F5EF] uppercase transition-colors duration-300 hover:bg-[#1c3228]"
          >
            Add · {formatPrice(unitPrice * quantity)}
          </button>
        </div>
        {added && (
          <p className="mt-2 text-center text-[12px] text-forest" aria-live="polite">
            Added to your bag
          </p>
        )}
      </div>
    </div>
  )

  if (!isModal) {
    return (
      <section className="bg-ivory px-4 py-6 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="mx-auto w-full max-w-6xl">{dialogContent}</div>
      </section>
    )
  }

  return (
    <div className="fixed inset-0 z-[55] flex items-stretch justify-center overflow-hidden sm:items-center sm:p-6">
      <button
        type="button"
        aria-label="Close product details"
        tabIndex={-1}
        onClick={() => onCloseRef.current?.()}
        className="absolute inset-0 bg-[#252923]/40 backdrop-blur-[2px]"
      />
      {dialogContent}
    </div>
  )
}

export default ProductDetail
