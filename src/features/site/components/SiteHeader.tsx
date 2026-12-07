import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import { Link, NavLink } from 'react-router';
import { sectionPath, sections } from '../sectionList';

function menuLinkClassName({ isActive }: { isActive: boolean }) {
  return isActive ? 'menu-link menu-link-active' : 'menu-link';
}

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  function openMenu() {
    setIsOpen(true);
  }

  function closeMenu({ returnFocus = false } = {}) {
    setIsOpen(false);
    if (returnFocus) {
      menuButtonRef.current?.focus();
    }
  }

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    drawerRef.current?.querySelector<HTMLElement>('a, button')?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    // Keep the page behind the open drawer from scrolling.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  // Keep keyboard focus inside the drawer while it is open.
  function handleDrawerKeyDown(event: ReactKeyboardEvent<HTMLElement>) {
    if (event.key !== 'Tab' || !drawerRef.current) {
      return;
    }

    const focusable = drawerRef.current.querySelectorAll<HTMLElement>('a, button');
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <>
      <header className="top-bar">
        <div className="top-bar-inner">
          <Link
            aria-label="Coconut Earth Foundation home"
            className="brand"
            onClick={() => closeMenu()}
            to="/"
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
            aria-controls="site-menu"
            aria-expanded={isOpen}
            aria-label="Menu"
            className="menu-button"
            onClick={openMenu}
            ref={menuButtonRef}
            type="button"
          >
            <span className="menu-icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      {/* Outside the header: its backdrop blur would otherwise trap these fixed layers. */}
      <div
        aria-hidden="true"
        className={isOpen ? 'menu-backdrop menu-backdrop-open' : 'menu-backdrop'}
        onClick={() => closeMenu({ returnFocus: true })}
      />
      <nav
        aria-label="Main"
        className={isOpen ? 'menu-drawer menu-drawer-open' : 'menu-drawer'}
        id="site-menu"
        // Closed, the links stay in the HTML for search engines but cannot be focused.
        inert={!isOpen}
        onKeyDown={handleDrawerKeyDown}
        ref={drawerRef}
      >
        <div className="menu-drawer-header">
          <p className="eyebrow">Menu</p>
          <button
            aria-label="Close menu"
            className="menu-close-button"
            onClick={() => closeMenu({ returnFocus: true })}
            type="button"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <ul>
          <li>
            <NavLink className={menuLinkClassName} end onClick={() => closeMenu()} to="/">
              Home
            </NavLink>
          </li>
          {sections.map((section) => (
            <li key={section.id}>
              <NavLink
                className={menuLinkClassName}
                end
                onClick={() => closeMenu()}
                to={sectionPath(section.id)}
              >
                {section.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
