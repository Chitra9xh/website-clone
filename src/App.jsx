import { SiteShell } from './components/layout/SiteShell.jsx';
import { Hero } from './sections/Hero/Hero.jsx';
import { AgenticSection } from './sections/agentic/AgenticSection.jsx';
import './styles/editions.css';

export default function App() {
  return (
    <SiteShell>
      <main id="main-content" className="page-main">
        <Hero />
        <AgenticSection />
      </main>
    </SiteShell>
  );
}
