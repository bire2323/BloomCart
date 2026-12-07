import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { products } from '../../data/products'
import SectionHeading from '../ui/SectionHeading'
import ProductCard from '../ui/ProductCard'

const categoryFilters = ['All', 'Roses', 'Tulips', 'Bouquets', 'Indoor Plants', 'Gift Sets', 'Seasonal Flowers']

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'newest', label: 'Newest' },
]

const PAGE_SIZE = 4

function sortProducts(list, sortKey) {
  switch (sortKey) {
    case 'price-asc':
      return [...list].sort((a, b) => a.price - b.price)
    case 'price-desc':
      return [...list].sort((a, b) => b.price - a.price)
    case 'rating':
      return [...list].sort((a, b) => b.rating - a.rating)
    case 'newest':
      return [...list].sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''))
    default:
      return list
  }
}

function FeaturedProducts({
  searchQuery = '',
  selectedCategory = 'All',
  onCategoryChange,
  onSearchClear,
  onAddToCart,
  onToggleWishlist,
  wishlistIds = [],
}) {
  const [sortKey, setSortKey] = useState('featured')

  const normalizedQuery = searchQuery.trim().toLowerCase()

  // Filter by category first, then by search (name/category/description) so both work together.
  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
    const haystack = `${product.name} ${product.category} ${product.description}`.toLowerCase()
    const matchesSearch = normalizedQuery === '' || haystack.includes(normalizedQuery)
    return matchesCategory && matchesSearch
  })

  // Apply the active sort after filtering so sorting always works with filters and search.
  const sortedProducts = sortProducts(filteredProducts, sortKey)

  // Changing filters, search or sort produces a new signature, which resets the page
  // back to the first batch without needing an effect.
  const filterSignature = `${selectedCategory}::${normalizedQuery}::${sortKey}`
  const [pagination, setPagination] = useState({ signature: filterSignature, count: PAGE_SIZE })
  const visibleCount = pagination.signature === filterSignature ? pagination.count : PAGE_SIZE

  const visibleProducts = sortedProducts.slice(0, visibleCount)
  const hasMore = sortedProducts.length > visibleCount
  const remainingCount = sortedProducts.length - visibleProducts.length
  const hasActiveFilters = selectedCategory !== 'All' || normalizedQuery !== ''

  const handleLoadMore = () => {
    setPagination({ signature: filterSignature, count: visibleCount + PAGE_SIZE })
  }

  return (
    <section id="shop" className="bg-[#FCFAF6] px-5 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="The collection"
            title="Flowers & Gifts, Thoughtfully Chosen"
            description="A curated selection of our most-loved arrangements and gifts, made to celebrate life's meaningful moments."
            align="left"
          />
          <p className="max-w-[14rem] text-[13px] leading-[1.8] text-muted md:pb-2 md:text-right">
            Hand-selected blooms, prepared with care and delivered beautifully.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-6 border-b border-line pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className="mb-4 text-[11px] font-medium tracking-[0.16em] text-muted uppercase">
              Filter by category
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-3">
              {categoryFilters.map((category) => {
                const isActive = selectedCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => onCategoryChange(category)}
                    aria-pressed={isActive}
                    className={`relative pb-2 text-[13px] tracking-[0.04em] transition-colors duration-200 ${
                      isActive ? 'text-forest' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {category}
                    <span
                      className={`absolute bottom-0 left-0 h-px w-full bg-forest transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between lg:flex-col lg:items-end lg:gap-4">
            <div className="sm:w-56">
              <label
                htmlFor="product-sort"
                className="mb-2 block text-[11px] font-medium tracking-[0.16em] text-muted uppercase"
              >
                Sort by
              </label>
              <div className="relative">
                <select
                  id="product-sort"
                  value={sortKey}
                  onChange={(event) => setSortKey(event.target.value)}
                  className="w-full appearance-none border border-line bg-white py-2.5 pr-10 pl-3.5 text-[13px] text-ink outline-none transition-colors duration-200 focus:border-forest"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="flex items-center gap-4 text-[13px] text-muted">
              <span className="whitespace-nowrap">
                Showing {visibleProducts.length} of {sortedProducts.length}{' '}
                {sortedProducts.length === 1 ? 'piece' : 'pieces'}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={() => {
                    onCategoryChange('All')
                    onSearchClear()
                  }}
                  className="text-forest underline decoration-sage underline-offset-4 transition-colors duration-200 hover:decoration-forest"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>
        </div>

        {normalizedQuery && (
          <p className="mt-6 text-[14px] text-muted">
            Search results for <span className="text-ink">“{searchQuery.trim()}”</span>
          </p>
        )}

        {sortedProducts.length > 0 ? (
          <>
            <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  onToggleWishlist={onToggleWishlist}
                  isWishlisted={wishlistIds.includes(product.id)}
                />
              ))}
            </div>

            {hasMore && (
              <div className="mt-12 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={handleLoadMore}
                  className="inline-flex min-h-11 items-center justify-center gap-2 border border-forest px-8 py-3.5 text-[12px] font-medium tracking-[0.14em] text-forest uppercase transition-colors duration-300 hover:bg-forest hover:text-[#F8F5EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                >
                  Load more
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </button>
                <p className="text-[12px] tracking-[0.08em] text-muted">
                  {remainingCount} more {remainingCount === 1 ? 'piece' : 'pieces'}
                </p>
              </div>
            )}
          </>
        ) : (
          <div className="mt-10 border border-line bg-ivory px-6 py-16 text-center sm:px-10">
            <p className="font-serif text-[1.8rem] text-ink">No pieces found</p>
            <p className="mx-auto mt-4 max-w-md text-[15px] leading-[1.8] text-muted">
              We couldn’t find anything matching your selection. Try another category or clear your search.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('All')
                onSearchClear()
              }}
              className="mt-8 inline-flex items-center justify-center border border-forest px-7 py-3.5 text-[12px] font-medium tracking-[0.14em] text-forest uppercase transition-colors duration-300 hover:bg-forest hover:text-[#F8F5EF]"
            >
              View All Products
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default FeaturedProducts
