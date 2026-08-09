import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useLang } from '../lang.jsx'
import { scrollToId } from '../scrollTo.js'
import ArchMark from './ArchMark.jsx'

export default function Hero({ start = false }) {
  const { t, lang } = useLang()
  const scope = useRef(null)

  // Headline enters line-by-line. Deliberately not letter-by-letter: splitting
  // Arabic into characters breaks the cursive joins between them.
  useEffect(() => {
    if (!start) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      // Idle motion for the gate mark. Built paused — and therefore built
      // inside the context, so it gets torn down with everything else — then
      // started once the entrance has landed.
      const float = gsap.to('[data-hero-mark]', {
        y: -14,
        rotation: 1.2,
        duration: 3.4,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        paused: true,
      })

      const glow = gsap.to('[data-hero-glow]', {
        scale: 1.14,
        opacity: 0.85,
        duration: 3.4,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        paused: true,
      })

      gsap
        .timeline({
          defaults: { ease: 'expo.out' },
          onComplete: () => {
            float.play()
            glow.play()
          },
        })
        .from('[data-hero-mark]', { scale: 0.8, opacity: 0, duration: 1 })
        .from(
          '[data-hero-line]',
          { y: 34, opacity: 0, duration: 1, stagger: 0.09 },
          '-=0.65'
        )
    }, scope)

    return () => ctx.revert()
  }, [start, lang])

  // The mark leans toward the cursor. Listener lives on the hero itself, so it
  // only fires while the pointer is actually over it — and resets on the way
  // out rather than leaving the mark stuck at an angle.
  useEffect(() => {
    if (!start) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return

    const hero = scope.current
    const mark = hero?.querySelector('[data-hero-mark]')
    if (!mark) return

    const rx = gsap.quickTo(mark, 'rotationX', { duration: 0.9, ease: 'power3.out' })
    const ry = gsap.quickTo(mark, 'rotationY', { duration: 0.9, ease: 'power3.out' })

    const onMove = (e) => {
      const r = hero.getBoundingClientRect()
      ry(((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 14)
      rx((-(e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 11)
    }
    const onLeave = () => {
      rx(0)
      ry(0)
    }

    hero.addEventListener('mousemove', onMove, { passive: true })
    hero.addEventListener('mouseleave', onLeave)
    return () => {
      hero.removeEventListener('mousemove', onMove)
      hero.removeEventListener('mouseleave', onLeave)
      gsap.set(mark, { rotationX: 0, rotationY: 0 })
    }
  }, [start])

  return (
    <section
      id="hero"
      ref={scope}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 pb-24 pt-32"
    >
      {/* Layered gate silhouettes — the parallax field. Decorative only. */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,var(--color-teal-400)_0%,var(--color-teal-600)_45%,var(--color-teal-800)_100%)]" />
        {/* Three depths, three speeds. A single flat rate reads as a texture
            sliding past; varied rates read as space. */}
        <ArchMark
          data-parallax="0.22"
          data-parallax-scale="1.12"
          className="absolute -start-24 top-[10%] h-[58vh] w-auto text-sand-100/[0.05]"
        />
        <ArchMark
          data-parallax="-0.14"
          className="absolute -end-32 bottom-[4%] h-[68vh] w-auto text-sand-100/[0.04]"
        />
        <ArchMark
          data-parallax="0.06"
          className="absolute start-[38%] top-[26%] h-[92vh] w-auto text-sand-100/[0.022]"
        />
        {/* Faint ground line, echoing the horizon in the deck's ruins photos. */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-sand-100/15 to-transparent" />
      </div>

      <div
        data-hero-content
        className="relative z-10 flex flex-col items-center text-center"
      >
        {/* Perspective lives on the wrapper so the mark can tilt in 3D toward
            the cursor; the glow sits behind it and breathes on the same clock. */}
        <div className="relative mb-10 [perspective:900px]">
          <div
            aria-hidden
            data-hero-glow
            className="pointer-events-none absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,rgba(245,157,5,0.3),transparent_72%)] opacity-60 blur-2xl"
          />
          <ArchMark
            data-hero-mark
            className="relative h-28 w-auto text-amber-500 [transform-style:preserve-3d] md:h-36"
          />
        </div>

        <h1 className="sr-only">
          {t.hero.name} — {t.hero.sub}
        </h1>

        <div
          aria-hidden
          data-hero-line
          className={`font-display font-bold leading-[1.05] text-sand-50 ${
            lang === 'ar'
              ? 'text-[clamp(2.5rem,9vw,5.5rem)]'
              : 'text-[clamp(1.9rem,6.5vw,4.5rem)] tracking-tight'
          }`}
        >
          {t.hero.name}
        </div>

        <div
          data-hero-line
          className="mt-3 text-[clamp(0.85rem,2.4vw,1.3rem)] font-medium uppercase tracking-[0.22em] text-amber-500"
        >
          {t.hero.sub}
        </div>

        <p
          data-hero-line
          className="mt-8 max-w-[34rem] text-balance text-[clamp(1rem,2vw,1.2rem)] font-light leading-relaxed text-sand-100/75"
        >
          {t.hero.tagline}
        </p>

        <a
          data-hero-line
          data-magnetic
          href="#contact"
          onClick={(e) => {
            e.preventDefault()
            scrollToId('contact')
          }}
          className="group mt-11 inline-flex items-center gap-3 rounded-full bg-amber-500 px-10 py-4 font-bold text-teal-900 transition-[transform,box-shadow] duration-300 ease-[var(--ease-spring)] hover:scale-[1.05] hover:shadow-[0_14px_38px_-8px_rgba(245,157,5,0.55)]"
        >
          {t.hero.cta}
          <span
            aria-hidden
            className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
          >
            {lang === 'ar' ? '←' : '→'}
          </span>
        </a>
      </div>

      <div
        aria-hidden
        data-hero-line
        data-hero-hint
        className="absolute bottom-8 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[0.65rem] uppercase tracking-[0.3em] text-sand-100/50">
          {t.hero.scroll}
        </span>
        <span className="relative block h-9 w-px overflow-hidden bg-sand-100/20">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollHint_1.8s_ease-in-out_infinite] bg-amber-500" />
        </span>
      </div>
    </section>
  )
}
