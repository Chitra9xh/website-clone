export function SiteShell({ children }) {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="container site-header__inner">
          <span className="site-header__brand">Editions <span aria-hidden="true">/</span> Fall ’26</span>
          <span className="site-header__status">Recreation project</span>
        </div>
      </header>
      {children}
      <footer className="site-footer">
        <div className="container">
          <p>Phase 01 · Foundation only</p>
        </div>
      </footer>
    </div>
  );
}