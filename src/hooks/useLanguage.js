import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_LANG, SITE_CONTENT, STORAGE_KEY } from '../content/siteContent';

function getInitialLanguage() {
  if (typeof window === 'undefined') return DEFAULT_LANG;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'ar') return saved;
  } catch {
    // Ignore storage errors (private browsing / restricted contexts)
  }
  return DEFAULT_LANG;
}

export function useLanguage() {
  const [lang, setLangState] = useState(getInitialLanguage);

  const setLang = useCallback((nextLang) => {
    if (nextLang !== 'ar' && nextLang !== 'en') return;
    setLangState(nextLang);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage write errors
    }
  }, []);

  useEffect(() => {
    const content = SITE_CONTENT[lang];
    const root = document.documentElement;
    root.lang = content.lang;
    root.dir = content.dir;
    document.title = content.meta.title;

    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) {
      descriptionMeta.setAttribute('content', content.meta.description);
    }
  }, [lang]);

  return { lang, setLang, content: SITE_CONTENT[lang] };
}
