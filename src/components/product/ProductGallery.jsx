import { useState } from 'react'
import { Flower2, ZoomIn } from 'lucide-react'

function ProductGallery({ images = [], name }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [failed, setFailed] = useState({})
  const [zooming, setZooming] = useState(false)
  const [origin, setOrigin] = useState('50% 50%')

  const list = images.length > 0 ? images : []
  const safeIndex = Math.min(activeIndex, Math.max(list.length - 1, 0))
  const activeImage = list[safeIndex]
  const canZoom = Boolean(activeImage) && !failed[safeIndex]

  const markFailed = (index) => {
    setFailed((current) => ({ ...current, [index]: true }))
  }

  const handleZoomEnter = () => {
    if (canZoom) setZooming(true)
  }

  const handleZoomLeave = () => {
    setZooming(false)
    setOrigin('50% 50%')
  }

  // Track the cursor so the hovered point is the centre of the magnification.
  const handleZoomMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100
    setOrigin(`${x}% ${y}%`)
  }

  return (
    <div className="flex flex-col gap-3 p-3 sm:gap-4 sm:p-5">
      <div
        className={`relative aspect-[4/5] w-full overflow-hidden bg-[#EAE7E1] sm:aspect-[5/6] ${
          canZoom ? 'cursor-zoom-in' : ''
        }`}
        onMouseEnter={handleZoomEnter}
        onMouseLeave={handleZoomLeave}
        onMouseMove={handleZoomMove}
      >
        {canZoom ? (
          <img
            key={activeImage}
            src={activeImage}
            alt={`${name} — view ${safeIndex + 1} of ${list.length}`}
            className="h-full w-full object-cover transition-transform duration-300 ease-out will-change-transform"
            style={{ transformOrigin: origin, transform: zooming ? 'scale(2)' : 'scale(1)' }}
            onError={() => markFailed(safeIndex)}
            decoding="async"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center text-muted">
            <Flower2 className="h-9 w-9 text-sage" strokeWidth={1.2} aria-hidden="true" />
            <p className="text-[13px]">Image unavailable</p>
          </div>
        )}

        {canZoom && (
          <span
            className={`pointer-events-none absolute bottom-3 right-3 hidden items-center gap-1.5 bg-white/90 px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-forest backdrop-blur-sm transition-opacity duration-200 sm:inline-flex ${
              zooming ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <ZoomIn className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            Hover to zoom
          </span>
        )}

        {list.length > 1 && (
          <div className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-white/70 px-2.5 py-1.5 backdrop-blur-sm sm:hidden">
            {list.map((image, index) => (
              <span
                key={image}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === safeIndex ? 'w-5 bg-forest' : 'w-1.5 bg-forest/30'
                }`}
                aria-hidden="true"
              />
            ))}
          </div>
        )}
      </div>

      {list.length > 1 && (
        <div
          className="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-1 sm:gap-3"
          role="group"
          aria-label={`${name} image gallery`}
        >
          {list.map((image, index) => {
            const isActive = index === safeIndex
            return (
              <button
                key={image}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show image ${index + 1} of ${list.length}`}
                aria-pressed={isActive}
                className={`relative h-16 w-14 shrink-0 snap-start overflow-hidden border-2 transition-colors duration-200 sm:h-20 sm:w-16 ${
                  isActive ? 'border-forest' : 'border-transparent hover:border-sage'
                }`}
              >
                {failed[index] ? (
                  <span className="flex h-full w-full items-center justify-center bg-[#EAE7E1] text-sage">
                    <Flower2 className="h-5 w-5" strokeWidth={1.2} aria-hidden="true" />
                  </span>
                ) : (
                  <img
                    src={image}
                    alt=""
                    className="h-full w-full object-cover"
                    onError={() => markFailed(index)}
                    loading="lazy"
                    decoding="async"
                  />
                )}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default ProductGallery
