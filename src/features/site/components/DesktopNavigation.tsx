import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router';
import { navigationGroups } from '../navigation';
import { sectionPath, sections } from '../sectionList';
import type { SectionId } from '../sectionList';

function pageLabel(id: SectionId) {
  return sections.find((section) => section.id === id)?.label;
}

/** Grouped navigation for wide screens; narrow screens use the menu drawer instead. */
export function DesktopNavigation() {
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    if (!openGroup) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenGroup(null);
        navRef.current
          ?.querySelector<HTMLElement>(`[aria-controls="site-nav-${openGroup}"]`)
          ?.focus();
      }
    }

    function handleLeave(event: Event) {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) {
        setOpenGroup(null);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handleLeave);
    document.addEventListener('focusin', handleLeave);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handleLeave);
      document.removeEventListener('focusin', handleLeave);
    };
  }, [openGroup]);

  return (
    <nav aria-label="Primary" className="desktop-nav" ref={navRef}>
      <ul className="desktop-nav-list">
        {navigationGroups.map((group) => {
          if (group.pages.length === 1) {
            return (
              <li key={group.id}>
                <NavLink
                  className={
                    group.isAction ? 'desktop-nav-item desktop-nav-action' : 'desktop-nav-item'
                  }
                  end
                  onClick={() => setOpenGroup(null)}
                  to={sectionPath(group.pages[0])}
                >
                  {pageLabel(group.pages[0])}
                </NavLink>
              </li>
            );
          }

          const isOpen = openGroup === group.id;
          const isCurrent = group.pages.some((id) => sectionPath(id) === pathname);

          return (
            <li className="desktop-nav-group" key={group.id}>
              <button
                aria-controls={`site-nav-${group.id}`}
                aria-expanded={isOpen}
                className={
                  isCurrent ? 'desktop-nav-item desktop-nav-item-current' : 'desktop-nav-item'
                }
                onClick={() => setOpenGroup(isOpen ? null : group.id)}
                type="button"
              >
                {group.label}
                <span aria-hidden="true" className="desktop-nav-arrow" />
              </button>
              <ul className="desktop-nav-panel" hidden={!isOpen} id={`site-nav-${group.id}`}>
                {group.pages.map((id) => (
                  <li key={id}>
                    <NavLink
                      className={({ isActive }) =>
                        isActive ? 'menu-link menu-link-active' : 'menu-link'
                      }
                      end
                      onClick={() => setOpenGroup(null)}
                      to={sectionPath(id)}
                    >
                      {pageLabel(id)}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
