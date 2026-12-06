import { Minus, Plus } from 'lucide-react'

function QuantitySelector({ value, onChange, min = 1, label = 'Quantity', className = '' }) {
  const decrease = () => {
    if (value > min) onChange(Math.max(min, value - 1))
  }

  const increase = () => {
    onChange(value + 1)
  }

  return (
    <div
      className={`inline-flex items-center border border-line bg-white ${className}`}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={decrease}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className="inline-flex h-11 w-11 items-center justify-center text-ink transition-colors duration-200 hover:text-forest disabled:cursor-not-allowed disabled:text-muted/40 sm:h-10 sm:w-10"
      >
        <Minus className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
      </button>
      <span
        className="min-w-9 px-1 text-center text-[14px] font-medium text-ink"
        aria-live="polite"
        aria-label={`Quantity ${value}`}
      >
        {value}
      </span>
      <button
        type="button"
        onClick={increase}
        aria-label="Increase quantity"
        className="inline-flex h-11 w-11 items-center justify-center text-ink transition-colors duration-200 hover:text-forest sm:h-10 sm:w-10"
      >
        <Plus className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
      </button>
    </div>
  )
}

export default QuantitySelector
