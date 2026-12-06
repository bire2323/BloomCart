import { Star } from 'lucide-react'

function StarRating({ rating, size = 'sm', showValue = true }) {
  const starClass = size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5'

  return (
    <div className="flex items-center gap-1.5" aria-label={`Rated ${rating} out of 5`}>
      <div className="flex items-center gap-0.5 text-forest">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${starClass} ${
              star <= Math.round(rating) ? 'fill-forest' : 'fill-transparent text-sage'
            }`}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        ))}
      </div>
      {showValue && (
        <span className="text-[12px] tracking-[0.02em] text-muted">{rating.toFixed(1)}</span>
      )}
    </div>
  )
}

export default StarRating
