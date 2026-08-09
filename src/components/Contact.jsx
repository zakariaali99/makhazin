import { useState } from 'react'
import { useLang } from '../lang.jsx'
import { CONTACT } from '../content.js'
import Kicker from './Kicker.jsx'

export default function Contact() {
  const { t, lang } = useLang()
  const [sent, setSent] = useState(false)

  // No backend yet — hand off to the user's mail client so the form is
  // functional at launch. Swap for Formspree/Resend when a host is chosen.
  const onSubmit = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const subject = encodeURIComponent(`${t.contact.kicker} — ${f.get('name')}`)
    const body = encodeURIComponent(`${f.get('name')} <${f.get('email')}>\n\n${f.get('msg')}`)
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  const details = [
    { label: t.contact.addrLabel, value: CONTACT.city[lang], href: null },
    { label: t.contact.phoneLabel, value: CONTACT.phone, href: `tel:${CONTACT.phoneIntl}` },
    { label: t.contact.emailLabel, value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  ]

  return (
    <section id="contact" className="bg-band-a py-28 text-band-a-ink md:py-40">
      <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-x-8 gap-y-14 px-6 md:px-10">
        <div className="col-span-12 lg:col-span-5">
          <Kicker tone="dark" data-reveal>
            {t.contact.kicker}
          </Kicker>
          <h2
            key={lang}
            data-reveal="lines"
            className="mt-5 text-[clamp(1.9rem,4.2vw,3.2rem)] font-bold leading-[1.15] text-band-a-heading"
          >
            {t.contact.title}
          </h2>
          <p data-reveal className="mt-5 max-w-[38ch] leading-[1.85] text-band-a-ink">
            {t.contact.lead}
          </p>

          <dl className="mt-12 flex flex-col gap-7">
            {details.map((d, i) => (
              <div key={d.label} data-reveal data-stagger={i}>
                <dt className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-band-a-faint">
                  {d.label}
                </dt>
                <dd className="mt-1.5 text-lg text-band-a-heading">
                  {d.href ? (
                    <a
                      href={d.href}
                      dir="ltr"
                      className="inline-block underline decoration-amber-500/40 decoration-2 underline-offset-4 transition-colors duration-200 hover:text-band-a-accent hover:decoration-amber-500"
                    >
                      {d.value}
                    </a>
                  ) : (
                    d.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <form
          onSubmit={onSubmit}
          data-reveal
          className="col-span-12 flex flex-col gap-4 lg:col-span-6 lg:col-start-7"
        >
          <Field name="name" label={t.contact.form.name} required />
          <Field name="email" label={t.contact.form.email} type="email" required />
          <Field name="msg" label={t.contact.form.msg} textarea required />

          <button
            type="submit"
            data-magnetic
            className="mt-2 self-start rounded-full bg-teal-700 px-10 py-4 font-bold text-sand-50 transition-[transform,background-color] duration-300 ease-[var(--ease-spring)] hover:scale-[1.04] hover:bg-teal-600"
          >
            {sent ? t.contact.form.sent : t.contact.form.submit}
          </button>
        </form>
      </div>
    </section>
  )
}

function Field({ name, label, type = 'text', textarea = false, ...rest }) {
  const Tag = textarea ? 'textarea' : 'input'
  return (
    <p className="flex flex-col gap-2">
      <label htmlFor={name} className="text-[0.78rem] font-medium text-band-a-ink">
        {label}
      </label>
      <Tag
        id={name}
        name={name}
        type={textarea ? undefined : type}
        rows={textarea ? 5 : undefined}
        className="w-full resize-none rounded-md border border-band-a-rule bg-band-a-field px-4 py-3.5 text-band-a-heading transition-[border-color,box-shadow] duration-200 placeholder:text-band-a-faint focus:border-amber-500 focus:shadow-[0_0_0_3px_rgba(245,157,5,0.15)] focus:outline-none"
        {...rest}
      />
    </p>
  )
}
