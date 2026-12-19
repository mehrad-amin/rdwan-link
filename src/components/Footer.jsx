import { COACH_RISE_INSTAGRAM_URL } from '../content/siteContent';

export function Footer({ content }) {
  return (
    <footer className="bio-footer">
      <p className="bio-footer__copyright">{content.footer.copyright}</p>

      <p className="bio-footer__attribution">
        {content.footer.attributionPrefix}
        <a
          href={COACH_RISE_INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={content.footer.attributionAria}
          lang="en"
          dir="ltr"
          className="bio-footer__credit-link"
        >
          {content.footer.attributionBrand}
        </a>
      </p>
    </footer>
  );
}
