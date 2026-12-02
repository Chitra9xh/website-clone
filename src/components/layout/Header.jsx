import { useEffect, useRef, useState } from 'react';
import { siteConfig, sectionNavigation } from '../../data/site.js';

function SearchIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.7" />
      <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function MenuIcon({ open }) {
  return open ? (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function NavigationLinks({ onNavigate, currentHash, firstLinkRef }) {
  return (
    <ul className="section-navigation__list">
      {sectionNavigation.map((item, index) => {
        const active = currentHash === item.href;
        return (
          <li key={item.id}>
            <a
              className="section-navigation__link"
              ref={index === 0 ? firstLinkRef : undefined}
              href={item.href}
              aria-current={active ? 'location' : undefined}
              onClick={onNavigate}
            >
              {item.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [currentHash, setCurrentHash] = useState(
    typeof window === 'undefined' ? '' : window.location.hash,
  );
  const menuButtonRef = useRef(null);
  const firstMenuLinkRef = useRef(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    const syncHash = () => setCurrentHash(window.location.hash);
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  useEffect(() => {
    if (menuOpen) firstMenuLinkRef.current?.focus();
  }, [menuOpen]);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  function closeMenu(restoreFocus = false) {
    setMenuOpen(false);
    if (restoreFocus) requestAnimationFrame(() => menuButtonRef.current?.focus());
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      if (menuOpen) closeMenu(true);
      if (searchOpen) setSearchOpen(false);
    }
  }

  function handleSearchSubmit(event) {
    event.preventDefault();
    const query = searchValue.trim().toLocaleLowerCase();
    if (!query) return;

    const match = sectionNavigation.find((item) =>
      item.label.toLocaleLowerCase().includes(query),
    );
    if (match) {
      window.location.hash = match.id;
      setCurrentHash(`#${match.id}`);
      setSearchOpen(false);
      setSearchValue('');
    }
  }

  return (
    <header className="site-header" onKeyDown={handleKeyDown}>
      <div className="site-header__top">
        <div className="container site-header__top-inner">
          <div className="site-header__identity">
            <a className="site-header__shopify" href={siteConfig.shopifyUrl} aria-label="Shopify home">
              shopify
            </a>
            <span className="site-header__divider" aria-hidden="true" />
            <a className="site-header__edition" href={siteConfig.referenceUrl}>
              <span>Editions</span>
              <span>Fall ’26</span>
            </a>
          </div>

          <div className="site-header__actions">
            <button
              className="site-header__icon-button site-header__search-toggle"
              type="button"
              aria-label={searchOpen ? 'Close search' : 'Search Editions'}
              aria-expanded={searchOpen}
              aria-controls="editions-search"
              onClick={() => {
                setSearchOpen((open) => !open);
                setMenuOpen(false);
              }}
            >
              <SearchIcon />
              <span className="site-header__search-label">Search</span>
            </button>
            <a className="site-header__cta" href={siteConfig.startForFreeUrl}>
              Start for free
            </a>
            <button
              ref={menuButtonRef}
              className="site-header__icon-button site-header__menu-toggle"
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-section-navigation"
              onClick={() => {
                setMenuOpen((open) => !open);
                setSearchOpen(false);
              }}
            >
              <MenuIcon open={menuOpen} />
            </button>
          </div>
        </div>
      </div>

      <form
        id="editions-search"
        className="site-search container"
        role="search"
        hidden={!searchOpen}
        onSubmit={handleSearchSubmit}
      >
        <label className="visually-hidden" htmlFor="editions-search-input">Search Editions sections</label>
        <input
          ref={searchInputRef}
          id="editions-search-input"
          type="search"
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
          placeholder="Search sections"
        />
        <button type="submit">Search</button>
      </form>

      <nav className="section-navigation container" aria-label="Editions sections">
        <NavigationLinks currentHash={currentHash} />
      </nav>

      <div
        id="mobile-section-navigation"
        className={`mobile-navigation${menuOpen ? ' is-open' : ''}`}
        hidden={!menuOpen}
      >
        <nav aria-label="Editions sections">
          <NavigationLinks
            currentHash={currentHash}
            firstLinkRef={firstMenuLinkRef}
            onNavigate={() => closeMenu(false)}
          />
        </nav>
        <a className="mobile-navigation__shopify-link" href={siteConfig.shopifyUrl}>
          Shopify.com
        </a>
      </div>
    </header>
  );
}
