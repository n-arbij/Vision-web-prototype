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

interface SearchEntry {
  label: string;
  href: string;
  group: string;
  description?: string;
}

export function OverlayMenu({ isOpen, onClose, returnFocusTo }: OverlayMenuProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [activeSubPanel, setActiveSubPanel] = useState<OverlayNavItem | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Flatten searchable destinations across navigation columns, sub-pages, and utility links
  const searchableItems = useMemo(() => {
    const list: SearchEntry[] = [];
    const seen = new Set<string>();

    const pushUnique = (entry: SearchEntry) => {
      const key = `${entry.label.toLowerCase()}|${entry.href}`;
      if (seen.has(key)) return;
      seen.add(key);
      list.push(entry);
    };

    for (const col of OVERLAY_NAV_COLUMNS) {
      for (const item of col.items) {
        pushUnique({ label: item.label, href: item.href, group: col.heading });
        if (item.subItems) {
          for (const sub of item.subItems) {
            pushUnique({
              label: sub.label,
              href: sub.href,
              group: `${col.heading} / ${item.label}`,
              description: sub.description,
            });
          }
        }
      }
    }

    for (const util of OVERLAY_UTILITY_LINKS) {
      pushUnique({ label: util.label, href: util.href, group: 'Quick Links' });
    }

    return list;
  }, []);

  const hasSearchQuery = searchQuery.trim().length > 0;

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return searchableItems.filter(
      (entry) =>
        entry.label.toLowerCase().includes(q) ||
        entry.group.toLowerCase().includes(q) ||
        (entry.description?.toLowerCase().includes(q) ?? false),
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
        if (searchQuery.trim().length > 0) {
          setSearchQuery('');
          searchInputRef.current?.focus();
          return;
        }
        if (searchOpen) {
          setSearchOpen(false);
          return;
        }
        if (activeSubPanel) {
          setActiveSubPanel(null);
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
  }, [isOpen, activeSubPanel, searchOpen, searchQuery, onClose]);

  useEffect(() => {
    if (searchOpen) {
      const timer = window.setTimeout(() => {
        searchInputRef.current?.focus();
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [searchOpen]);

  const handleToggleSearch = () => {
    if (searchOpen) {
      setSearchOpen(false);
      setSearchQuery('');
    } else {
      setSearchOpen(true);
    }
  };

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
        <div className={`overlay-menu__top ${searchOpen ? 'is-search-open' : ''}`}>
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

            {/* Expanding inline search bar right in its position */}
            <div
              className={`overlay-menu__search-bar ${searchOpen ? 'is-expanded' : ''}`}
              role="search"
            >
              <label htmlFor="overlay-search-input" className="visually-hidden">
                Search school pages
              </label>
              <input
                ref={searchInputRef}
                id="overlay-search-input"
                type="search"
                className="overlay-menu__search-input"
                placeholder="Search pages..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                disabled={!searchOpen}
                tabIndex={searchOpen ? 0 : -1}
                aria-hidden={!searchOpen}
              />
              <button
                type="button"
                className="overlay-menu__search-toggle"
                aria-label={searchOpen ? 'Collapse search bar' : 'Search school pages'}
                aria-expanded={searchOpen}
                onClick={handleToggleSearch}
              >
                <IconSearch size={19} />
              </button>
            </div>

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

        {/* Main menu area: assumes search results when searching, else sub-panel or 4-column menu */}
        <nav className="overlay-menu__body" aria-label="Primary school navigation">
          {hasSearchQuery ? (
            <div className="overlay-menu__search-results" aria-live="polite">
              <div className="overlay-menu__search-head">
                <div>
                  <p className="overlay-menu__col-label">
                    Search results ({searchResults.length})
                  </p>
                  <p className="overlay-menu__search-query-label">
                    Showing matches for &ldquo;{searchQuery.trim()}&rdquo;
                  </p>
                </div>

                <button
                  type="button"
                  className="overlay-menu__back-btn overlay-menu__clear-btn"
                  onClick={() => {
                    setSearchQuery('');
                    searchInputRef.current?.focus();
                  }}
                >
                  <IconChevronLeft size={18} />
                  <span>Back to full menu</span>
                </button>
              </div>

              {searchResults.length > 0 ? (
                <ul className="overlay-menu__results-grid">
                  {searchResults.map((res, idx) => (
                    <li
                      key={`${res.group}-${res.label}`}
                      className="overlay-menu__stagger"
                      style={{ animationDelay: `${idx * 30}ms` }}
                    >
                      <AppLink
                        to={res.href}
                        className="overlay-menu__result-card"
                        onNavigate={onClose}
                      >
                        <span className="overlay-menu__result-group">{res.group}</span>
                        <span className="overlay-menu__result-title">{res.label}</span>
                        {res.description && (
                          <span className="overlay-menu__result-desc">{res.description}</span>
                        )}
                      </AppLink>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="overlay-menu__search-empty">
                  <p className="overlay-menu__search-empty-title">
                    No matching page for &ldquo;{searchQuery.trim()}&rdquo;
                  </p>
                  <p className="overlay-menu__search-empty-copy">
                    Try searching &ldquo;Pre-School&rdquo;, &ldquo;Values&rdquo;, &ldquo;News&rdquo;,
                    or send your question directly to our office.
                  </p>
                  <AppLink to="/inquire" className="btn btn--white-on-brand" onNavigate={onClose}>
                    Enquire now
                  </AppLink>
                </div>
              )}
            </div>
          ) : activeSubPanel ? (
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
