import { useEffect } from 'react'
import { X, Check } from 'lucide-react'
import { sortOptions } from '../../utils/sortProducts'

function MobileSortSheet({ isOpen, onClose, sortKey, onSortChange }) {
  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previous
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[65] lg:hidden" role="dialog" aria-modal="true" aria-label="Sort products">
      <button
        type="button"
        aria-label="Close sort"
        onClick={onClose}
        className="absolute inset-0 bg-[#252923]/40 backdrop-blur-[2px]"
      />

      <div className="absolute inset-x-0 bottom-0 flex max-h-[80dvh] flex-col rounded-t-2xl border-t border-line bg-[#FCFAF6] shadow-[0_-20px_50px_rgba(37,41,35,0.2)]">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-serif text-[1.35rem] tracking-[-0.01em] text-ink">Sort by</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sort"
            className="inline-flex h-9 w-9 items-center justify-center text-muted transition-colors duration-200 hover:text-forest"
          >
            <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto px-2 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]">
          {sortOptions.map((option) => {
            const isActive = sortKey === option.value
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onSortChange(option.value)
                  onClose()
                }}
                aria-pressed={isActive}
                className={`flex w-full items-center justify-between px-4 py-3.5 text-left text-[14px] transition-colors duration-200 ${
                  isActive ? 'text-forest' : 'text-ink hover:text-forest'
                }`}
              >
                <span>{option.label}</span>
                {isActive && <Check className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default MobileSortSheet
