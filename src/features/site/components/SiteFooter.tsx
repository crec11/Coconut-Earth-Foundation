import { Link } from 'react-router';
import { sectionPath } from '../sectionList';
import { instagramUrl } from '../socialLinks';
import { Brand } from './Brand';

export function SiteFooter() {
  return (
    <footer className="site-footer container">
      <div className="site-footer-main">
        <p className="brand">
          <Brand />
        </p>
        <p className="muted">
          <strong>Before committing funds:</strong> Verify the receiving entity, contribution terms,
          and any tax treatment directly with the Foundation and an appropriate adviser.
        </p>
        <div className="footer-links">
          <Link className="text-link" to={sectionPath('due-diligence')}>
            Read the safety and due diligence notes
          </Link>
          {/* rel="me" tells search engines this profile belongs to the site's owner. */}
          <a className="text-link" href={instagramUrl} rel="me noreferrer" target="_blank">
            Follow us on Instagram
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
