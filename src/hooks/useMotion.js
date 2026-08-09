import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

const prefersReduced = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const isTouch = () => window.matchMedia('(hover: none), (pointer: coarse)').matches

const isRTL = () => document.documentElement.dir === 'rtl'

/**
 * Inertia scrolling, wired into GSAP's ticker so ScrollTrigger reads Lenis'
 * virtual scroll position rather than the native one.
 *
 * Skipped entirely for reduced-motion users and on touch devices, where native
 * momentum scrolling is already good and hijacking it feels laggy.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (prefersReduced() || isTouch()) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    // Let anchor scrolls elsewhere in the app go through Lenis.
    window.__lenis = lenis

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      delete window.__lenis
    }
  }, [])
}

/**
 * Reveal vocabulary. Each section uses a different one so scrolling the page
 * doesn't feel like the same fade repeated six times.
 *
 * Every variant animates only transform / opacity / clip-path — all compositor
 * properties, so none of them trigger layout.
 */
const VARIANTS = {
  // Default. Quiet content: body copy, form fields, footer.
  fade: {
    from: { opacity: 0, y: 26 },
    to: { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out' },
  },
  // Cards that should feel like they land rather than appear.
  pop: {
    from: { opacity: 0, y: 38, scale: 0.94 },
    to: { opacity: 1, y: 0, scale: 1, duration: 1.05, ease: 'expo.out' },
  },
  // Full-bleed panels: a blind lifting from the bottom edge.
  wipe: {
    from: { clipPath: 'inset(100% 0% 0% 0%)' },
    to: { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.25, ease: 'expo.out' },
  },
  // Grid tiles: an iris opening out from the icon.
  iris: {
    from: { opacity: 0, clipPath: 'circle(0% at 50% 28%)' },
    to: {
      opacity: 1,
      clipPath: 'circle(85% at 50% 28%)',
      duration: 1.1,
      ease: 'power3.out',
    },
  },
}

/**
 * Builds one reveal. `data-reveal` picks the variant ("" → fade), and
 * `data-stagger` sequences siblings that belong together.
 */
function buildReveal(el) {
  const kind = el.dataset.reveal || 'fade'
  const delay = el.dataset.stagger ? Number(el.dataset.stagger) * 0.09 : 0
  const scrollTrigger = { trigger: el, start: 'top 88%', once: true }

  // Headlines: split into lines, each rising out from behind its own mask.
  // Lines — never characters: splitting Arabic per character severs the
  // cursive joins between letters.
  if (kind === 'lines') {
    const split = SplitText.create(el, { type: 'lines', mask: 'lines' })
    // SplitText.revert() rewrites the element with the HTML it captured when
    // it split. Reverting a second time would replay that stale snapshot over
    // whatever is in the DOM now, so each split is only ever reverted once.
    let reverted = false
    const revert = () => {
      if (reverted) return
      reverted = true
      split.revert()
    }

    gsap.from(split.lines, {
      yPercent: 110,
      duration: 1.1,
      ease: 'expo.out',
      stagger: 0.11,
      delay,
      scrollTrigger,
      // Hand the element back to normal flow once it has played, so resizing
      // doesn't leave stale line boxes behind.
      onComplete: revert,
    })
    return { revert }
  }

  // Direction-aware: slides in from whichever edge the text starts at.
  if (kind === 'slide') {
    gsap.fromTo(
      el,
      { opacity: 0, x: isRTL() ? 48 : -48 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'back.out(1.5)',
        delay,
        scrollTrigger,
      }
    )
    return null
  }

  const v = VARIANTS[kind] || VARIANTS.fade
  const clips = 'clipPath' in v.from

  gsap.fromTo(el, v.from, {
    ...v.to,
    delay,
    scrollTrigger,
    // Drop the clip once it has played. A clip-path large enough to cover a
    // wide tile still cuts the corners off a tall one, and leaving it in place
    // would also clip the element's hover state.
    ...(clips ? { onComplete: () => gsap.set(el, { clipPath: 'none' }) } : {}),
  })
  return null
}

/**
 * All scroll-linked reveals and parallax.
 *
 * Re-runs when the language changes: the copy, and therefore every element's
 * height and line count, changes underneath the triggers.
 */
export function useReveals(deps = []) {
  useEffect(() => {
    if (prefersReduced()) return

    let ctx
    let splits = []
    let cancelled = false

    // Line splitting measures text, so it has to wait for the real fonts —
    // measuring against the fallback produces the wrong line boxes.
    document.fonts.ready.then(() => {
      if (cancelled) return

      ctx = gsap.context(() => {
        gsap.utils.toArray('[data-reveal]').forEach((el) => {
          const split = buildReveal(el)
          if (split) splits.push(split)
        })

        // Parallax layers. `data-parallax` is the drift depth; the optional
        // `data-parallax-scale` lets a layer breathe as it passes.
        gsap.utils.toArray('[data-parallax]').forEach((el) => {
          const depth = Number(el.dataset.parallax) || 0.1
          const scaleTo = Number(el.dataset.parallaxScale) || 0

          gsap.fromTo(
            el,
            { yPercent: 0, ...(scaleTo ? { scale: 1 } : {}) },
            {
              yPercent: depth * 100,
              ...(scaleTo ? { scale: scaleTo } : {}),
              ease: 'none',
              scrollTrigger: {
                trigger: el.closest('section') || el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          )
        })
      })

      ScrollTrigger.refresh()
    })

    return () => {
      cancelled = true
      splits.forEach((s) => s.revert())
      splits = []
      ctx?.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

/**
 * The one pinned moment on the page: the hero holds while its content scrubs
 * away, then releases into the story below.
 *
 * Pinning is deliberately used once. Pinning every section reads as sluggish
 * and multiplies the scroll work the browser has to do on every frame.
 *
 * Desktop only — on a phone the hero already fills the screen, and pinning
 * fights the platform's own scroll physics.
 */
export function useHeroPin() {
  useEffect(() => {
    if (prefersReduced()) return

    const mm = gsap.matchMedia()

    mm.add('(min-width: 1024px)', () => {
      const hero = document.getElementById('hero')
      if (!hero) return

      const trigger = {
        trigger: hero,
        start: 'top top',
        end: '+=70%',
        scrub: 1,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
      }

      // Animate the hero's children, never the pinned element itself —
      // transforming a pinned element fights ScrollTrigger's own positioning.
      gsap.to('[data-hero-content]', {
        yPercent: -14,
        scale: 0.94,
        opacity: 0,
        ease: 'none',
        scrollTrigger: trigger,
      })

      gsap.to('[data-hero-hint]', {
        opacity: 0,
        ease: 'none',
        scrollTrigger: { ...trigger, end: '+=20%', pin: false },
      })
    })

    return () => mm.revert()
  }, [])
}

/**
 * Magnetic pull on primary CTAs. Desktop pointers only — on touch there is no
 * hover state to respond to, and the transform would just fight the tap.
 */
export function useMagnetic() {
  useEffect(() => {
    if (prefersReduced() || isTouch()) return

    const els = [...document.querySelectorAll('[data-magnetic]')]
    const cleanups = els.map((el) => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' })
      const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' })

      const onMove = (e) => {
        const r = el.getBoundingClientRect()
        xTo((e.clientX - (r.left + r.width / 2)) * 0.3)
        yTo((e.clientY - (r.top + r.height / 2)) * 0.4)
      }
      const onLeave = () => {
        xTo(0)
        yTo(0)
      }

      el.addEventListener('mousemove', onMove)
      el.addEventListener('mouseleave', onLeave)
      return () => {
        el.removeEventListener('mousemove', onMove)
        el.removeEventListener('mouseleave', onLeave)
        gsap.set(el, { x: 0, y: 0 })
      }
    })

    return () => cleanups.forEach((fn) => fn())
  }, [])
}
