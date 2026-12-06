import { useRef, useState } from 'react'
import Navbar from './components/layout/Navbar'
import Hero from './components/home/Hero'
import CategorySection from './components/home/CategorySection'
import FeaturedProducts from './components/home/FeaturedProducts'
import PromoBanner from './components/home/PromoBanner'
import Benefits from './components/home/Benefits'
import Newsletter from './components/home/Newsletter'
import Footer from './components/layout/Footer'
import CartDrawer from './components/layout/CartDrawer'
import useLocalStorage from './hooks/useLocalStorage'

function normalizeCartItems(value) {
  if (!Array.isArray(value)) return []
  return value
    .filter(
      (item) =>
        item &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.price === 'number' &&
        typeof item.quantity === 'number' &&
        item.quantity > 0,
    )
    .map((item) => ({
      id: item.id,
      name: item.name,
      category: item.category || 'Collection',
      price: item.price,
      image: item.image || '',
      quantity: Math.floor(item.quantity),
    }))
}

function normalizeWishlist(value) {
  if (!Array.isArray(value)) return []
  return value.filter((id) => typeof id === 'string')
}

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [cartItems, setCartItems] = useLocalStorage('bloomcart-cart', [], normalizeCartItems)
  const [wishlistIds, setWishlistIds] = useLocalStorage('bloomcart-wishlist', [], normalizeWishlist)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const noticeTimeoutRef = useRef(null)

  // Derived totals keep cart state as the single source of truth.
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
      return [
        ...current,
        {
          id: product.id,
          name: product.name,
          category: product.category,
          price: product.price,
          image: product.image,
          quantity: 1,
        },
      ]
    })
    showNotice(`${product.name} was added to your bag.`)
  }

  const handleIncreaseQuantity = (productId) => {
    setCartItems((current) =>
      current.map((item) => (item.id === productId ? { ...item, quantity: item.quantity + 1 } : item)),
    )
  }

  const handleDecreaseQuantity = (productId) => {
    setCartItems((current) =>
      current.map((item) =>
        item.id === productId ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item,
      ),
    )
  }

  const handleRemoveFromCart = (productId) => {
    const item = cartItems.find((entry) => entry.id === productId)
    setCartItems((current) => current.filter((entry) => entry.id !== productId))
    if (item) showNotice(`${item.name} was removed from your bag.`)
  }

  const handleClearCart = () => {
    setCartItems([])
    showNotice('Your bag has been cleared.')
  }

  const handleToggleWishlist = (product) => {
    setWishlistIds((current) => {
      const isSaved = current.includes(product.id)
      showNotice(isSaved ? `${product.name} removed from your wishlist.` : `${product.name} saved to your wishlist.`)
      return isSaved ? current.filter((id) => id !== product.id) : [...current, product.id]
    })
  }

  const handleCartOpen = () => {
    setIsCartOpen(true)
  }

  const handleCartClose = () => {
    setIsCartOpen(false)
  }

  const handleSelectCategory = (categoryName) => {
    setSelectedCategory(categoryName)
    const shopSection = document.querySelector('#shop')
    if (shopSection) {
      shopSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleSearchChange = (value) => {
    setSearchQuery(value)
  }

  const handleSearchClear = () => {
    setSearchQuery('')
  }

  return (
    <div className="min-h-screen bg-ivory text-ink">
      <Navbar
        cartCount={cartCount}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onSearchClear={handleSearchClear}
        onCartOpen={handleCartOpen}
      />
      <main>
        <Hero />
        <CategorySection
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
        />
        <FeaturedProducts
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={handleSelectCategory}
          onSearchClear={handleSearchClear}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          wishlistIds={wishlistIds}
        />
        <PromoBanner />
        <Benefits />
        <Newsletter />
      </main>
      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={handleCartClose}
        onIncrease={handleIncreaseQuantity}
        onDecrease={handleDecreaseQuantity}
        onRemove={handleRemoveFromCart}
        onClear={handleClearCart}
      />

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
