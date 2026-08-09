import { useEffect, useRef, useState } from 'react'
import { useLang } from '../lang.jsx'
import { useTheme } from '../theme.jsx'
import { scrollToId, scrollToTop } from '../scrollTo.js'
import ArchMark from './ArchMark.jsx'

const LINKS = ['about', 'why', 'products', 'identity', 'contact']

/**
 * Top navigation bar: transparent over the hero, frosted once you scroll past
 * it.
 *
 * On mobile the links move into a drawer that slides in from the inline-end
 * edge — a side panel rather than a stack that pushes the page down.
 */
export default function Nav() {
  const { t, lang, toggle: toggleLang } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('hero')
  const drawer = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Mark whichever section currently owns the viewport.
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
          .slice(0, 1)
          .forEach((e) => setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5] }
    )
    ;['hero', ...LINKS].forEach((id) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // The drawer stays mounted so it can animate, which would otherwise leave its
  // buttons tabbable while off-screen. `inert` removes them from the tab order
  // and the accessibility tree. Set via ref because React 18 drops the
  // attribute.
  useEffect(() => {
    const el = drawer.current
    if (!el) return
    if (open) el.removeAttribute('inert')
    else el.setAttribute('inert', '')
  }, [open])

  const go = (id) => {
    setOpen(false)
    scrollToId(id)
  }

  // Over the hero the bar sits on a dark gradient in either theme, so it needs
  // light text; once it is frosted it follows the theme instead.
  const ink = scrolled ? 'text-chrome-ink' : 'text-sand-50'

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 ${
          scrolled
            ? 'border-b border-chrome-rule bg-chrome backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav
          className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 md:px-10"
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Main navigation'}
        >
          <button
            onClick={scrollToTop}
            className="flex items-center gap-3"
            aria-label={lang === 'ar' ? 'مخازن الدولية' : 'MAKHAZIN ALDUWALIA'}
          >
            <ArchMark className="h-9 w-auto text-amber-500" />
            <span
              className={`font-display text-base font-bold tracking-wide transition-colors duration-500 ${ink}`}
            >
              {lang === 'ar' ? 'مخازن' : 'MAKHAZIN'}
            </span>
          </button>

          {/* Desktop */}
          <div className="hidden items-center gap-8 lg:flex">
            <ul className="flex items-center gap-7">
              {LINKS.map((k) => (
                <li key={k}>
                  <button
                    onClick={() => go(k)}
                    aria-current={active === k ? 'true' : undefined}
                    className={`relative py-1 text-[0.95rem] font-medium transition-colors duration-300 hover:text-amber-500 ${
                      active === k ? 'text-amber-500' : ink
                    }`}
                  >
                    {t.nav[k]}
                    <span
                      aria-hidden
                      className={`absolute inset-x-0 -bottom-0.5 h-px origin-center bg-amber-500 transition-transform duration-300 ease-[var(--ease-out-expo)] ${
                        active === k ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2.5">
              <ThemeToggle ink={ink} />
              <LangToggle onClick={toggleLang} label={t.langLabel} lang={lang} ink={ink} />
            </div>
          </div>

          {/* Mobile */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle ink={ink} />
            <LangToggle onClick={toggleLang} label={t.langLabel} lang={lang} ink={ink} />
            <button
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="nav-drawer"
              aria-label={lang === 'ar' ? 'فتح القائمة' : 'Open menu'}
              className={`grid h-9 w-9 place-items-center rounded-full border border-current/30 transition-colors duration-500 ${ink}`}
            >
              <span aria-hidden className="flex flex-col gap-[3.5px]">
                <span className="block h-[1.5px] w-4 bg-current" />
                <span className="block h-[1.5px] w-4 bg-current" />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* ---------- Mobile drawer: slides in from the inline-end edge ---------- */}
      <div
        ref={drawer}
        className={`fixed inset-0 z-[60] lg:hidden ${open ? '' : 'pointer-events-none'}`}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-teal-950/65 backdrop-blur-sm transition-opacity duration-400 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div
          id="nav-drawer"
          role="dialog"
          aria-modal={open}
          aria-label={lang === 'ar' ? 'القائمة' : 'Menu'}
          className={`absolute inset-y-0 end-0 flex w-[78%] max-w-[320px] flex-col justify-between border-s border-chrome-rule bg-chrome px-6 py-7 shadow-2xl backdrop-blur-xl transition-transform duration-500 ease-[var(--ease-out-expo)] ${
            open ? 'translate-x-0' : 'ltr:translate-x-full rtl:-translate-x-full'
          }`}
        >
          <div>
            <div className="mb-9 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ArchMark className="h-8 w-auto text-amber-500" />
                <span className="font-display text-sm font-bold text-chrome-ink">
                  {lang === 'ar' ? 'مخازن' : 'MAKHAZIN'}
                </span>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
                className="grid h-9 w-9 place-items-center rounded-full border border-chrome-rule text-chrome-ink"
              >
                <span aria-hidden className="relative block h-4 w-4">
                  <span className="absolute inset-x-0 top-1/2 block h-[1.5px] rotate-45 bg-current" />
                  <span className="absolute inset-x-0 top-1/2 block h-[1.5px] -rotate-45 bg-current" />
                </span>
              </button>
            </div>

            <nav className="flex flex-col">
              {LINKS.map((k) => (
                <button
                  key={k}
                  onClick={() => go(k)}
                  aria-current={active === k ? 'true' : undefined}
                  className={`flex items-center gap-3 border-b border-chrome-rule py-3.5 text-start font-display text-xl transition-colors duration-200 ${
                    active === k ? 'text-amber-500' : 'text-chrome-ink'
                  }`}
                >
                  <span
                    aria-hidden
                    className={`block h-px bg-current transition-all duration-300 ${
                      active === k ? 'w-5 opacity-100' : 'w-2 opacity-40'
                    }`}
                  />
                  {t.nav[k]}
                </button>
              ))}
            </nav>
          </div>

          <ThemeToggle wide />
        </div>
      </div>
    </>
  )
}

function ThemeToggle({ ink = 'text-chrome-ink', wide = false }) {
  const { theme, toggle } = useTheme()
  const { lang } = useLang()
  const dark = theme === 'dark'
  const label = dark
    ? lang === 'ar'
      ? 'الوضع الفاتح'
      : 'Light mode'
    : lang === 'ar'
      ? 'الوضع الداكن'
      : 'Dark mode'

  if (wide) {
    return (
      <button
        onClick={toggle}
        className="flex items-center justify-center gap-2.5 rounded-full border border-chrome-rule px-4 py-3 text-[0.82rem] font-medium text-chrome-ink transition-colors duration-300 hover:border-amber-500 hover:text-amber-500"
      >
        <ThemeIcon dark={dark} />
        {label}
      </button>
    )
  }

  return (
    <button
      onClick={toggle}
      aria-label={label}
      className={`grid h-9 w-9 place-items-center rounded-full border border-current/30 transition-colors duration-300 hover:border-amber-500 hover:text-amber-500 ${ink}`}
    >
      <ThemeIcon dark={dark} />
    </button>
  )
}

function ThemeIcon({ dark }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="h-[1.05rem] w-[1.05rem] shrink-0"
    >
      {dark ? (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </>
      ) : (
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
      )}
    </svg>
  )
}

function LangToggle({ onClick, label, lang, ink = 'text-chrome-ink' }) {
  return (
    <button
      onClick={onClick}
      // Accessible name leads with the visible label so it stays a superset.
      aria-label={
        lang === 'ar' ? `${label} — switch to English` : `${label} — التبديل إلى العربية`
      }
      className={`h-9 rounded-full border border-current/30 px-3.5 text-xs font-bold tracking-widest transition-colors duration-300 hover:border-amber-500 hover:bg-amber-500 hover:text-teal-900 ${ink}`}
    >
      {label}
    </button>
  )
}
