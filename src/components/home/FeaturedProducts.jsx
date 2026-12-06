import { products } from '../../data/products'
import SectionHeading from '../ui/SectionHeading'
import ProductCard from '../ui/ProductCard'

const categoryFilters = ['All', 'Roses', 'Tulips', 'Bouquets', 'Indoor Plants', 'Gift Sets', 'Seasonal Flowers']

function FeaturedProducts({
  searchQuery = '',
  selectedCategory = 'All',
  onCategoryChange,
  onSearchClear,
  onAddToCart,
  onToggleWishlist,
  wishlistIds = [],
}) {
  const normalizedQuery = searchQuery.trim().toLowerCase()

  // Filter by category first, then by search (name/category/description) so both work together.
  const visibleProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
    const haystack = `${product.name} ${product.category} ${product.description}`.toLowerCase()
    const matchesSearch = normalizedQuery === '' || haystack.includes(normalizedQuery)
    return matchesCategory && matchesSearch
  })

  const hasActiveFilters = selectedCategory !== 'All' || normalizedQuery !== ''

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

        <div className="mt-10 flex flex-col gap-5 border-b border-line pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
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

          <div className="flex items-center gap-4 text-[13px] text-muted">
            <span>
              Showing {visibleProducts.length} {visibleProducts.length === 1 ? 'piece' : 'pieces'}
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

        {normalizedQuery && (
          <p className="mt-6 text-[14px] text-muted">
            Search results for <span className="text-ink">“{searchQuery.trim()}”</span>
          </p>
        )}

        {visibleProducts.length > 0 ? (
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
