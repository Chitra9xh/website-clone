import { Container } from '../../components/ui/Container.jsx';
import { agenticContent } from '../../data/agentic.js';

function AgenticMedia({ src, alt }) {
  return <div className="agentic-card__media">
    <img src={src} alt={alt} width="960" height="600" loading="lazy" decoding="async"
      onError={(event) => { event.currentTarget.hidden = true; }} />
    <span className="agentic-card__media-label">MEDIA PLACEHOLDER</span>
  </div>;
}

function FeatureLink({ link }) {
  return <a className="agentic-card__link" href={link.href} target="_blank" rel="noopener noreferrer">{link.label}<span aria-hidden="true">↗</span><span className="visually-hidden"> (opens in a new tab)</span></a>;
}

function AgenticFeatureCard({ feature, index }) {
  return <article className={`agentic-card agentic-card--${feature.size}`}>
    <div className="agentic-card__copy">
      <p className="agentic-card__category">{feature.category} <span>/{String(index + 1).padStart(2, '0')}</span></p>
      <h3>{feature.title}</h3>
      <p className="agentic-card__description">{feature.description}</p>
      <div className="agentic-card__links">{feature.links.map((link) => <FeatureLink link={link} key={link.label} />)}</div>
    </div>
    <AgenticMedia src={feature.image} alt={feature.alt} />
  </article>;
}

export function AgenticSection() {
  const content = agenticContent;
  return <section id="agentic" className="agentic" data-spatial-tone="electric-blue" aria-labelledby="agentic-title">
    <Container className="agentic__inner">
      <header className="agentic__header">
        <div><p className="agentic__eyebrow">{content.eyebrow}</p><h2 id="agentic-title">Agentic<span aria-hidden="true">.</span></h2></div>
        <div className="agentic__intro"><p className="agentic__headline">{content.title}</p><p>{content.description}</p></div>
      </header>
      <div className="agentic__signal"><span>SHOPPING, DISCOVERY & STORE MANAGEMENT</span><span>{content.features.length} UPDATES</span></div>
      <div className="agentic-grid">
        {content.features.map((feature, index) => <AgenticFeatureCard feature={feature} index={index} key={feature.id} />)}
      </div>
    </Container>
  </section>;
}
