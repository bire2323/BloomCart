import { categories } from '../../data/products'
import SectionHeading from '../ui/SectionHeading'

function CategorySection({ selectedCategory = 'All', onSelectCategory }) {
  const handleSelect = (categoryName) => {
    if (onSelectCategory) onSelectCategory(categoryName)
    const shopSection = document.querySelector('#shop')
    if (shopSection) {
      shopSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section id="categories" className="bg-ivory px-5 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Browse by category"
          title="Find the Perfect Gesture"
          description="From timeless roses to thoughtful gifts, explore our curated collections for every occasion."
        />

        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-6 lg:gap-x-5">
          {categories.map((category) => {
            const isSelected = selectedCategory === category.name
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => handleSelect(category.name)}
                className="group text-left"
                aria-label={`Browse ${category.name}`}
                aria-pressed={isSelected}
              >
                <div className={`aspect-[4/5] overflow-hidden bg-[#E6E2DA] ring-offset-2 ring-offset-ivory transition-shadow duration-200 ${isSelected ? 'ring-1 ring-forest' : 'ring-0'}`}>
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4">
                  <p className={`font-sans text-[15px] font-medium tracking-[0.01em] transition-colors duration-200 group-hover:text-forest ${isSelected ? 'text-forest' : 'text-ink'}`}>
                    {category.name}
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">
                    {category.description}
                  </p>
                  <span className={`mt-3 inline-block h-px transition-all duration-300 group-hover:w-10 group-hover:bg-forest ${isSelected ? 'w-10 bg-forest' : 'w-6 bg-sage'}`} aria-hidden="true" />
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default CategorySection
