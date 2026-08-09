import { createContext, useContext, useEffect, useState } from 'react'
import { DICT } from './content.js'

const LangContext = createContext(null)

/**
 * Language + direction state. Arabic/RTL is the default: it is the primary
 * audience, and the brand deck is Arabic-first.
 *
 * `dir` and `lang` are mirrored onto <html> so that CSS logical properties,
 * text selection, and screen readers all follow the switch.
 */
export function LangProvider({ children }) {
  const [lang, setLang] = useState('ar')
  const t = DICT[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = t.dir
  }, [lang, t.dir])

  const toggle = () => setLang((l) => (l === 'ar' ? 'en' : 'ar'))

  return (
    <LangContext.Provider value={{ lang, dir: t.dir, t, toggle }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside <LangProvider>')
  return ctx
}
