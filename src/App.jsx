import { SiteShell } from './components/layout/SiteShell.jsx';

export default function App() {
  return (
    <SiteShell>
      <main id="main-content" className="page-main">
        <section className="foundation-intro container" aria-labelledby="foundation-title">
          <p className="eyebrow">Frontend foundation · Phase 01</p>
          <h1 id="foundation-title">Shopify Editions<br />Fall ’26 recreation</h1>
          <p className="foundation-intro__copy">
            The application foundation is ready. Reference sections and visual assets
            will be introduced in subsequent phases.
          </p>
        </section>
      </main>
    </SiteShell>
  );
}