import { Outlet, ScrollRestoration } from 'react-router';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import './Site.css';
import './SiteLayout.css';

export function SiteLayout() {
  return (
    <div className="site-frame">
      <SiteHeader />
      <div className="site-shell">
        <main id="main-content">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
      <ScrollRestoration />
    </div>
  );
}
