import { useEffect, useState } from 'react'
import type { Lang } from '../data/resume'

const KEY = 'lang'

function initialLang(): Lang {
  const saved = localStorage.getItem(KEY)
  if (saved === 'pt' || saved === 'en') return saved
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

export function useLang() {
  const [lang, setLang] = useState<Lang>(initialLang)

  useEffect(() => {
    localStorage.setItem(KEY, lang)
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
  }, [lang])

  const toggle = () => setLang((l) => (l === 'pt' ? 'en' : 'pt'))
  return { lang, toggle }
}
