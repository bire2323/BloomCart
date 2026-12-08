import { Flower2 } from 'lucide-react'

function ShopEmptyState({ hasSearch, searchQuery, onClearSearch, onClearFilters }) {
  return (
    <div className="mt-8 border border-line bg-white px-6 py-16 text-center sm:px-10">
      <div className="mx-auto flex h-14 w-14 items-center justify-center border border-line bg-ivory text-sage">
        <Flower2 className="h-6 w-6" strokeWidth={1.3} aria-hidden="true" />
      </div>
      <p className="mt-6 font-serif text-[1.55rem] text-ink">No blooms found</p>
      <p className="mx-auto mt-4 max-w-md text-[14px] leading-[1.8] text-muted">
        {hasSearch
          ? `We couldn’t find any pieces matching “${searchQuery}”. Try another search or explore our complete collection.`
          : 'No pieces match the selected filters right now. Try adjusting your filters to see more of the collection.'}
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        {hasSearch && (
          <button
            type="button"
            onClick={onClearSearch}
            className="inline-flex items-center justify-center border border-forest px-7 py-3.5 text-[12px] font-medium tracking-[0.14em] text-forest uppercase transition-colors duration-300 hover:bg-forest hover:text-[#F8F5EF]"
          >
            Clear Search
          </button>
        )}
        <button
          type="button"
          onClick={onClearFilters}
          className="inline-flex items-center justify-center bg-forest px-7 py-3.5 text-[12px] font-medium tracking-[0.14em] text-[#F8F5EF] uppercase transition-colors duration-300 hover:bg-[#1c3228]"
        >
          View All Collections
        </button>
      </div>
    </div>
  )
}

export default ShopEmptyState
