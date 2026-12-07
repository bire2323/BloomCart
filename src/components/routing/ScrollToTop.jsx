import { useLayoutEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

function scrollToTopInstantly() {
  // The document uses `scroll-behavior: smooth`; disable it for this jump so a
  // new route starts at the top instead of animating from the old position.
  const root = document.documentElement
  const previousBehavior = root.style.scrollBehavior
  root.style.scrollBehavior = 'auto'
  window.scrollTo(0, 0)
  root.style.scrollBehavior = previousBehavior
}

function ScrollToTop() {
  const location = useLocation()
  const navigationType = useNavigationType()

  useLayoutEffect(() => {
    // Only reset on forward navigations. Back/forward (POP) keep their restored
    // position, and REPLACE is used for internal state clean-up on the home page.
    if (navigationType !== 'PUSH') return

    // Product details open as an overlay over the current page; keep it in place.
    if (location.state?.backgroundLocation) return

    // In-page section navigation (e.g. "Shop" from another route) scrolls itself.
    if (location.state?.scrollTo) return

    scrollToTopInstantly()
  }, [location, navigationType])

  return null
}

export default ScrollToTop
