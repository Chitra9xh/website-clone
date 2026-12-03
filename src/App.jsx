import { SiteShell } from './components/layout/SiteShell.jsx';
import { SpatialStage } from './components/layout/SpatialStage.jsx';
import { Hero } from './sections/Hero/Hero.jsx';
import { AgenticSection } from './sections/agentic/AgenticSection.jsx';
import { SidekickSection } from './sections/sidekick/SidekickSection.jsx';
import { OnlineSection } from './sections/online/OnlineSection.jsx';
import './styles/editions.css';

export default function App() {
  return (
    <SiteShell>
      <SpatialStage>
        <main id="main-content" className="page-main">
          <Hero />
          <AgenticSection />
          <SidekickSection />
          <OnlineSection />
        </main>
      </SpatialStage>
    </SiteShell>
  );
}
