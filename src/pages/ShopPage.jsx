import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, ChevronDown, Search, X } from 'lucide-react'
import { products, categories } from '../data/products'
import { useStore } from '../context/StoreContext'
import { sortProducts, normalizeSortKey } from '../utils/sortProducts'
import ProductCard from '../components/ui/ProductCard'
import ShopFilters from '../components/shop/ShopFilters'
import ShopToolbar from '../components/shop/ShopToolbar'
import ActiveFilterChips from '../components/shop/ActiveFilterChips'
import MobileFilterDrawer from '../components/shop/MobileFilterDrawer'
import MobileSortSheet from '../components/shop/MobileSortSheet'
import ShopEmptyState from '../components/shop/ShopEmptyState'

const ALL_CATEGORIES = categories.map((category) => category.name)
const PRICE_VALUES = products.map((product) => product.price)
const PRICE_MIN = Math.min(...PRICE_VALUES)
const PRICE_MAX = Math.max(...PRICE_VALUES)
const PAGE_SIZE = 6

const CATEGORY_COUNTS = ALL_CATEGORIES.reduce((acc, name) => {
  acc[name] = products.filter((product) => product.category === name).length
  return acc
}, {})

function buildInitialFilters(searchParams) {
  const raw = searchParams.get('category')
  const parsed = raw ? raw.split(',').map((value) => value.trim()).filter(Boolean) : []
  return {
    categories: parsed.filter((name) => ALL_CATEGORIES.includes(name)),
    priceMin: PRICE_MIN,
    priceMax: PRICE_MAX,
    featuredOnly: false,
    newOnly: false,
  }
}

