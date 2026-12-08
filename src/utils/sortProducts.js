export const sortOptions = [
  { value: 'featured', label: 'Recommended' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'newest', label: 'Newest' },
]

const validSortKeys = new Set(sortOptions.map((option) => option.value))

export function normalizeSortKey(value) {
  return validSortKeys.has(value) ? value : 'featured'
}

export function sortProducts(list, sortKey) {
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
