import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Search, ShoppingBag, Menu, X, Heart } from 'lucide-react'
import { scrollToSection } from '../../utils/scrollToSection'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Shop', to: '/shop' },
  { label: 'Flowers', href: '#categories' },
  { label: 'Gifts', href: '#promo' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

function Navbar({
  cartCount = 0,
  wishlistCount = 0,
  searchQuery = '',
  onSearchChange,
  onSearchClear,
  onCartOpen,
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const headerRef = useRef(null)
  const navigate = useNavigate()
  const location = useLocation()
  const isHome = location.pathname === '/'
  const isShopActive =
    location.pathname === '/shop' || location.pathname.startsWith('/products')

  const isLinkActive = (link) => {
    if (link.to === '/shop') return isShopActive
    return Boolean(link.href === '#home' && isHome)
  }

  const closeMobileMenu = () => {
    setMobileOpen(false)
  }

  // Home route: smooth-scroll in place. Other routes: go home, then scroll.
  const goToSection = (href) => {
    if (isHome) {
      scrollToSection(href)
    } else {
      navigate('/', { state: { scrollTo: href } })
    }
  }

  const handleNavClick = (href) => {
    closeMobileMenu()
    goToSection(href)
  }

  const handleSearchSubmit = (event) => {
    event.preventDefault()
    setSearchOpen(false)
    closeMobileMenu()
    navigate('/shop')
  }

  useEffect(() => {
    if (!mobileOpen && !searchOpen) return undefined

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        closeMobileMenu()
        setSearchOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeMobileMenu()
        setSearchOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [mobileOpen, searchOpen])

  return (
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-line/80 bg-ivory/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
        {/* Logo */}

        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault()
            handleNavClick('#home')
          }}
          className="flex shrink-0 items-center gap-2 font-serif text-[1.7rem] font-medium tracking-tight text-forest"
          aria-label="BloomCart home"
        >
          <img src="/logoBloomCart.png" alt="BloomCart logo" className="h-9 w-9 lg:h-16 lg:w-18" />
          <span className="hidden font-serif text-[1.25rem] font-medium tracking-tight text-forest min-[360px]:inline lg:hidden">
            BloomCart
          </span>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const active = isLinkActive(link)
            const linkClass = `group relative py-1 text-[13px] font-medium tracking-[0.14em] uppercase transition-colors duration-200 hover:text-forest ${
              active ? 'text-forest' : 'text-ink/80'
            }`
            const underline = (
              <span
                className={`absolute bottom-0 left-0 h-px w-full origin-left bg-forest transition-transform duration-300 ease-out ${
                  active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            )

            if (link.to) {
              return (
                <Link
                  key={link.label}
                  to={link.to}
                  aria-current={active ? 'page' : undefined}
                  className={linkClass}
                >
                  {link.label}
                  {underline}
                </Link>
              )
            }

            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(event) => {
                  event.preventDefault()
                  handleNavClick(link.href)
                }}
                aria-current={active ? 'page' : undefined}
                className={linkClass}
              >
                {link.label}
                {underline}
              </a>
            )
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1 sm:gap-3">
          {/* Desktop search */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden items-center border-b border-line transition-colors duration-200 focus-within:border-forest md:flex"
            role="search"
          >
            <label htmlFor="desktop-search" className="sr-only">
              Search flowers and gifts
            </label>
            <Search className="mr-2 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
            <input
              id="desktop-search"
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search"
              className="w-28 bg-transparent py-2 text-sm text-ink placeholder:text-muted/80 outline-none transition-all duration-200 focus:w-44 lg:w-36 lg:focus:w-52"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={onSearchClear}
                aria-label="Clear search"
                className="ml-1 inline-flex h-7 w-7 items-center justify-center text-muted transition-colors duration-200 hover:text-forest"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </form>

          {/* Mobile search toggle */}
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center text-ink transition-colors duration-200 hover:text-forest sm:h-10 sm:w-10 md:hidden"
            aria-label={searchOpen ? 'Close search' : 'Open search'}
            aria-expanded={searchOpen}
            aria-controls="mobile-search"
            onClick={() => {
              setSearchOpen((open) => !open)
              setMobileOpen(false)
            }}
          >
            <Search className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="relative inline-flex h-9 w-9 items-center justify-center text-ink transition-colors duration-200 hover:text-forest sm:h-10 sm:w-10"
            aria-label={`View wishlist, ${wishlistCount} item${wishlistCount === 1 ? '' : 's'}`}
          >
            <Heart className="h-[20px] w-[20px] sm:h-[22px] sm:w-[22px]" strokeWidth={1.5} aria-hidden="true" />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-blush px-1 text-[10px] font-semibold leading-none text-forest">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <button
            type="button"
            onClick={onCartOpen}
            data-cart-trigger="true"
            className="relative inline-flex h-9 w-9 items-center justify-center text-ink transition-colors duration-200 hover:text-forest sm:h-10 sm:w-10"
            aria-label={`Open cart, ${cartCount} item${cartCount === 1 ? '' : 's'}`}
          >
            <ShoppingBag className="h-[22px] w-[22px]" strokeWidth={1.5} aria-hidden="true" />
            <span className="absolute top-1 right-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-forest px-1 text-[10px] font-semibold leading-none text-ivory">
              {cartCount}
            </span>
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center text-ink transition-colors duration-200 hover:text-forest sm:h-10 sm:w-10 lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => {
              setMobileOpen((open) => !open)
              setSearchOpen(false)
            }}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile search bar */}
      {searchOpen && (
        <div id="mobile-search" className="border-t border-line px-5 py-4 md:hidden">
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-3 border-b border-line pb-2" role="search">
            <label htmlFor="mobile-search-input" className="sr-only">
              Search flowers and gifts
            </label>
            <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
            <input
              id="mobile-search-input"
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search for flowers, gifts..."
              className="w-full bg-transparent text-sm text-ink placeholder:text-muted/80 outline-none"
              autoFocus
            />
            {searchQuery && (
              <button
                type="button"
                onClick={onSearchClear}
                aria-label="Clear search"
                className="inline-flex h-8 w-8 items-center justify-center text-muted transition-colors duration-200 hover:text-forest"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </form>
        </div>
      )}

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-line bg-ivory transition-all duration-300 ease-out lg:hidden ${mobileOpen ? 'max-h-[30rem] opacity-100' : 'max-h-0 border-transparent opacity-0'
          }`}
      >
        <nav className="flex flex-col px-5 py-4" aria-label="Mobile navigation">
          {navLinks.map((link) => {
            const active = isLinkActive(link)
            const mobileClass = `group flex items-center border-b border-line/60 py-3 text-[13px] font-medium tracking-[0.14em] uppercase transition-colors duration-200 last:border-b-0 hover:text-forest focus-visible:text-forest ${
              active ? 'text-forest' : 'text-ink/85'
            }`
            const label = (
              <span className="relative">
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px w-full origin-left bg-forest transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 group-active:scale-x-100 ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                  aria-hidden="true"
                />
              </span>
            )

            if (link.to) {
              return (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={closeMobileMenu}
                  aria-current={active ? 'page' : undefined}
                  className={mobileClass}
                >
                  {label}
                </Link>
              )
            }

            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(event) => {
                  event.preventDefault()
                  handleNavClick(link.href)
                }}
                aria-current={active ? 'page' : undefined}
                className={mobileClass}
              >
                {label}
              </a>
            )
          })}
          <Link
            to="/wishlist"
            onClick={closeMobileMenu}
            className="group flex items-center justify-between border-b border-line/60 py-3 text-[13px] font-medium tracking-[0.14em] text-ink/85 uppercase transition-colors duration-200 last:border-b-0 hover:text-forest focus-visible:text-forest"
          >
            <span className="relative">
              Wishlist
              <span
                className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-forest transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 group-active:scale-x-100"
                aria-hidden="true"
              />
            </span>
            {wishlistCount > 0 && (
              <span className="ml-3 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-blush px-1.5 text-[10px] font-semibold text-forest">
                {wishlistCount}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
