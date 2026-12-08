import { Route, Routes, useLocation } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import ShopPage from '../pages/ShopPage'
import ProductDetailPage from '../pages/ProductDetailPage'
import WishlistPage from '../pages/WishlistPage'
import NotFoundPage from '../pages/NotFoundPage'
import ProductDetailModal from '../components/product/ProductDetailModal'
import ScrollToTop from '../components/routing/ScrollToTop'

function AppRoutes() {
  const location = useLocation()
  // When navigating from the storefront we pass the current location as
  // `backgroundLocation` so the homepage stays rendered behind the modal.
  const backgroundLocation = location.state?.backgroundLocation

  return (
    <>
      <ScrollToTop />

      <Routes location={backgroundLocation || location}>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/products/:productId" element={<ProductDetailPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      {backgroundLocation && (
        <Routes>
          <Route path="/products/:productId" element={<ProductDetailModal />} />
        </Routes>
      )}
    </>
  )
}

export default AppRoutes
