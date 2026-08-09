import { useLang } from '../lang.jsx'
import Kicker from './Kicker.jsx'

/**
 * Category glyphs drawn from the logo's arch geometry rather than a generic
 * icon set, so the section stays inside the brand's visual language.
 */
const GLYPHS = [
  // vegetables — sprouting arc
  'M12 22V10M12 10c0-4 3-6 7-6 0 4-3 6-7 6Zm0 0c0-4-3-6-7-6 0 4 3 6 7 6Z',
  // fruit — round with stem
  'M12 8c4 0 7 3 7 7s-3 7-7 7-7-3-7-7 3-7 7-7Zm0 0V3m0 0c2 0 3-1 3-2',
  // grains — stacked kernels
  'M12 21V6m0 0c2-2 5-2 5-2s0 3-2 5-3 0-3 0Zm0 4c2-2 5-2 5-2s0 3-2 5-3 0-3 0Zm0-4C10 4 7 4 7 4s0 3 2 5 3 0 3 0Zm0 4c-2-2-5-2-5-2s0 3 2 5 3 0 3 0Z',
  // coffee — cup under an arch
  'M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Zm13 1h1a3 3 0 0 1 0 6h-1M7 4V2m4 2V2',
  // biscuits — arched slab
  'M4 20V10a8 8 0 0 1 16 0v10M9 13h.01M15 13h.01M12 16h.01',
  // frozen — snowflake in a gate
  'M12 3v18M4.5 7.5l15 9M19.5 7.5l-15 9M12 7l-2.5-2.5M12 7l2.5-2.5M12 17l-2.5 2.5M12 17l2.5 2.5',
]

export default function Products() {
  const { t, lang } = useLang()

  return (
    <section id="products" className="relative bg-band-a py-28 text-band-a-ink md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[40rem]">
            <Kicker tone="dark" data-reveal>
              {t.products.kicker}
            </Kicker>
            <h2
              key={lang}
              data-reveal="lines"
              className="mt-5 text-[clamp(1.9rem,4.4vw,3.6rem)] font-bold leading-[1.15] text-band-a-heading"
            >
              {t.products.title}
            </h2>
          </div>
          <p data-reveal className="text-sm text-band-a-faint">
            {t.products.note}
          </p>
        </div>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-lg bg-band-a-rule sm:grid-cols-2 lg:grid-cols-3">
          {t.products.items.map((p, i) => (
            <li
              key={p.t}
              data-reveal="iris"
              data-stagger={i}
              className="group relative bg-band-a p-9 transition-colors duration-300 hover:bg-teal-700"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
                className="h-9 w-9 text-band-a-accent transition-transform duration-300 ease-[var(--ease-spring)] group-hover:-translate-y-1 group-hover:scale-110 group-hover:text-amber-500"
              >
                <path d={GLYPHS[i % GLYPHS.length]} />
              </svg>
              <h3 className="mt-6 font-display text-xl font-bold text-band-a-heading transition-colors duration-300 group-hover:text-sand-50">
                {p.t}
              </h3>
              <p className="mt-2 text-[0.95rem] leading-[1.8] text-band-a-ink transition-colors duration-300 group-hover:text-sand-100/70">
                {p.d}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
