import { getSocialIcon } from './Icons';

export function SocialLinks({ content }) {
  return (
    <section aria-labelledby="social-links-heading" className="flex flex-col gap-4">
      <h2 id="social-links-heading" className="section-eyebrow">
        {content.sections.socialLabel}
      </h2>

      <ul role="list" className="social-grid m-0 list-none p-0">
        {content.social.map((platform) => (
          <li key={platform.id}>
            <a
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={platform.ariaLabel}
              className="social-card"
            >
              <span className="social-card__icon">{getSocialIcon(platform.icon)}</span>
              <span className="social-card__text">
                <span className="social-card__label">{platform.label}</span>
                <span className="social-card__handle" dir="ltr" lang="en">
                  {platform.username}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
