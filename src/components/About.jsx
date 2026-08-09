import { useLang } from '../lang.jsx'
import ArchMark from './ArchMark.jsx'
import Kicker from './Kicker.jsx'

export default function About() {
  const { t, lang } = useLang()

  return (
    <section id="about" className="relative bg-band-a py-28 text-band-a-ink md:py-40">
      <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-x-8 gap-y-16 px-6 md:px-10">
        {/* Text column — deliberately narrow for an editorial measure. */}
        <div className="col-span-12 lg:col-span-6 lg:col-start-1">
          <Kicker tone="dark" data-reveal>
            {t.about.kicker}
          </Kicker>

          <h2
            key={lang}
            data-reveal="lines"
            className="mt-5 max-w-[18ch] text-[clamp(1.9rem,4.2vw,3.4rem)] font-bold leading-[1.15] text-band-a-heading"
          >
            {t.about.title}
          </h2>

          {t.about.body.map((p, i) => (
            <p
              key={i}
              data-reveal
              className="mt-6 max-w-[46ch] text-[1.02rem] leading-[1.9] text-band-a-ink"
            >
              {p}
            </p>
          ))}

          <dl className="mt-14 grid grid-cols-3 gap-4 border-t border-band-a-rule pt-8">
            {t.about.stats.map((s, i) => (
              <div key={s.label} data-reveal="pop" data-stagger={i}>
                <dt className="font-display text-[clamp(1.5rem,3vw,2.4rem)] font-bold text-band-a-accent">
                  {s.value}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-band-a-faint">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Motif column — breaks the grid, overlapping into the gutter. */}
        <div className="col-span-12 lg:col-span-5 lg:col-start-8">
          <div
            data-reveal="wipe"
            className="relative aspect-[4/5] overflow-hidden rounded-sm bg-teal-700"
          >
            {/* Stone-course texture standing in for photography, built from the
                brand palette rather than stock imagery. */}
            <div
              aria-hidden
              className="absolute inset-0 opacity-[0.13] [background-image:repeating-linear-gradient(0deg,transparent_0_46px,var(--color-sand-100)_46px_47px),repeating-linear-gradient(90deg,transparent_0_78px,var(--color-sand-100)_78px_79px)]"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(75%_55%_at_50%_100%,rgba(245,157,5,0.28)_0%,transparent_70%)]"
            />
            {/* Centered via flex, not transform: the parallax hook sets an
                inline `transform` on the mark for scroll drift, which would
                otherwise stomp a translate-based centering. */}
            <div className="absolute inset-0 flex items-center justify-center">
              <ArchMark
                data-parallax="0.08"
                className="h-[62%] w-auto text-amber-500"
              />
            </div>
          </div>
          <p className="mt-4 text-xs tracking-wide text-band-a-ink">
            {t.about.kicker} — Ghirza · Leptis Magna
          </p>
        </div>
      </div>
    </section>
  )
}
