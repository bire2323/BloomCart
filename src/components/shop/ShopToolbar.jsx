import { ChevronDown, LayoutGrid, List } from 'lucide-react'
import { sortOptions } from '../../utils/sortProducts'

function ShopToolbar({ sortKey, onSortChange, viewMode, onViewChange }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
      <div className="hidden items-center gap-2 sm:flex">
        <span className="text-[12px] tracking-[0.04em] text-muted">Sorted by:</span>
        <div className="relative">
          <label htmlFor="shop-sort" className="sr-only">
            Sort products
          </label>
          <select
            id="shop-sort"
            value={sortKey}
            onChange={(event) => onSortChange(event.target.value)}
            className="appearance-none bg-transparent py-1 pr-7 pl-0 text-[13px] font-medium text-ink outline-none sm:pl-1"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute top-1/2 right-1 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onViewChange('grid')}
          aria-pressed={viewMode === 'grid'}
          aria-label="Grid view"
          className={`inline-flex h-9 w-9 items-center justify-center border transition-colors duration-200 ${
            viewMode === 'grid'
              ? 'border-forest bg-forest text-[#F8F5EF]'
              : 'border-line bg-white text-muted hover:text-ink'
          }`}
        >
          <LayoutGrid className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onViewChange('list')}
          aria-pressed={viewMode === 'list'}
          aria-label="List view"
          className={`inline-flex h-9 w-9 items-center justify-center border transition-colors duration-200 ${
            viewMode === 'list'
              ? 'border-forest bg-forest text-[#F8F5EF]'
              : 'border-line bg-white text-muted hover:text-ink'
          }`}
        >
          <List className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export default ShopToolbar
