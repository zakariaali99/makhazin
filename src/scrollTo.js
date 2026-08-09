/**
 * Scroll to a section. Routes through Lenis when smooth scrolling is active so
 * the two don't fight over the scroll position; falls back to the native API
 * on touch devices and for reduced-motion users, where Lenis is never started.
 */
export function scrollToId(id) {
  const el = typeof id === 'string' ? document.getElementById(id) : id
  if (!el) return

  if (window.__lenis) {
    window.__lenis.scrollTo(el, { offset: 0, duration: 1.2 })
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

export function scrollToTop() {
  if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.2 })
  else window.scrollTo({ top: 0, behavior: 'smooth' })
}
