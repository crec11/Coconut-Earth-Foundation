import { Outlet, ScrollRestoration, useNavigate } from 'react-router';
import { HomeFooter } from '../home/components/HomeFooter';
import { DevBanner } from './components/DevBanner';
import { devPagePath } from './devPages';
import '../home/HomePage.css';
import './DevLayout.css';

export function DevLayout() {
  const navigate = useNavigate();

  return (
    <div className="dev-site">
      <DevBanner />
      <div className="site-shell">
        <main id="main-content">
          <Outlet />
        </main>
        <HomeFooter onDueDiligenceClick={() => navigate(devPagePath('due-diligence'))} />
      </div>
      <ScrollRestoration />
    </div>
  );
}
