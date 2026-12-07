import { useEffect, useRef, useState } from 'react'
import { Heart, ShoppingBag, X } from 'lucide-react'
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

function ProductDetail({ product, variant = 'modal', onClose }) {
  const { addToCart, openCart, toggleWishlist, wishlistIds, cartCount, isCartOpen } = useStore()
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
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

  const dialogContent = (
    <div
      ref={dialogRef}
      role={isModal ? 'dialog' : 'region'}
      aria-modal={isModal ? 'true' : undefined}
      aria-labelledby="product-detail-title"
      className={
        isModal
          ? 'relative flex h-[100dvh] w-full flex-col overflow-hidden bg-[#FCFAF6] sm:h-auto sm:max-h-[90dvh] sm:max-w-5xl sm:shadow-[0_24px_70px_rgba(37,41,35,0.22)]'
          : 'relative flex flex-col border border-line bg-[#FCFAF6]'
      }
    >
      {isModal && (
        <button
          ref={closeButtonRef}
          type="button"
          onClick={() => onCloseRef.current?.()}
          aria-label="Close product details"
          className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-ivory/90 text-ink shadow-sm backdrop-blur-sm transition-colors duration-200 hover:bg-white hover:text-forest sm:right-4 sm:top-4 sm:rounded-none sm:bg-transparent sm:shadow-none"
        >
          <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
        </button>
      )}

      {/* Modal owns its scroll surface; the standalone page scrolls with the document. */}
      <div className={isModal ? 'min-h-0 flex-1 overflow-y-auto overscroll-contain' : undefined}>
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="bg-[#EAE7E1]">
            <ProductGallery key={product.id} images={product.images} name={product.name} />
          </div>

          <div className="px-5 pb-8 pt-6 sm:px-8 sm:pt-8 lg:px-10 lg:py-10">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
              {product.category}
            </p>
            <h2
              id="product-detail-title"
              className="mt-3 font-serif text-[1.9rem] leading-[1.1] tracking-[-0.01em] text-ink sm:text-[2.3rem]"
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

            <div className="mt-5 flex items-center justify-between gap-4">
              <p className="font-sans text-[24px] font-semibold tracking-[0.01em] text-ink">
                {formatPrice(product.price)}
              </p>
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

            {product.shortDescription && (
              <p className="mt-5 text-[15px] leading-[1.8] text-muted">{product.shortDescription}</p>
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

            {product.sizeOptions?.length > 0 && (
              <div className="mt-6 border-t border-line pt-6">
                <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.16em] text-ink">
                  Available sizes
                </h3>
                <p className="mt-3 text-[14px] leading-[1.8] text-muted">
                  {product.sizeOptions.join(' · ')}
                </p>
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
            Add · {formatPrice(product.price * quantity)}
          </button>
        </div>
      </div>
    </div>
  )

  if (!isModal) {
    return (
      <section className="bg-ivory px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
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
