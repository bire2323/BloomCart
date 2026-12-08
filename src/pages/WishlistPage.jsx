import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Check, Heart, Share2, ShoppingBag } from 'lucide-react'
import { products } from '../data/products'
import { useStore } from '../context/StoreContext'
import ProductCard from '../components/ui/ProductCard'
import SectionHeading from '../components/ui/SectionHeading'

// Parse the comma-separated `items` query into an ordered, de-duplicated list.
function parseSharedIds(raw) {
  const seen = new Set()
  return raw
    .split(',')
    .map((part) => part.trim())
    .filter((id) => {
      if (!id || seen.has(id)) return false
      seen.add(id)
      return true
    })
}

function getProductsForIds(ids) {
  return ids.map((id) => products.find((product) => product.id === id)).filter(Boolean)
}

function WishlistEmptyState({ isSharedView, onExplore }) {
  return (
    <div className="mt-10 border border-line bg-ivory px-6 py-16 text-center sm:px-10">
      <div className="mx-auto flex h-14 w-14 items-center justify-center border border-line bg-white text-blush">
        <Heart className="h-6 w-6" strokeWidth={1.3} aria-hidden="true" />
      </div>
      <p className="mt-6 font-serif text-[1.35rem] leading-tight text-ink">
        {isSharedView ? 'This wishlist is empty' : 'Your wishlist is empty'}
      </p>
      <p className="mx-auto mt-4 max-w-md text-[14px] leading-[1.8] text-muted">
        {isSharedView
          ? 'This shared link doesn’t contain any available pieces right now.'
          : 'Tap the heart on any flower or gift to save it here for later.'}
      </p>
      <button
        type="button"
        onClick={onExplore}
        className="mt-8 inline-flex items-center justify-center gap-2 bg-forest px-7 py-3.5 text-[12px] font-medium tracking-[0.14em] text-[#F8F5EF] uppercase transition-colors duration-300 hover:bg-[#1c3228]"
      >
        <ShoppingBag className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        Explore the collection
      </button>
    </div>
  )
}

function WishlistPage() {
  const { wishlistIds, toggleWishlist, addToCart } = useStore()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [shareState, setShareState] = useState('idle')

  const rawItems = searchParams.get('items')
  const sharedIds = rawItems === null ? null : parseSharedIds(rawItems)
  const isSharedView = sharedIds !== null

  const sourceIds = isSharedView ? sharedIds : wishlistIds
  const wishlistProducts = getProductsForIds(sourceIds)
  const count = wishlistProducts.length
  const isEmpty = count === 0

  const goToShop = () => navigate('/shop')

  const handleShare = async () => {
    if (isEmpty) return
    const ids = wishlistProducts.map((product) => product.id)
    const url = `${window.location.origin}/wishlist?items=${ids.map(encodeURIComponent).join(',')}`

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url)
        setShareState('copied')
        window.setTimeout(() => setShareState('idle'), 2400)
      } else {
        window.prompt('Copy your shareable wishlist link:', url)
      }
    } catch {
      window.prompt('Copy your shareable wishlist link:', url)
    }
  }

  return (
    <section className="bg-[#FCFAF6] px-5 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 text-[12px] text-muted">
            <li>
              <Link to="/" className="transition-colors duration-200 hover:text-forest">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-line">
              /
            </li>
            <li aria-current="page" className="text-ink">
              {isSharedView ? 'Shared wishlist' : 'Wishlist'}
            </li>
          </ol>
        </nav>

        <div className="flex flex-col gap-8 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={isSharedView ? 'A shared wishlist' : 'Saved for later'}
            title={isSharedView ? 'A Wishlist to Remember' : 'Your Wishlist'}
            description={
              isSharedView
                ? 'A collection of favourite flowers and gifts, shared with you. Add any piece to your bag or save it to your own wishlist.'
                : 'The flowers and gifts you have set aside. Return to them whenever the moment feels right.'
            }
            align="left"
            as="h1"
          />

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 md:pb-2">
            <p className="text-[13px] text-muted">
              {count} {count === 1 ? 'piece' : 'pieces'}
              {isSharedView ? ' shared' : ' saved'}
            </p>
            <button
              type="button"
              onClick={handleShare}
              disabled={isEmpty}
              className="inline-flex min-h-11 items-center justify-center gap-2 border border-forest px-6 py-3 text-[12px] font-medium tracking-[0.14em] text-forest uppercase transition-colors duration-300 hover:bg-forest hover:text-[#F8F5EF] disabled:cursor-not-allowed disabled:border-line disabled:text-muted/50 disabled:hover:bg-transparent"
            >
              {shareState === 'copied' ? (
                <>
                  <Check className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                  Link copied
                </>
              ) : (
                <>
                  <Share2 className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                  Share wishlist
                </>
              )}
            </button>
          </div>
        </div>

        {isSharedView && !isEmpty && (
          <p className="mt-6 flex items-center gap-2 text-[13px] text-muted">
            <Heart className="h-4 w-4 text-blush" strokeWidth={1.5} aria-hidden="true" />
            Tap the heart on any piece to save it to your own wishlist.
          </p>
        )}

        {isEmpty ? (
          <WishlistEmptyState isSharedView={isSharedView} onExplore={goToShop} />
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:mt-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4">
            {wishlistProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
                onToggleWishlist={toggleWishlist}
                isWishlisted={wishlistIds.includes(product.id)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default WishlistPage
