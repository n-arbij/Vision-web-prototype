import { useEffect, useRef, useState } from 'react';
import { useRouter } from '../router/useRouter';
import { AppLink } from './AppLink';
import { IconHamburger } from './Icons';
import { OverlayMenu } from './OverlayMenu';
import { SchoolLogo } from './SchoolLogo';
import './SiteHeader.css';

export function SiteHeader() {
  const { pathname } = useRouter();
  const isHome = pathname === '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isTransparent = isHome && !isScrolled;

  return (
    <>
      <header
        className={`site-header ${isTransparent ? 'site-header--transparent on-dark' : 'site-header--solid'}`}
      >
        <div className="container site-header__inner">
          <AppLink to="/" className="site-header__logo" aria-label="Visioners School Kandisi home">
            <SchoolLogo tone={isTransparent ? 'light' : 'dark'} />
          </AppLink>

          <div className="site-header__actions">
            <nav className="site-header__nav" aria-label="Header quick navigation">
              <AppLink
                to="/inquire"
                className={`site-header__nav-link ${pathname === '/inquire' ? 'is-active' : ''}`}
                aria-current={pathname === '/inquire' ? 'page' : undefined}
              >
                Enquire
              </AppLink>
            </nav>

            <button
              ref={menuTriggerRef}
              type="button"
              className="site-header__menu-btn"
              aria-expanded={menuOpen}
              aria-controls="site-overlay-menu"
              aria-label="Open navigation menu"
              onClick={() => setMenuOpen(true)}
            >
              <span className="site-header__menu-label">MENU</span>
              <IconHamburger />
            </button>
          </div>
        </div>
      </header>

      <OverlayMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        returnFocusTo={menuTriggerRef}
      />
    </>
  );
}