function ShopPage() {
  const { searchQuery, clearSearch, addToCart, toggleWishlist, wishlistIds } = useStore()
  const [searchParams, setSearchParams] = useSearchParams()

  const [filters, setFilters] = useState(() => buildInitialFilters(searchParams))
  const [sortKey, setSortKey] = useState(() => normalizeSortKey(searchParams.get('sort')))
  const [viewMode, setViewMode] = useState('grid')
  const [filterOpen, setFilterOpen] = useState(false)
  const [sortOpen, setSortOpen] = useState(false)

  const normalizedQuery = searchQuery.trim().toLowerCase()

  const applyQuery = (nextCategories, nextSort) => {
    const params = new URLSearchParams()
    if (nextCategories.length > 0) params.set('category', nextCategories.join(','))
    if (nextSort && nextSort !== 'featured') params.set('sort', nextSort)
    setSearchParams(params, { replace: true })
  }

  const toggleCategory = (name) => {
    const nextCategories = filters.categories.includes(name)
      ? filters.categories.filter((category) => category !== name)
      : [...filters.categories, name]
    setFilters((prev) => ({ ...prev, categories: nextCategories }))
    applyQuery(nextCategories, sortKey)
  }

  const handlePriceChange = ({ min, max }) => {
    setFilters((prev) => ({ ...prev, priceMin: min, priceMax: max }))
  }

  const toggleFeatured = () => setFilters((prev) => ({ ...prev, featuredOnly: !prev.featuredOnly }))
  const toggleNew = () => setFilters((prev) => ({ ...prev, newOnly: !prev.newOnly }))

  const handleSortChange = (value) => {
    const next = normalizeSortKey(value)
    setSortKey(next)
    applyQuery(filters.categories, next)
  }

  const handleClearAll = () => {
    setFilters({
      categories: [],
      priceMin: PRICE_MIN,
      priceMax: PRICE_MAX,
      featuredOnly: false,
      newOnly: false,
    })
    clearSearch()
    applyQuery([], sortKey)
  }

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      filters.categories.length === 0 || filters.categories.includes(product.category)
    const matchesPrice = product.price >= filters.priceMin && product.price <= filters.priceMax
    const matchesFeatured = !filters.featuredOnly || product.isFeatured
    const matchesNew = !filters.newOnly || product.isNew
    const haystack = `${product.name} ${product.category} ${product.description}`.toLowerCase()
    const matchesSearch = normalizedQuery === '' || haystack.includes(normalizedQuery)
    return matchesCategory && matchesPrice && matchesFeatured && matchesNew && matchesSearch
  })

  const sortedProducts = sortProducts(filteredProducts, sortKey)

  const signature = JSON.stringify({
    c: filters.categories,
    min: filters.priceMin,
    max: filters.priceMax,
    f: filters.featuredOnly,
    n: filters.newOnly,
    s: sortKey,
    q: normalizedQuery,
  })
  const [pagination, setPagination] = useState({ signature, count: PAGE_SIZE })
  const visibleCount = pagination.signature === signature ? pagination.count : PAGE_SIZE

  const visibleProducts = sortedProducts.slice(0, visibleCount)
  const hasMore = sortedProducts.length > visibleCount
  const remainingCount = sortedProducts.length - visibleProducts.length

  const total = sortedProducts.length
  const start = visibleProducts.length > 0 ? 1 : 0
  const rangeText =
    total === 0
      ? 'No pieces available'
      : `Showing ${start}–${visibleProducts.length} of ${total} ${total === 1 ? 'piece' : 'pieces'}`

  const activeChips = []
  filters.categories.forEach((name) => {
    activeChips.push({ key: `category-${name}`, label: name, onRemove: () => toggleCategory(name) })
  })
  if (filters.priceMin !== PRICE_MIN || filters.priceMax !== PRICE_MAX) {
    activeChips.push({
      key: 'price',
      label: `$${filters.priceMin} – $${filters.priceMax}`,
      onRemove: () => setFilters((prev) => ({ ...prev, priceMin: PRICE_MIN, priceMax: PRICE_MAX })),
    })
  }
  if (filters.featuredOnly) {
    activeChips.push({ key: 'featured', label: 'Featured', onRemove: toggleFeatured })
  }
  if (filters.newOnly) {
    activeChips.push({ key: 'new', label: 'New arrivals', onRemove: toggleNew })
  }
  if (normalizedQuery) {
    activeChips.push({ key: 'search', label: `“${searchQuery.trim()}”`, onRemove: clearSearch })
  }

  const activeFilterCount = activeChips.length
  const currentCrumb =
    filters.categories.length === 1 ? filters.categories[0] : 'Bouquets & Arrangements'

  const handleLoadMore = () => {
    setPagination({ signature, count: visibleCount + PAGE_SIZE })
  }

  return (
    <section className="bg-ivory">
      {/* Announcement bar */}
      <div className="bg-forest">
        <p className="mx-auto max-w-7xl px-4 py-2.5 text-center text-[10.5px] font-medium tracking-[0.14em] text-[#F8F5EF] uppercase sm:text-[11px] sm:tracking-[0.18em]">
          Order by 12 PM for same-day delivery · Hand-tied daily with seasonal blooms
        </p>
      </div>

      <div className="mx-auto max-w-7xl px-5 pt-5 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-[12px] text-muted">
            <li>
              <Link to="/" className="transition-colors duration-200 hover:text-forest">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-line">
              /
            </li>
            <li>
              <Link to="/shop" className="transition-colors duration-200 hover:text-forest">
                Shop
              </Link>
            </li>
            <li aria-hidden="true" className="text-line">
              /
            </li>
            <li aria-current="page" className="text-ink">
              {currentCrumb}
            </li>
          </ol>
        </nav>

        {/* Heading */}
        <div className="mt-6 flex flex-col gap-4 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.22em] text-muted uppercase">
              <span className="inline-block h-px w-6 bg-sage" aria-hidden="true" />
              Shop the collection
            </p>
            <h1 className="mt-3 font-serif text-[1.65rem] leading-[1.15] tracking-[-0.01em] text-ink sm:text-[2.05rem]">
              Bouquets &amp; Arrangements
            </h1>
            <p className="mt-3 max-w-xl text-[14px] leading-[1.75] text-muted">
              Thoughtfully curated seasonal arrangements, hand-tied daily by our master florists.
            </p>
          </div>
          <p className="shrink-0 text-[13px] tracking-[0.02em] text-muted">{rangeText}</p>
        </div>

        {/* Active filter chips */}
        <ActiveFilterChips chips={activeChips} onClearAll={handleClearAll} />

        {/* Mobile category chips + toolbar */}
        <div className="mt-5 lg:hidden">
          <div className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-1 no-scrollbar">
            {ALL_CATEGORIES.map((name) => {
              const isActive = filters.categories.includes(name)
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => toggleCategory(name)}
                  aria-pressed={isActive}
                  className={`shrink-0 snap-start rounded-full border px-4 py-2 text-[12px] font-medium tracking-[0.03em] transition-colors duration-200 ${
                    isActive
                      ? 'border-forest bg-forest text-[#F8F5EF]'
                      : 'border-line bg-white text-muted hover:border-sage hover:text-ink'
                  }`}
                >
                  {name}
                </button>
              )
            })}
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setFilterOpen(true)}
              className="inline-flex flex-1 items-center justify-center gap-2 border border-line bg-white px-4 py-2.5 text-[12px] font-medium tracking-[0.04em] text-ink transition-colors duration-200 hover:border-sage"
            >
              <SlidersHorizontal className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              Filters
              {activeFilterCount > 0 && (
                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-forest px-1 text-[9px] font-semibold leading-none text-ivory">
                  {activeFilterCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setSortOpen(true)}
              className="inline-flex flex-1 items-center justify-center gap-2 border border-line bg-white px-4 py-2.5 text-[12px] font-medium tracking-[0.04em] text-ink transition-colors duration-200 hover:border-sage"
            >
              Sort
              <ChevronDown className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Main content: sidebar + catalogue */}
        <div className="mt-6 flex gap-8 lg:mt-8">
          <aside className="hidden w-[220px] shrink-0 lg:block">
            <div className="sticky top-24 border border-line bg-white px-5 py-4">
              <div className="mb-1 flex items-center justify-between gap-2">
                <h2 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-ink">
                  Filters
                </h2>
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="text-[11px] text-forest underline decoration-sage underline-offset-4 transition-colors duration-200 hover:decoration-forest"
                  >
                    Clear ({activeFilterCount})
                  </button>
                )}
              </div>
              <ShopFilters
                filters={filters}
                allCategories={ALL_CATEGORIES}
                categoryCounts={CATEGORY_COUNTS}
                priceBounds={{ min: PRICE_MIN, max: PRICE_MAX }}
                onToggleCategory={toggleCategory}
                onPriceChange={handlePriceChange}
                onToggleFeatured={toggleFeatured}
                onToggleNew={toggleNew}
              />
            </div>
          </aside>

          <div className="min-w-0 flex-1">
            <ShopToolbar
              sortKey={sortKey}
              onSortChange={handleSortChange}
              viewMode={viewMode}
              onViewChange={setViewMode}
            />

            {normalizedQuery && (
              <p className="mt-4 flex items-center gap-2 text-[14px] text-muted">
                <Search className="h-4 w-4 text-muted" strokeWidth={1.6} aria-hidden="true" />
                Search results for <span className="text-ink">“{searchQuery.trim()}”</span>
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                  className="inline-flex h-6 w-6 items-center justify-center text-muted transition-colors duration-200 hover:text-forest"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                </button>
              </p>
            )}

            {total > 0 ? (
              <>
                {viewMode === 'grid' ? (
                  <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-10 md:grid-cols-3 xl:grid-cols-4">
                    {visibleProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onAddToCart={addToCart}
                        onToggleWishlist={toggleWishlist}
                        isWishlisted={wishlistIds.includes(product.id)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="mt-6 flex flex-col gap-5 sm:gap-6">
                    {visibleProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        variant="list"
                        onAddToCart={addToCart}
                        onToggleWishlist={toggleWishlist}
                        isWishlisted={wishlistIds.includes(product.id)}
                      />
                    ))}
                  </div>
                )}

                {hasMore ? (
                  <div className="mt-12 flex flex-col items-center gap-3">
                    <button
                      type="button"
                      onClick={handleLoadMore}
                      className="inline-flex min-h-11 items-center justify-center gap-2 border border-forest px-8 py-3.5 text-[12px] font-medium tracking-[0.14em] text-forest uppercase transition-colors duration-300 hover:bg-forest hover:text-[#F8F5EF]"
                    >
                      Load More Pieces
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <p className="text-[12px] tracking-[0.08em] text-muted">
                      {remainingCount} more {remainingCount === 1 ? 'piece' : 'pieces'}
                    </p>
                  </div>
                ) : (
                  <p className="mt-10 text-center text-[12px] tracking-[0.08em] text-muted">
                    You’ve reached the end of the collection.
                  </p>
                )}
              </>
            ) : (
              <ShopEmptyState
                hasSearch={normalizedQuery !== ''}
                searchQuery={searchQuery.trim()}
                onClearSearch={clearSearch}
                onClearFilters={handleClearAll}
              />
            )}
          </div>
        </div>

        <div className="h-10" />
      </div>

      <MobileFilterDrawer
        isOpen={filterOpen}
        onClose={() => setFilterOpen(false)}
        filters={filters}
        allCategories={ALL_CATEGORIES}
        categoryCounts={CATEGORY_COUNTS}
        priceBounds={{ min: PRICE_MIN, max: PRICE_MAX }}
        onToggleCategory={toggleCategory}
        onPriceChange={handlePriceChange}
        onToggleFeatured={toggleFeatured}
        onToggleNew={toggleNew}
        onClearAll={handleClearAll}
        activeCount={activeFilterCount}
        resultCount={total}
      />

      <MobileSortSheet
        isOpen={sortOpen}
        onClose={() => setSortOpen(false)}
        sortKey={sortKey}
        onSortChange={handleSortChange}
      />
    </section>
  )
}

export default ShopPage
