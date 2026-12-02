import { Header } from './Header.jsx';

export function SiteShell({ children }) {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      {children}
      <footer className="site-footer">
        <div className="container">
          <p>Shopify Editions Fall ’26 · Exponential</p>
        </div>
      </footer>
    </div>
  );
}
