import { createContext, useContext, useEffect, useState } from 'react';

const LangCtx = createContext({ lang: 'id', setLang: () => {}, t: (v) => v });

const readLang = () => {
  try { return localStorage.getItem('lang') === 'en' ? 'en' : 'id'; } catch { return 'id'; }
};

export function LangProvider({ children }) {
  const [lang, setLang] = useState(readLang);
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem('lang', lang); } catch { /* storage unavailable */ }
  }, [lang]);
  const t = (v) => (v && typeof v === 'object' && !Array.isArray(v) && ('id' in v || 'en' in v) ? v[lang] ?? v.id : v);
  return <LangCtx.Provider value={{ lang, setLang, t }}>{children}</LangCtx.Provider>;
}

export const useLang = () => useContext(LangCtx);
