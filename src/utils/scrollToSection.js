const NAV_OFFSET = 88
const DURATION = 900

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

export function scrollToSection(targetId, options = {}) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return

  const selector = targetId.startsWith('#') ? targetId : `#${targetId}`
  const target = document.querySelector(selector)
  if (!target) return

  const offset = typeof options.offset === 'number' ? options.offset : NAV_OFFSET
  const duration = typeof options.duration === 'number' ? options.duration : DURATION
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const targetTop = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset)
  const startY = window.scrollY
  const distance = targetTop - startY

  if (prefersReducedMotion || duration <= 0 || Math.abs(distance) < 1) {
    window.scrollTo(0, targetTop)
    return
  }

  let startTime = null

  const step = (currentTime) => {
    if (startTime === null) startTime = currentTime
    const elapsed = currentTime - startTime
    const progress = Math.min(elapsed / duration, 1)
    const eased = easeInOutCubic(progress)
    window.scrollTo(0, startY + distance * eased)
    if (elapsed < duration) {
      window.requestAnimationFrame(step)
    }
  }

  window.requestAnimationFrame(step)
}
