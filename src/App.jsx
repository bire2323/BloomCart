import { useRef, useState } from 'react'
import Navbar from './components/layout/Navbar'
import Hero from './components/home/Hero'
import CategorySection from './components/home/CategorySection'
import FeaturedProducts from './components/home/FeaturedProducts'
import PromoBanner from './components/home/PromoBanner'
import Benefits from './components/home/Benefits'
import Newsletter from './components/home/Newsletter'
import Footer from './components/layout/Footer'

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [cartItems, setCartItems] = useState([])
  const [wishlistIds, setWishlistIds] = useState([])
  const [notice, setNotice] = useState('')
  const noticeTimeoutRef = useRef(null)

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  const showNotice = (message) => {
    setNotice(message)
    window.clearTimeout(noticeTimeoutRef.current)
    noticeTimeoutRef.current = window.setTimeout(() => setNotice(''), 2200)
  }

  const handleAddToCart = (product) => {
    setCartItems((current) => {
      const existing = current.find((item) => item.id === product.id)
      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }
      return [...current, { ...product, quantity: 1 }]
    })
    showNotice(`${product.name} was added to your cart.`)
  }

  const handleToggleWishlist = (product) => {
    setWishlistIds((current) => {
      const isSaved = current.includes(product.id)
      showNotice(isSaved ? `${product.name} removed from wishlist.` : `${product.name} saved to wishlist.`)
      return isSaved ? current.filter((id) => id !== product.id) : [...current, product.id]
    })
  }

  const handleCartOpen = () => {
    const shopSection = document.querySelector('#shop')
    if (shopSection) {
      shopSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    showNotice(
      cartCount > 0
        ? `You have ${cartCount} item${cartCount === 1 ? '' : 's'} in your cart. Cart details open in Phase 4.`
        : 'Your cart is empty. Explore the collection to find something beautiful.',
    )
  }

  const handleSelectCategory = (categoryName) => {
    const shopSection = document.querySelector('#shop')
    if (shopSection) {
      shopSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    showNotice(`${categoryName} selected. Category filtering will be available in Phase 4.`)
  }

  return (
    <div className="min-h-screen bg-ivory text-ink">
      <Navbar
        cartCount={cartCount}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onCartOpen={handleCartOpen}
      />
      <main>
        <Hero />
        <CategorySection onSelectCategory={handleSelectCategory} />
        <FeaturedProducts
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          wishlistIds={wishlistIds}
        />
        <PromoBanner />
        <Benefits />
        <Newsletter />
      </main>
      <Footer />

      <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4" aria-live="polite">
        <p
          className={`bg-forest px-5 py-3 text-[13px] tracking-[0.01em] text-[#F8F5EF] shadow-sm transition-all duration-300 ${
            notice ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
          }`}
        >
          {notice || ' '}
        </p>
      </div>
    </div>
  )
}

export default App
