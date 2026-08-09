import { useLang } from '../lang.jsx'
import ArchMark from './ArchMark.jsx'
import Kicker from './Kicker.jsx'

export default function WhyUs() {
  const { t, lang } = useLang()

  return (
    <section id="why" className="relative overflow-hidden bg-band-b py-28 md:py-40">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(90%_60%_at_50%_0%,var(--band-b-bg-soft)_0%,transparent_65%)]"
      />

      <div className="relative mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="max-w-[46rem]">
          <Kicker data-reveal>{t.why.kicker}</Kicker>
          <h2
            key={lang}
            data-reveal="lines"
            className="mt-5 text-[clamp(1.9rem,4.4vw,3.6rem)] font-bold leading-[1.15] text-band-b-heading"
          >
            {t.why.title}
          </h2>
        </div>

        {/* Asymmetric: the first trait is a tall feature panel, the rest stack
            beside it in pairs. */}
        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {t.why.cards.map((c, i) => {
            const featured = i === 0
            return (
              <li
                key={c.t}
                data-reveal="pop"
                data-stagger={i}
                className={`group relative flex flex-col overflow-hidden rounded-lg border border-band-b-rule bg-band-b-card p-8 transition-[transform,border-color,background-color] duration-300 ease-[var(--ease-spring)] hover:-translate-y-2 hover:border-amber-500/60 hover:bg-sand-100/[0.07] ${
                  featured
                    ? 'justify-end sm:col-span-2 lg:col-span-3 lg:row-span-2 lg:min-h-[26rem] lg:p-10'
                    : 'lg:col-span-3'
                }`}
              >
                {featured && (
                  <ArchMark
                    aria-hidden
                    className="pointer-events-none absolute -bottom-10 h-56 w-auto text-sand-100/[0.045] ltr:-right-8 rtl:-left-8"
                  />
                )}

                <span
                  aria-hidden
                  className={`block rounded-full border-[2.5px] border-amber-500 transition-transform duration-300 group-hover:scale-125 ${
                    featured ? 'mb-auto h-5 w-5' : 'mb-6 h-3.5 w-3.5'
                  }`}
                />

                <h3
                  className={`relative font-display font-bold text-sand-50 ${
                    featured ? 'mt-8 text-3xl lg:text-4xl' : 'text-xl'
                  }`}
                >
                  {c.t}
                </h3>
                <p
                  className={`relative mt-2.5 max-w-[38ch] leading-[1.8] text-band-b-ink ${
                    featured ? 'text-[1.05rem]' : 'text-[0.95rem]'
                  }`}
                >
                  {c.d}
                </p>

                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-[inline-start] scale-x-0 bg-amber-500 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
                />
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
