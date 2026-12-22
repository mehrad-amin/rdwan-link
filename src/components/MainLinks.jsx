import { ArrowIcon, getLinkIcon } from './Icons';

export function MainLinks({ content }) {
  return (
    <section aria-labelledby="main-links-heading">
      <h2 id="main-links-heading" className="visually-hidden">
        {content.sections.mainLinksLabel}
      </h2>

      <ul role="list" className="m-0 flex list-none flex-col gap-3.5 p-0">
        {content.links.map((link) => (
          <li key={link.id}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`link-card${link.featured ? ' link-card--featured' : ''}`}
            >
              <span className="link-card__icon">{getLinkIcon(link.icon)}</span>

              <span className="link-card__body">
                <span
                  className="link-card__title"
                  dir={link.titleDir}
                  lang={link.titleLang}
                >
                  {link.title}
                </span>
                <span
                  className="link-card__desc"
                  dir={link.descriptionDir}
                  lang={link.descriptionLang}
                >
                  {link.description}
                </span>
              </span>

              <span className="link-card__arrow">
                <ArrowIcon />
              </span>
              <span className="visually-hidden"> ({content.newTabHint})</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
