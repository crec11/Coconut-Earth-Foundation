import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Link, NavLink } from 'react-router';
import { devBasePath, devPagePath, devPages } from '../devPages';

function navLinkClassName({ isActive }: { isActive: boolean }) {
  return isActive ? 'banner-link banner-link-active' : 'banner-link';
}

export function DevBanner() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'Escape' && isMenuOpen) {
      closeMenu();
    }
  }

  return (
    <header className="dev-banner" onKeyDown={handleKeyDown}>
      <div className="dev-banner-inner">
        <Link
          aria-label="Coconut Earth Foundation home"
          className="brand"
          onClick={closeMenu}
          to={devBasePath}
        >
          <span className="brand-mark" aria-hidden="true">
            CE
          </span>
          <span className="brand-name">
            Coconut Earth
            <br />
            Foundation
          </span>
        </Link>
        <button
          aria-controls="dev-banner-nav"
          aria-expanded={isMenuOpen}
          className="banner-menu-button"
          onClick={() => setIsMenuOpen((open) => !open)}
          type="button"
        >
          {isMenuOpen ? 'Close' : 'Menu'}
        </button>
        <nav
          aria-label="Main"
          className={isMenuOpen ? 'banner-nav banner-nav-open' : 'banner-nav'}
          id="dev-banner-nav"
        >
          <ul>
            <li>
              <NavLink className={navLinkClassName} end onClick={closeMenu} to={devBasePath}>
                Home
              </NavLink>
            </li>
            {devPages.map((page) => (
              <li key={page.id}>
                <NavLink className={navLinkClassName} onClick={closeMenu} to={devPagePath(page.id)}>
                  {page.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
