import { Link } from 'react-router';

export function HomeHeader() {
  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Coconut Earth Foundation home">
        <span className="brand-mark" aria-hidden="true">
          CE
        </span>
        <span className="brand-name">
          Coconut Earth
          <br />
          Foundation
        </span>
      </Link>
      <p className="header-note">Practical action. Verifiable outcomes.</p>
    </header>
  );
}
