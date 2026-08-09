import { useLang } from '../lang.jsx'
import ArchMark from './ArchMark.jsx'
import Kicker from './Kicker.jsx'

export default function Identity() {
  const { t, lang } = useLang()

  return (
    <section
      id="identity"
      className="relative overflow-hidden bg-band-b py-28 md:py-40"
    >
      {/* Oversized mark bleeding off the edge — the full-bleed grid break. */}
      {/* Centered via flex, not transform: the parallax hook sets an inline
          `transform` on the mark for scroll drift, which would otherwise
          stomp a translate-based centering. */}
      <div className="pointer-events-none absolute inset-y-0 -end-[8%] flex items-center">
        <ArchMark
          aria-hidden
          data-parallax="0.12"
          data-parallax-scale="1.18"
          className="h-[120%] w-auto text-sand-100/[0.03]"
        />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid grid-cols-12 gap-x-8 gap-y-14">
          <div className="col-span-12 lg:col-span-6">
            <Kicker data-reveal>{t.identity.kicker}</Kicker>
            <h2
              key={lang}
              data-reveal="lines"
              className="mt-5 text-[clamp(1.9rem,4.2vw,3.4rem)] font-bold leading-[1.15] text-band-b-heading"
            >
              {t.identity.title}
            </h2>
            {t.identity.body.map((p, i) => (
              <p
                key={i}
                data-reveal
                className="mt-6 max-w-[48ch] text-[1.02rem] leading-[1.9] text-band-b-ink"
              >
                {p}
              </p>
            ))}
          </div>

          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <h3
              data-reveal
              className="font-display text-2xl font-bold text-amber-500"
            >
              {t.identity.colors.title}
            </h3>
            <p
              data-reveal
              className="mt-3 max-w-[40ch] text-[0.98rem] leading-[1.85] text-band-b-ink"
            >
              {t.identity.colors.lead}
            </p>

            <ul className="mt-9 flex flex-col gap-3">
              {t.identity.colors.items.map((c, i) => (
                <li
                  key={c.hex}
                  data-reveal="slide"
                  data-stagger={i}
                  className="flex items-center gap-5 rounded-lg border border-band-b-rule bg-band-b-card p-4"
                >
                  <span
                    aria-hidden
                    className="h-14 w-14 shrink-0 rounded-md ring-1 ring-inset ring-sand-100/20"
                    style={{ backgroundColor: c.hex }}
                  />
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-display text-lg font-bold text-band-b-heading">
                        {c.name}
                      </span>
                      <span className="font-mono text-xs tracking-wider text-band-b-ink">
                        {c.hex}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm text-band-b-ink">{c.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
