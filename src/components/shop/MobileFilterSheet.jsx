import { useEffect } from 'react'
import { X, Check } from 'lucide-react'

function MobileFilterSheet({
  isOpen,
  onClose,
  categories = [],
  selectedCategory = 'All',
  onCategoryChange,
  sortOptions = [],
  sortKey,
  onSortChange,
  onClear,
  hasActiveFilters = false,
  resultCount = 0,
}) {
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
    <div className="fixed inset-0 z-[65] lg:hidden" role="dialog" aria-modal="true" aria-label="Filter and sort products">
      <button
        type="button"
        aria-label="Close filters"
        onClick={onClose}
        className="absolute inset-0 bg-[#252923]/40 backdrop-blur-[2px]"
      />

      <div className="absolute inset-x-0 bottom-0 flex max-h-[85dvh] flex-col rounded-t-2xl border-t border-line bg-[#FCFAF6] shadow-[0_-20px_50px_rgba(37,41,35,0.2)]">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-serif text-[1.35rem] tracking-[-0.01em] text-ink">Filter &amp; Sort</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="inline-flex h-9 w-9 items-center justify-center text-muted transition-colors duration-200 hover:text-forest"
          >
            <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5">
          <div>
            <p className="text-[11px] font-medium tracking-[0.16em] text-muted uppercase">Category</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {categories.map((category) => {
                const isActive = selectedCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => onCategoryChange(category)}
                    aria-pressed={isActive}
                    className={`rounded-full border px-4 py-2 text-[12px] font-medium tracking-[0.03em] transition-colors duration-200 ${
                      isActive
                        ? 'border-forest bg-forest text-[#F8F5EF]'
                        : 'border-line bg-white text-muted hover:border-sage hover:text-ink'
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-7">
            <p className="text-[11px] font-medium tracking-[0.16em] text-muted uppercase">Sort by</p>
            <div className="mt-2 divide-y divide-line overflow-hidden border border-line bg-white">
              {sortOptions.map((option) => {
                const isActive = sortKey === option.value
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => onSortChange(option.value)}
                    aria-pressed={isActive}
                    className={`flex w-full items-center justify-between px-4 py-3 text-left text-[13px] transition-colors duration-200 ${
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

        <div className="border-t border-line bg-[#FCFAF6] px-5 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <div className="flex items-center gap-3">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onClear}
                className="text-[12px] tracking-[0.04em] text-muted underline decoration-line underline-offset-4 transition-colors duration-200 hover:text-forest"
              >
                Clear all
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="ml-auto inline-flex flex-1 items-center justify-center bg-forest px-6 py-3.5 text-[12px] font-medium tracking-[0.16em] text-[#F8F5EF] uppercase transition-colors duration-300 hover:bg-[#1c3228]"
            >
              Show {resultCount} {resultCount === 1 ? 'piece' : 'pieces'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MobileFilterSheet
