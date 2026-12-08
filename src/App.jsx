import { useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import CartDrawer from './components/layout/CartDrawer'
import BottomNav from './components/layout/BottomNav'
import DeliveryAnnouncement from './components/home/DeliveryAnnouncement'
import AppRoutes from './routes/AppRoutes'
import { StoreContext } from './context/StoreContext'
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
  const navigate = useNavigate()
  const location = useLocation()
  const isShopRoute = location.pathname.startsWith('/shop')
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

  const addToCart = (product, quantity = 1) => {
    const amount = Math.max(1, Math.floor(Number(quantity)) || 1)
    setCartItems((current) => {
      const existing = current.find((item) => item.id === product.id)
      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + amount } : item,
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
          quantity: amount,
        },
      ]
    })
    showNotice(`${product.name} was added to your bag.`)
  }

  const increaseQuantity = (productId) => {
    setCartItems((current) =>
      current.map((item) => (item.id === productId ? { ...item, quantity: item.quantity + 1 } : item)),
    )
  }

  const decreaseQuantity = (productId) => {
    setCartItems((current) =>
      current.map((item) =>
        item.id === productId ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item,
      ),
    )
  }

  const removeFromCart = (productId) => {
    const item = cartItems.find((entry) => entry.id === productId)
    setCartItems((current) => current.filter((entry) => entry.id !== productId))
    if (item) showNotice(`${item.name} was removed from your bag.`)
  }

  const clearCart = () => {
    setCartItems([])
    showNotice('Your bag has been cleared.')
  }

  const toggleWishlist = (product) => {
    const isSaved = wishlistIds.includes(product.id)
    setWishlistIds((current) =>
      current.includes(product.id)
        ? current.filter((id) => id !== product.id)
        : [...current, product.id],
    )
    showNotice(
      isSaved
        ? `${product.name} removed from your wishlist.`
        : `${product.name} saved to your wishlist.`,
    )
  }

  const openCart = () => setIsCartOpen(true)
  const closeCart = () => setIsCartOpen(false)

  const changeCategory = (categoryName) => {
    setSelectedCategory(categoryName)
  }

  const selectCategory = (categoryName) => {
    setSelectedCategory(categoryName)
    navigate(
      categoryName && categoryName !== 'All'
        ? `/shop?category=${encodeURIComponent(categoryName)}`
        : '/shop',
    )
  }

  const clearSearch = () => setSearchQuery('')

  const storeValue = {
    cartItems,
    cartCount,
    isCartOpen,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    openCart,
    closeCart,
    wishlistIds,
    toggleWishlist,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    changeCategory,
    selectCategory,
    clearSearch,
    showNotice,
  }

  return (
    <StoreContext.Provider value={storeValue}>
      <div className="min-h-screen bg-ivory pb-[calc(4.75rem+env(safe-area-inset-bottom))] text-ink lg:pb-0">
        <Navbar
          cartCount={cartCount}
          wishlistCount={wishlistIds.length}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearchClear={clearSearch}
          onCartOpen={openCart}
        />
        {!isShopRoute && <DeliveryAnnouncement />}
        <main>
          <AppRoutes />
        </main>
        <Footer />

        <CartDrawer
          isOpen={isCartOpen}
          items={cartItems}
          onClose={closeCart}
          onIncrease={increaseQuantity}
          onDecrease={decreaseQuantity}
          onRemove={removeFromCart}
          onClear={clearCart}
        />

        <BottomNav onCartOpen={openCart} />

        <div
          className="pointer-events-none fixed inset-x-0 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-[80] flex justify-center px-4 lg:bottom-6"
          aria-live="polite"
        >
          <p
            className={`bg-forest px-5 py-3 text-[13px] tracking-[0.01em] text-[#F8F5EF] shadow-sm transition-all duration-300 ${
              notice ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
            }`}
          >
            {notice || ' '}
          </p>
        </div>
      </div>
    </StoreContext.Provider>
  )
}

export default App
