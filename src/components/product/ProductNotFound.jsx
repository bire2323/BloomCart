import { useNavigate } from 'react-router-dom'
import { Flower2, X } from 'lucide-react'

function ProductNotFound({ variant = 'page', onClose }) {
  const navigate = useNavigate()

  const handleReturn = () => {
    if (onClose) {
      onClose()
    } else {
      navigate('/')
    }
  }

  const body = (
    <div className="mx-auto w-full max-w-md px-6 py-16 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center border border-line bg-ivory text-forest">
        <Flower2 className="h-6 w-6" strokeWidth={1.3} aria-hidden="true" />
      </div>
      <h2 className="mt-6 font-serif text-[1.4rem] leading-tight text-ink">
        This arrangement has wilted away
      </h2>
      <p className="mt-4 text-[14px] leading-[1.8] text-muted">
        We couldn’t find the product you’re looking for. It may have sold out or moved to a new
        collection.
      </p>
      <button
        type="button"
        onClick={handleReturn}
        className="mt-8 inline-flex items-center justify-center bg-forest px-7 py-3.5 text-[12px] font-medium tracking-[0.14em] text-[#F8F5EF] uppercase transition-colors duration-300 hover:bg-[#1c3228]"
      >
        Return to shop
      </button>
    </div>
  )

  if (variant === 'modal') {
    return (
      <div className="fixed inset-0 z-[55] flex items-center justify-center p-4">
        <button
          type="button"
          aria-label="Close product details"
          tabIndex={-1}
          onClick={onClose}
          className="absolute inset-0 bg-[#252923]/40 backdrop-blur-[2px]"
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Product not found"
          className="relative w-full max-w-md border border-line bg-[#FCFAF6] shadow-xl"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center text-muted transition-colors duration-200 hover:text-forest"
          >
            <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
          {body}
        </div>
      </div>
    )
  }

  return <section className="bg-ivory px-5 py-16 sm:px-6">{body}</section>
}

export default ProductNotFound
