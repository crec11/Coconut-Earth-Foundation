import { Link } from 'react-router';
import { sectionPath } from '../sectionList';
import { instagramUrl } from '../socialLinks';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-main">
        <p>
          <strong>Before committing funds:</strong> Verify the receiving entity, contribution terms,
          and any tax treatment directly with the Foundation and an appropriate adviser.
        </p>
        <div className="footer-links">
          <Link className="footer-link" to={sectionPath('due-diligence')}>
            Read the safety and due diligence notes <span aria-hidden="true">→</span>
          </Link>
          {/* rel="me" tells search engines this profile belongs to the site's owner. */}
          <a className="footer-link" href={instagramUrl} rel="me noreferrer" target="_blank">
            Follow us on Instagram <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      {/* The year is set when the page is built, so a page built last year may differ briefly. */}
      <p className="site-credit" suppressHydrationWarning>
        © {new Date().getFullYear()} Coconut Earth Foundation. Website by Chris Crellin.
      </p>
    </footer>
  );
}
