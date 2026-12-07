import { Link } from 'react-router';
import { HomeHeader } from '../home/components/HomeHeader';
import '../home/HomePage.css';

export function NotFoundPage() {
  return (
    <div className="site-shell">
      <HomeHeader />
      <main id="main-content">
        <section className="panel-intro" aria-labelledby="not-found-title">
          <p className="eyebrow">Page not found</p>
          <h1 id="not-found-title">We couldn&apos;t find that page.</h1>
          <p className="panel-lead">
            The address may have changed. The home page has the Foundation&apos;s mission, progress,
            and documents.
          </p>
          <Link className="primary-button" to="/">
            Go to the home page
          </Link>
        </section>
      </main>
    </div>
  );
}
