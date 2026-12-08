import { useEffect, useRef } from 'react'
import { X, Minus, Plus, Trash2, ShoppingBag, Truck, Flower2, ShieldCheck } from 'lucide-react'
import { formatPrice } from '../../utils/formatPrice'
import { useStore } from '../../context/StoreContext'
import NewsletterForm from '../ui/NewsletterForm'

const cartBenefits = [
  { icon: Truck, label: 'Same-Day Delivery', note: 'Hand-tied and delivered fresh' },
  { icon: Flower2, label: 'Hand-Tied Daily', note: 'By our master florists' },
  { icon: ShieldCheck, label: 'Quality Guarantee', note: 'Freshness you can trust' },
]

function CartDrawer({
  isOpen,
  items,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  onClear,
}) {
  const { showNotice } = useStore()
  const drawerRef = useRef(null)
  const closeButtonRef = useRef(null)
  const wasOpenRef = useRef(false)

  // Close on Escape and keep keyboard focus trapped inside the open drawer.
  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab' || !drawerRef.current) return
      const focusable = drawerRef.current.querySelectorAll(
        'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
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

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  // Move focus into the drawer on open, and restore it when the drawer closes.
  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true
      window.requestAnimationFrame(() => {
        closeButtonRef.current?.focus()
      })
      return undefined
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false
      const cartTrigger = document.querySelector('[data-cart-trigger="true"]')
      if (cartTrigger instanceof HTMLElement) cartTrigger.focus()
    }
    return undefined
  }, [isOpen])

  // Prevent background scroll while the drawer is open.
  useEffect(() => {
    if (!isOpen) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [isOpen])

  const itemCount = items.reduce((total, item) => total + item.quantity, 0)
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0)

  const handleCheckout = () => {
    showNotice?.('Checkout is coming soon — this is a demo storefront.')
  }

  return (
    <div
      className={`fixed inset-0 z-[70] ${isOpen ? '' : 'pointer-events-none'}`}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        aria-label="Close cart"
        tabIndex={isOpen ? 0 : -1}
        onClick={onClose}
        className={`absolute inset-0 bg-[#252923]/35 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <aside
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Your shopping bag"
        className={`absolute top-0 right-0 flex h-full w-full max-w-full flex-col border-l border-line bg-[#FCFAF6] shadow-[-8px_0_30px_rgba(37,41,35,0.06)] transition-transform duration-300 ease-out sm:max-w-[480px] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex shrink-0 items-start justify-between border-b border-line px-5 py-5 sm:px-8 sm:py-6">
          <div>
            <p className="text-[11px] font-medium tracking-[0.2em] text-muted uppercase">BloomCart</p>
            <h2 className="mt-1.5 font-serif text-[1.5rem] leading-none tracking-[-0.01em] text-ink sm:text-[1.7rem]">
              Your Bag
              {itemCount > 0 && (
                <span className="ml-2 align-middle font-sans text-[13px] font-normal tracking-normal text-muted">
                  ({itemCount} {itemCount === 1 ? 'item' : 'items'})
                </span>
              )}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex h-10 w-10 items-center justify-center text-muted transition-colors duration-200 hover:text-forest"
          >
            <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain [-webkit-overflow-scrolling:touch]">
          {items.length === 0 ? (
            <div className="flex h-full min-h-[320px] flex-col items-center justify-center px-6 py-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center border border-line bg-ivory text-forest">
                <ShoppingBag className="h-6 w-6" strokeWidth={1.3} aria-hidden="true" />
              </div>
              <p className="mt-6 font-serif text-[1.5rem] text-ink">Your bag is empty</p>
              <p className="mt-3 max-w-[16rem] text-[14px] leading-[1.8] text-muted">
                Discover thoughtfully curated flowers and gifts for someone special.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-8 inline-flex items-center justify-center bg-forest px-7 py-3.5 text-[12px] font-medium tracking-[0.14em] text-[#F8F5EF] uppercase transition-colors duration-300 hover:bg-[#1c3228]"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-line px-5 sm:px-8">
                {items.map((item) => {
                  const lineTotal = item.price * item.quantity
                  return (
                    <li key={item.id} className="flex gap-3.5 py-5">
                      <div className="h-24 w-20 shrink-0 overflow-hidden bg-[#EAE7E1] sm:h-32 sm:w-28">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-[10px] font-medium tracking-[0.16em] text-muted uppercase">
                              {item.category}
                            </p>
                            <h3 className="mt-1 font-sans text-[14px] font-medium leading-snug text-ink sm:text-[15px]">
                              {item.name}
                            </h3>
                            <p className="mt-1 text-[12.5px] text-muted">{formatPrice(item.price)}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemove(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center text-muted transition-colors duration-200 hover:text-forest"
                          >
                            <Trash2 className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                          </button>
                        </div>

                        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
                          <div className="inline-flex items-center border border-line bg-white">
                            <button
                              type="button"
                              onClick={() => onDecrease(item.id)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              disabled={item.quantity <= 1}
                              className="inline-flex h-9 w-9 items-center justify-center text-ink transition-colors duration-200 hover:text-forest disabled:cursor-not-allowed disabled:text-muted/40"
                            >
                              <Minus className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                            </button>
                            <span className="min-w-8 px-1 text-center text-[13px] font-medium text-ink" aria-label={`Quantity ${item.quantity}`}>
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onIncrease(item.id)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="inline-flex h-9 w-9 items-center justify-center text-ink transition-colors duration-200 hover:text-forest"
                            >
                              <Plus className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                            </button>
                          </div>
                          <p className="text-[14px] font-semibold tracking-[0.01em] text-ink">
                            {formatPrice(lineTotal)}
                          </p>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>

              {/* Promotional brand panel */}
              <div className="mx-5 mt-2 bg-forest px-6 py-7 text-ivory sm:mx-8">
                <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.22em] text-blush uppercase">
                  <span className="inline-block h-px w-6 bg-blush/70" aria-hidden="true" />
                  A thoughtful touch
                </p>
                <h3 className="mt-4 font-serif text-[1.45rem] leading-[1.15] text-[#F8F5EF]">
                  Give Something <span className="text-blush">Beautiful</span>
                </h3>
                <p className="mt-3 text-[13.5px] leading-[1.8] text-[#E6E1D8]">
                  Add a complimentary handwritten note at checkout.
                </p>
              </div>

              {/* Order summary */}
              <div className="mx-5 mt-5 border border-line bg-white px-5 py-5 sm:mx-8">
                <div className="flex items-center justify-between gap-4 text-[14px]">
                  <p className="text-muted">Subtotal</p>
                  <p className="font-medium text-ink">{formatPrice(subtotal)}</p>
                </div>
                <div className="mt-3 flex items-center justify-between gap-4 text-[14px]">
                  <p className="text-muted">Delivery</p>
                  <p className="text-ink">Calculated at checkout</p>
                </div>
                <div className="mt-4 flex items-center justify-between gap-4 border-t border-line pt-4">
                  <p className="text-[14px] text-muted">Total</p>
                  <p className="font-sans text-[18px] font-semibold tracking-[0.01em] text-ink">
                    {formatPrice(subtotal)}
                  </p>
                </div>
                <p className="mt-2 text-[12px] leading-[1.7] text-muted">
                  Excludes delivery and taxes, calculated at checkout.
                </p>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="mt-5 inline-flex w-full items-center justify-center bg-forest px-6 py-4 text-[12px] font-medium tracking-[0.16em] text-[#F8F5EF] uppercase transition-colors duration-300 hover:bg-[#1c3228]"
                >
                  Proceed to Checkout
                </button>

                <div className="mt-4 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={onClear}
                    className="text-[12px] tracking-[0.04em] text-muted underline decoration-line underline-offset-4 transition-colors duration-200 hover:text-forest"
                  >
                    Clear bag
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="text-[12px] tracking-[0.04em] text-forest underline decoration-sage underline-offset-4 transition-colors duration-200 hover:decoration-forest"
                  >
                    Continue shopping
                  </button>
                </div>
              </div>

              {/* Delivery benefits */}
              <div className="mx-5 mt-5 border border-line bg-[#F2EEE8] px-5 py-4 sm:mx-8">
                <ul className="grid grid-cols-1 gap-3">
                  {cartBenefits.map((benefit) => {
                    const Icon = benefit.icon
                    return (
                      <li key={benefit.label} className="flex items-center gap-3">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-line bg-white text-forest">
                          <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-[13px] font-medium text-ink">{benefit.label}</p>
                          <p className="text-[12px] text-muted">{benefit.note}</p>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </div>

              {/* Bloom Club */}
              <div className="mx-5 mt-5 mb-6 border border-line bg-ivory px-5 py-6 sm:mx-8">
                <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.22em] text-muted uppercase">
                  <span className="inline-block h-px w-6 bg-sage" aria-hidden="true" />
                  Join the Bloom Club
                </p>
                <h3 className="mt-3 font-serif text-[1.35rem] leading-[1.2] text-ink">
                  Sign up for 10% off your first order
                </h3>
                <p className="mt-2 text-[13px] leading-[1.7] text-muted">
                  Seasonal inspiration, exclusive offers, and early access to new collections.
                </p>
                <div className="mt-4">
                  <NewsletterForm variant="compact" buttonLabel="Subscribe" showLegal={false} />
                </div>
              </div>
            </>
          )}
        </div>
      </aside>
    </div>
  )
}

export default CartDrawer
