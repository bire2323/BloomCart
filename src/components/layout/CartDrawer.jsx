import { useEffect, useRef } from 'react'
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'

function formatPrice(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

function CartDrawer({
  isOpen,
  items,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  onClear,
}) {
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
        className={`absolute top-0 right-0 flex h-full w-full max-w-[480px] flex-col border-l border-line bg-[#FCFAF6] shadow-[-8px_0_30px_rgba(37,41,35,0.06)] transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-start justify-between border-b border-line px-6 py-6 sm:px-8">
          <div>
            <p className="text-[11px] font-medium tracking-[0.2em] text-muted uppercase">
              BloomCart
            </p>
            <h2 className="mt-2 font-serif text-[2rem] leading-none tracking-[-0.01em] text-ink">
              Your Shopping Bag
            </h2>
            <p className="mt-3 text-[13px] text-muted">
              {itemCount} {itemCount === 1 ? 'item' : 'items'}
            </p>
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

        <div className="flex-1 overflow-y-auto px-6 py-2 sm:px-8">
          {items.length === 0 ? (
            <div className="flex h-full min-h-[320px] flex-col items-center justify-center py-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center border border-line bg-ivory text-forest">
                <ShoppingBag className="h-6 w-6" strokeWidth={1.3} aria-hidden="true" />
              </div>
              <p className="mt-6 font-serif text-[1.75rem] text-ink">Your bag is empty</p>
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
            <ul className="divide-y divide-line">
              {items.map((item) => {
                const lineTotal = item.price * item.quantity
                return (
                  <li key={item.id} className="flex gap-4 py-6">
                    <div className="h-28 w-24 shrink-0 overflow-hidden bg-[#EAE7E1] sm:h-32 sm:w-28">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[10px] font-medium tracking-[0.16em] text-muted uppercase">
                            {item.category}
                          </p>
                          <h3 className="mt-1 font-sans text-[15px] font-medium leading-snug text-ink">
                            {item.name}
                          </h3>
                          <p className="mt-1 text-[13px] text-muted">{formatPrice(item.price)}</p>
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

                      <div className="mt-auto flex items-end justify-between gap-4 pt-4">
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
                          <span className="min-w-9 px-1 text-center text-[13px] font-medium text-ink" aria-label={`Quantity ${item.quantity}`}>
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
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-line bg-ivory/70 px-6 py-6 sm:px-8">
            <div className="flex items-center justify-between gap-4">
              <p className="text-[14px] text-muted">Subtotal</p>
              <p className="font-sans text-[20px] font-semibold tracking-[0.01em] text-ink">
                {formatPrice(subtotal)}
              </p>
            </div>
            <p className="mt-3 text-[12px] leading-[1.7] text-muted">
              Shipping and taxes are calculated at checkout.
            </p>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 inline-flex w-full items-center justify-center bg-forest px-6 py-4 text-[12px] font-medium tracking-[0.16em] text-[#F8F5EF] uppercase transition-colors duration-300 hover:bg-[#1c3228]"
            >
              Continue Shopping
            </button>

            <div className="mt-4 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={onClear}
                className="text-[12px] tracking-[0.04em] text-muted underline decoration-line underline-offset-4 transition-colors duration-200 hover:text-forest"
              >
                Clear bag
              </button>
              <p className="text-[12px] text-muted">{itemCount} {itemCount === 1 ? 'item' : 'items'}</p>
            </div>
          </div>
        )}
      </aside>
    </div>
  )
}

export default CartDrawer
