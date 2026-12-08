import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Hero from '../components/home/Hero'
import CategorySection from '../components/home/CategorySection'
import FeaturedProducts from '../components/home/FeaturedProducts'
import PromoBanner from '../components/home/PromoBanner'
import Benefits from '../components/home/Benefits'
import Newsletter from '../components/home/Newsletter'
import { useStore } from '../context/StoreContext'
import { scrollToSection } from '../utils/scrollToSection'

function HomePage() {
  const { addToCart, toggleWishlist, wishlistIds } = useStore()
  const location = useLocation()
  const navigate = useNavigate()

  // When arriving from another route (e.g. a product page), honour a pending
  // section target passed through navigation state.
  useEffect(() => {
    const target = location.state?.scrollTo
    if (!target) return undefined

    const raf = window.requestAnimationFrame(() => {
      scrollToSection(target)
      navigate(location.pathname, { replace: true, state: null })
    })

    return () => window.cancelAnimationFrame(raf)
  }, [location, navigate])

  const handleSelectCategory = (categoryName) => {
    navigate(categoryName === 'All' ? '/shop' : `/shop?category=${encodeURIComponent(categoryName)}`)
  }

  return (
    <>
      <Hero />
      <CategorySection selectedCategory="All" onSelectCategory={handleSelectCategory} />
      <FeaturedProducts
        onAddToCart={addToCart}
        onToggleWishlist={toggleWishlist}
        wishlistIds={wishlistIds}
      />
      <PromoBanner />
      <Benefits />
      <Newsletter />
    </>
  )
}

export default HomePage
