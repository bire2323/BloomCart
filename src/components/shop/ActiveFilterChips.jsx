import { X } from 'lucide-react'

function ActiveFilterChips({ chips = [], onClearAll }) {
  if (chips.length === 0) return null

  return (
    <div className="mt-5 flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <span
          key={chip.key}
          className="inline-flex items-center gap-1.5 border border-line bg-white py-1.5 pr-1.5 pl-3 text-[12px] text-ink"
        >
          {chip.label}
          <button
            type="button"
            onClick={chip.onRemove}
            aria-label={`Remove filter ${chip.label}`}
            className="inline-flex h-4 w-4 items-center justify-center text-muted transition-colors duration-200 hover:text-forest"
          >
            <X className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </span>
      ))}
      <button
        type="button"
        onClick={onClearAll}
        className="ml-1 text-[12px] tracking-[0.02em] text-forest underline decoration-sage underline-offset-4 transition-colors duration-200 hover:decoration-forest"
      >
        Clear all filters
      </button>
    </div>
  )
}

export default ActiveFilterChips
