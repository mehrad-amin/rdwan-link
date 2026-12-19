import { LANGUAGE_OPTIONS } from '../content/siteContent';

export function Header({ content, lang, onSelectLang }) {
  return (
    <header className="flex items-center justify-between gap-3">
      <a href="#top" className="bio-wordmark" aria-label={content.header.wordmarkAria}>
        {content.header.wordmark}
      </a>

      <div
        className="lang-switcher"
        role="group"
        aria-label={content.header.langSwitcherAria}
      >
        {LANGUAGE_OPTIONS.map((option) => {
          const isActive = lang === option.code;
          return (
            <button
              key={option.code}
              type="button"
              lang={option.langAttr}
              aria-pressed={isActive}
              onClick={() => onSelectLang(option.code)}
              className={`lang-switcher__btn${isActive ? ' is-active' : ''}`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </header>
  );
}
