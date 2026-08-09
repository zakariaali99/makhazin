import { useLang } from '../lang.jsx'
import { CONTACT } from '../content.js'
import { scrollToId } from '../scrollTo.js'
import ArchMark from './ArchMark.jsx'

const LINKS = ['about', 'why', 'products', 'contact']

/**
 * Compact three-column footer: identity, navigation, contact — then a slim
 * legal line. Kept deliberately tight; it closes the page rather than being
 * another section of it.
 */
export default function Footer() {
  const { t, lang } = useLang()

  return (
    <footer className="bg-footer text-footer-ink">
      <div className="mx-auto max-w-[1180px] px-6 py-14 md:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr]">
          {/* Identity */}
          <div>
            <div className="flex items-center gap-3">
              <ArchMark className="h-9 w-auto shrink-0 text-amber-500" />
              <p className="font-display font-bold leading-tight tracking-wide text-sand-50">
                {lang === 'ar' ? 'مخازن الدولية' : 'MAKHAZIN ALDUWALIA'}
              </p>
            </div>
            <p className="mt-3 max-w-[26ch] text-sm leading-relaxed">
              {t.footer.tagline}
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label={lang === 'ar' ? 'روابط التذييل' : 'Footer navigation'}>
            <h2 className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-sand-50/70">
              {lang === 'ar' ? 'روابط' : 'Links'}
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {LINKS.map((k) => (
                <li key={k}>
                  <button
                    onClick={() => scrollToId(k)}
                    className="text-sm transition-colors duration-200 hover:text-amber-500"
                  >
                    {t.nav[k]}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-sand-50/70">
              {t.contact.kicker}
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              <li>{CONTACT.city[lang]}</li>
              <li>
                <a
                  href={`tel:${CONTACT.phoneIntl}`}
                  dir="ltr"
                  className="inline-block transition-colors duration-200 hover:text-amber-500 rtl:text-end"
                >
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="transition-colors duration-200 hover:text-amber-500"
                >
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-footer-rule pt-6 text-xs">
          <p>© {new Date().getFullYear()} Makhazin Alduwalia</p>
          <p>{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  )
}
