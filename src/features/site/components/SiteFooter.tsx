import { Link } from 'react-router';
import { sectionPath } from '../sectionList';
import { instagramUrl } from '../socialLinks';
import { Brand } from './Brand';
import { InstagramIcon } from './InstagramIcon';

export function SiteFooter() {
  return (
    <footer className="site-footer container">
      <div className="site-footer-main">
        <p className="brand">
          <Brand />
        </p>
        <div className="footer-links">
          <Link className="text-link" to={sectionPath('due-diligence')}>
            Read the safety and due diligence notes
          </Link>
          {/* rel="me" tells search engines this profile belongs to the site's owner. */}
          <a className="text-link" href={instagramUrl} rel="me noreferrer" target="_blank">
            Follow us on Instagram
            <InstagramIcon />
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
