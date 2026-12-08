import { categories } from '../../data/products'
import SectionHeading from '../ui/SectionHeading'

function CategorySection({ selectedCategory = 'All', onSelectCategory }) {
  // The shared handler selects the category and scrolls to the shop section.
  const handleSelect = (categoryName) => {
    if (onSelectCategory) onSelectCategory(categoryName)
  }

  return (
    <section id="categories" className="bg-ivory px-5 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Browse by category"
          title="Find the Perfect Gesture"
          description="From timeless roses to thoughtful gifts, explore our curated collections for every occasion."
        />

        {/* Mobile category chips */}
        <div className="-mx-5 mt-8 flex snap-x gap-2 overflow-x-auto px-5 pb-1 no-scrollbar lg:hidden">
          {['All', ...categories.map((category) => category.name)].map((name) => {
            const isActive = selectedCategory === name
            return (
              <button
                key={name}
                type="button"
                onClick={() => handleSelect(name)}
                aria-pressed={isActive}
                className={`shrink-0 snap-start rounded-full border px-4 py-2 text-[12px] font-medium tracking-[0.04em] transition-colors duration-200 ${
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

        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-14 md:grid-cols-3 md:gap-y-10 lg:grid-cols-6 lg:gap-x-5">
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
                  <p className={`font-sans text-[14px] font-medium tracking-[0.01em] transition-colors duration-200 group-hover:text-forest ${isSelected ? 'text-forest' : 'text-ink'}`}>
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
