import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useLang } from '../lang.jsx'
import { MARK_PATH } from './ArchMark.jsx'

/**
 * Intro, ~2s: the gate outline draws itself, fills amber, the wordmark rises
 * beneath it, then the whole panel wipes up.
 *
 * Plays on every load. The only thing that skips it is a reduced-motion
 * preference, where the animation is the point and there is nothing to show.
 */
export default function Preloader({ onDone }) {
  const { t, lang } = useLang()
  const root = useRef(null)
  const path = useRef(null)
  const [skip] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    if (skip) {
      onDone()
      return
    }

    const ctx = gsap.context(() => {
      const stroke = path.current
      const len = stroke.getTotalLength()
      gsap.set(stroke, { strokeDasharray: len, strokeDashoffset: len, fillOpacity: 0 })

      const tl = gsap.timeline({ onComplete: onDone })

      // Beats are placed at absolute times so the whole intro lands on 2.0s,
      // and so each one finishes before the next begins — the wordmark has to
      // be fully up and hold for a beat before the panel starts wiping, or it
      // never gets seen.
      //
      // fromTo, not from: a bare from() reads the element's *current* value as
      // its destination, so once an interrupted run has left opacity:0 inline
      // the next run animates 0 → 0 and the wordmark never appears.
      tl.to(stroke, { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut' }, 0)
        .to(stroke, { fillOpacity: 1, duration: 0.3, ease: 'power1.out' }, 0.65)
        .fromTo(
          '[data-intro-word]',
          { yPercent: 120, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.5, ease: 'expo.out' },
          0.85
        )
        .to(root.current, { yPercent: -100, duration: 0.55, ease: 'expo.inOut' }, 1.45)
        .set(root.current, { display: 'none' })
    }, root)

    // revert(), not kill(): it also strips the inline styles the tweens wrote,
    // so a re-run starts from a clean element.
    return () => ctx.revert()
  }, [skip, onDone])

  if (skip) return null

  return (
    <div
      ref={root}
      aria-hidden
      className="fixed inset-0 z-[100] grid place-items-center bg-teal-800"
    >
      <div className="flex flex-col items-center">
        <svg viewBox="0 0 340.87 306.53" className="h-28 w-auto md:h-36">
          <path
            ref={path}
            d={MARK_PATH}
            fillRule="evenodd"
            fill="#F59D05"
            stroke="#F59D05"
            strokeWidth="2"
          />
        </svg>

        {/* Masked so the wordmark rises out from under the mark. */}
        <div className="mt-7 overflow-hidden">
          <div
            data-intro-word
            className={`font-display font-bold text-sand-50 ${
              lang === 'ar'
                ? 'text-2xl md:text-3xl'
                : 'text-lg tracking-[0.14em] md:text-xl'
            }`}
          >
            {t.hero.name}
          </div>
        </div>
      </div>
    </div>
  )
}
