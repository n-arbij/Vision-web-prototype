import { useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import {
  OVERLAY_NAV_COLUMNS,
  OVERLAY_UTILITY_LINKS,
  type OverlayNavItem,
} from '../data/school';
import { AppLink } from './AppLink';
import { IconChevronLeft, IconChevronRight, IconClose, IconSearch } from './Icons';
import { SchoolLogo } from './SchoolLogo';
import './OverlayMenu.css';

interface OverlayMenuProps {
  isOpen: boolean;
  onClose: () => void;
  returnFocusTo: RefObject<HTMLButtonElement | null>;
}

export function OverlayMenu({ isOpen, onClose, returnFocusTo }: OverlayMenuProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [activeSubPanel, setActiveSubPanel] = useState<OverlayNavItem | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Flatten searchable destinations across main + sub-items
  const searchableItems = useMemo(() => {
    const list: { label: string; href: string; group: string }[] = [];
    for (const col of OVERLAY_NAV_COLUMNS) {
      for (const item of col.items) {
        list.push({ label: item.label, href: item.href, group: col.heading });
        if (item.subItems) {
          for (const sub of item.subItems) {
            list.push({ label: sub.label, href: sub.href, group: `${col.heading} / ${item.label}` });
          }
        }
      }
    }
    return list;
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return searchableItems.filter(
      (entry) =>
        entry.label.toLowerCase().includes(q) || entry.group.toLowerCase().includes(q),
    );
  }, [searchQuery, searchableItems]);

  // Body scroll lock, initial focus, and focus restoration
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    const returnTarget = returnFocusTo.current;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      setActiveSubPanel(null);
      setSearchOpen(false);
      setSearchQuery('');
      returnTarget?.focus();
    };
  }, [isOpen, returnFocusTo]);

  // Esc key & strict focus trap inside the dialog
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (activeSubPanel) {
          setActiveSubPanel(null);
          return;
        }
        if (searchOpen) {
          setSearchOpen(false);
          setSearchQuery('');
          return;
        }
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeSubPanel, searchOpen, onClose]);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  if (!isOpen) return null;

  return (
    <div
      id="site-overlay-menu"
      ref={dialogRef}
      className="overlay-menu on-brand"
      role="dialog"
      aria-modal="true"
      aria-labelledby="overlay-menu-heading"
    >
      <div className="container overlay-menu__container">
        <h2 id="overlay-menu-heading" className="visually-hidden">
          Site navigation menu
        </h2>

        {/* Top utility bar */}
        <div className="overlay-menu__top">
          <AppLink
            to="/"
            className="overlay-menu__logo"
            onNavigate={onClose}
            aria-label="Visioners School Kandisi home"
          >
            <SchoolLogo tone="light" />
          </AppLink>

          <div className="overlay-menu__utilities">
            <nav className="overlay-menu__utility-links" aria-label="Quick utility links">
              {OVERLAY_UTILITY_LINKS.map((link) => (
                <AppLink
                  key={link.label}
                  to={link.href}
                  className="overlay-menu__utility-link"
                  onNavigate={onClose}
                >
                  {link.label}
                </AppLink>
              ))}
            </nav>

            <button
              type="button"
              className="overlay-menu__icon-btn"
              aria-label={searchOpen ? 'Close page search' : 'Search school pages'}
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((prev) => !prev)}
            >
              <IconSearch size={20} />
            </button>

            <button
              ref={closeBtnRef}
              type="button"
              className="overlay-menu__close-btn"
              aria-label="Close navigation menu"
              onClick={onClose}
            >
              <IconClose size={28} />
            </button>
          </div>
        </div>

        {/* Inline live filter bar toggled by search button */}
        {searchOpen && (
          <div className="overlay-menu__search" role="search">
            <label htmlFor="overlay-search-input" className="visually-hidden">
              Find a page or school section
            </label>
            <input
              ref={searchInputRef}
              id="overlay-search-input"
              type="search"
              className="overlay-menu__search-input"
              placeholder="Jump to a section (e.g. Pre-School, Junior High, Admissions, News)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery.trim().length > 0 && (
              <div className="overlay-menu__search-results">
                {searchResults.length > 0 ? (
                  <ul>
                    {searchResults.map((res) => (
                      <li key={`${res.group}-${res.label}`}>
                        <AppLink
                          to={res.href}
                          className="overlay-menu__search-hit"
                          onNavigate={onClose}
                        >
                          <span>{res.label}</span>
                          <span className="overlay-menu__search-group">{res.group}</span>
                        </AppLink>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="overlay-menu__search-empty">
                    No matching page found. Try searching &ldquo;Pre-School&rdquo;, &ldquo;Values&rdquo;, or{' '}
                    <AppLink to="/inquire" onNavigate={onClose}>
                      send us an enquiry
                    </AppLink>
                    .
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {/* Primary 4-column nav OR second-level sub-panel */}
        <nav className="overlay-menu__body" aria-label="Primary school navigation">
          {activeSubPanel ? (
            <div className="overlay-menu__subpanel">
              <button
                type="button"
                className="overlay-menu__back-btn"
                onClick={() => setActiveSubPanel(null)}
              >
                <IconChevronLeft size={18} />
                <span>Back to all sections</span>
              </button>

              <div className="overlay-menu__subpanel-head">
                <p className="overlay-menu__col-label">Section</p>
                <AppLink
                  to={activeSubPanel.href}
                  className="overlay-menu__subpanel-title"
                  onNavigate={onClose}
                >
                  {activeSubPanel.label}
                </AppLink>
              </div>

              <ul className="overlay-menu__subpanel-list">
                {activeSubPanel.subItems?.map((sub, idx) => (
                  <li
                    key={sub.label}
                    className="overlay-menu__stagger"
                    style={{ animationDelay: `${idx * 45}ms` }}
                  >
                    <AppLink
                      to={sub.href}
                      className="overlay-menu__subpanel-link"
                      onNavigate={onClose}
                    >
                      <span className="overlay-menu__subpanel-name">{sub.label}</span>
                      <span className="overlay-menu__subpanel-desc">{sub.description}</span>
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="overlay-menu__columns">
              {OVERLAY_NAV_COLUMNS.map((col, colIndex) => (
                <div key={col.id} className="overlay-menu__column">
                  <p className="overlay-menu__col-label">{col.heading}</p>
                  <ul className="overlay-menu__list">
                    {col.items.map((item, itemIndex) => {
                      const staggerDelay = (colIndex * 4 + itemIndex) * 28;
                      return (
                        <li
                          key={item.label}
                          className="overlay-menu__item overlay-menu__stagger"
                          style={{ animationDelay: `${staggerDelay}ms` }}
                        >
                          <div className="overlay-menu__item-row">
                            <AppLink
                              to={item.href}
                              className={`overlay-menu__link ${
                                item.isPrimary ? 'overlay-menu__link--primary' : ''
                              }`}
                              onNavigate={onClose}
                            >
                              {item.label}
                            </AppLink>

                            {item.subItems && item.subItems.length > 0 && (
                              <button
                                type="button"
                                className="overlay-menu__chevron-btn"
                                aria-label={`Open ${item.label} sub-pages`}
                                onClick={() => setActiveSubPanel(item)}
                              >
                                <IconChevronRight size={20} />
                              </button>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </nav>
      </div>
    </div>
  );
}
