import { useLocation, useNavigate } from 'react-router-dom'
import { Home, ShoppingBag, Heart, User, Store } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { scrollToSection } from '../../utils/scrollToSection'

function BottomNav({ onCartOpen }) {
  const { cartCount, wishlistIds, isCartOpen, showNotice } = useStore()
  const navigate = useNavigate()
  const location = useLocation()

  const isProductRoute = location.pathname.startsWith('/products/')

  if (isProductRoute) return null

  // Derive the active tab from the current route.
  const activeTab =
    location.pathname === '/wishlist'
      ? 'saved'
      : location.pathname.startsWith('/shop') || location.pathname.startsWith('/products/')
        ? 'shop'
        : 'home'

  const goToShop = () => {
    navigate('/shop')
  }

  const goHome = () => {
    if (location.pathname === '/') {
      scrollToSection('#home')
    } else {
      navigate('/')
    }
  }

  const goSaved = () => {
    navigate('/wishlist')
  }

  const handleProfile = () => {
    showNotice('Profiles are coming soon to BloomCart.')
  }

  const items = [
    { key: 'home', label: 'Home', icon: Home, onClick: goHome },
    { key: 'shop', label: 'Shop', icon: Store, onClick: goToShop },
    { key: 'saved', label: 'Saved', icon: Heart, onClick: goSaved, badge: wishlistIds.length },
    {
      key: 'bag',
      label: 'Bag',
      icon: ShoppingBag,
      onClick: onCartOpen,
      badge: cartCount,
      active: isCartOpen,
    },
    { key: 'profile', label: 'Profile', icon: User, onClick: handleProfile },
  ]

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ivory/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <ul className="mx-auto flex max-w-lg items-stretch justify-between px-2">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = item.active ?? activeTab === item.key
          return (
            <li key={item.key} className="flex-1">
              <button
                type="button"
                onClick={item.onClick}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex w-full flex-col items-center gap-1 py-2.5 text-[10px] font-medium tracking-[0.08em] uppercase transition-colors duration-200 ${
                  isActive ? 'text-forest' : 'text-muted hover:text-ink'
                }`}
              >
                <span className="relative">
                  <Icon className="h-[22px] w-[22px]" strokeWidth={isActive ? 1.9 : 1.5} aria-hidden="true" />
                  {item.badge > 0 && (
                    <span
                      className={`absolute -top-1.5 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-semibold leading-none ${
                        item.key === 'saved' ? 'bg-blush text-forest' : 'bg-forest text-ivory'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </span>
                <span>{item.label}</span>
                {isActive && (
                  <span className="absolute top-0 left-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full bg-forest" aria-hidden="true" />
                )}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export default BottomNav
