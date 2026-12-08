import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

function FilterSection({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-line py-4 first:pt-0 last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-2 text-left"
      >
        <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink">
          {title}
        </span>
        <ChevronDown
          className={`h-4 w-4 text-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          strokeWidth={1.6}
          aria-hidden="true"
        />
      </button>
      {open && <div className="mt-4">{children}</div>}
    </div>
  )
}

function ShopFilters({
  filters,
  allCategories,
  categoryCounts,
  priceBounds,
  onToggleCategory,
  onPriceChange,
  onToggleFeatured,
  onToggleNew,
  idPrefix = '',
}) {
  const { categories, priceMin, priceMax, featuredOnly, newOnly } = filters
  const step = 1

  const handleMin = (value) => {
    if (value === '') return
    const parsed = Math.min(Math.max(Number(value), priceBounds.min), priceMax)
    onPriceChange({ min: parsed, max: priceMax })
  }

  const handleMax = (value) => {
    if (value === '') return
    const parsed = Math.max(Math.min(Number(value), priceBounds.max), priceMin)
    onPriceChange({ min: priceMin, max: parsed })
  }

  return (
    <div className="text-ink">
      <FilterSection title="Categories">
        <ul className="space-y-2.5">
          {allCategories.map((category) => {
            const checked = categories.includes(category)
            return (
              <li key={category}>
                <label className="flex cursor-pointer items-center justify-between gap-3 text-[13.5px] text-muted transition-colors duration-200 hover:text-ink">
                  <span className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleCategory(category)}
                      className="h-4 w-4 rounded-none border-line accent-forest"
                    />
                    <span className={checked ? 'text-ink' : ''}>{category}</span>
                  </span>
                  <span className="text-[11px] text-muted/80">{categoryCounts[category] ?? 0}</span>
                </label>
              </li>
            )
          })}
        </ul>
      </FilterSection>

      <FilterSection title="Price">
        <div className="flex items-center justify-between gap-2 text-[12px] text-muted">
          <span>${priceMin}</span>
          <span>${priceMax}</span>
        </div>

        <div className="mt-3 space-y-3">
          <div>
            <label htmlFor={`${idPrefix}price-min`} className="mb-1 block text-[11px] text-muted">
              Minimum
            </label>
            <input
              id={`${idPrefix}price-min`}
              type="range"
              min={priceBounds.min}
              max={priceBounds.max}
              step={step}
              value={priceMin}
              onChange={(event) => handleMin(event.target.value)}
              className="w-full accent-forest"
            />
          </div>
          <div>
            <label htmlFor={`${idPrefix}price-max`} className="mb-1 block text-[11px] text-muted">
              Maximum
            </label>
            <input
              id={`${idPrefix}price-max`}
              type="range"
              min={priceBounds.min}
              max={priceBounds.max}
              step={step}
              value={priceMax}
              onChange={(event) => handleMax(event.target.value)}
              className="w-full accent-forest"
            />
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="flex items-center border border-line bg-white px-2.5 py-1.5">
            <span className="text-[12px] text-muted">$</span>
            <input
              type="number"
              min={priceBounds.min}
              max={priceMax}
              value={priceMin}
              onChange={(event) => handleMin(event.target.value)}
              aria-label="Minimum price"
              className="w-full bg-transparent text-[12px] text-ink outline-none"
            />
          </div>
          <div className="flex items-center border border-line bg-white px-2.5 py-1.5">
            <span className="text-[12px] text-muted">$</span>
            <input
              type="number"
              min={priceMin}
              max={priceBounds.max}
              value={priceMax}
              onChange={(event) => handleMax(event.target.value)}
              aria-label="Maximum price"
              className="w-full bg-transparent text-[12px] text-ink outline-none"
            />
          </div>
        </div>
      </FilterSection>

      <FilterSection title="Highlights">
        <ul className="space-y-2.5">
          <li>
            <label className="flex cursor-pointer items-center gap-2.5 text-[13.5px] text-muted transition-colors duration-200 hover:text-ink">
              <input
                type="checkbox"
                checked={featuredOnly}
                onChange={onToggleFeatured}
                className="h-4 w-4 rounded-none border-line accent-forest"
              />
              <span className={featuredOnly ? 'text-ink' : ''}>Featured pieces</span>
            </label>
          </li>
          <li>
            <label className="flex cursor-pointer items-center gap-2.5 text-[13.5px] text-muted transition-colors duration-200 hover:text-ink">
              <input
                type="checkbox"
                checked={newOnly}
                onChange={onToggleNew}
                className="h-4 w-4 rounded-none border-line accent-forest"
              />
              <span className={newOnly ? 'text-ink' : ''}>New arrivals</span>
            </label>
          </li>
        </ul>
      </FilterSection>
    </div>
  )
}

export default ShopFilters
