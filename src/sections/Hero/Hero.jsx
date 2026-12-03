import { useId } from 'react';
import { Container } from '../../components/ui/Container.jsx';
import { heroContent } from '../../data/hero.js';

function NetworkGraphic() {
  const titleId = useId();
  const nodes = [
    [64, 112, 4, 'agentic'], [134, 64, 3, 'shop'], [212, 123, 6, 'payments'],
    [306, 55, 4, 'developer'], [390, 125, 5, 'retail'], [482, 66, 3, 'marketing'],
    [564, 139, 5, 'fulfillment'], [650, 78, 4, 'online'], [736, 137, 3, 'operations'],
    [824, 62, 6, 'merchandising'], [914, 126, 4, 'sidekick'], [1002, 70, 3, 'agentic'],
    [1090, 139, 5, 'shop'], [1172, 75, 4, 'developer'], [1240, 124, 3, 'payments'],
    [178, 220, 3, 'retail'], [348, 221, 4, 'online'], [540, 235, 3, 'agentic'],
    [720, 222, 4, 'shop'], [898, 226, 3, 'marketing'], [1084, 223, 4, 'fulfillment'],
  ];
  const links = [[0,1],[0,2],[1,2],[1,3],[2,3],[2,4],[3,4],[3,5],[4,5],[4,6],[5,6],[5,7],[6,7],[6,8],[7,8],[7,9],[8,9],[8,10],[9,10],[9,11],[10,11],[10,12],[11,12],[11,13],[12,13],[12,14],[0,15],[2,15],[2,16],[4,16],[4,17],[6,17],[6,18],[8,18],[8,19],[10,19],[10,20],[12,20],[14,20]];
  return (
    <svg className="hero-network__svg" viewBox="0 0 1304 280" role="img" aria-labelledby={titleId} focusable="false">
      <title id={titleId}>Illustrative network of connected commerce categories</title>
      <defs>
        <linearGradient id="network-line" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8c6cff" stopOpacity=".12" />
          <stop offset=".48" stopColor="#57e5c0" stopOpacity=".6" />
          <stop offset="1" stopColor="#ff9b70" stopOpacity=".15" />
        </linearGradient>
        <radialGradient id="network-glow"><stop stopColor="#8c6cff" stopOpacity=".23"/><stop offset="1" stopColor="#8c6cff" stopOpacity="0"/></radialGradient>
      </defs>
      <ellipse cx="650" cy="140" rx="420" ry="145" fill="url(#network-glow)" />
      {links.map(([a,b]) => <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="url(#network-line)" strokeWidth="1.2" />)}
      {nodes.map(([cx,cy,r,category], index) => <g key={`${category}-${index}`} className={`hero-network__node hero-network__node--${category}`}>
        <circle cx={cx} cy={cy} r={r*3.3} fill="currentColor" opacity=".08" />
        <circle cx={cx} cy={cy} r={r} fill="currentColor" />
      </g>)}
      <circle className="hero-network__pulse" cx="650" cy="140" r="18" />
      <circle cx="650" cy="140" r="5" fill="#a4f4d0" />
    </svg>
  );
}

function MetricCard({ metric, index }) {
  return <article className={`hero-metric hero-metric--${index + 1}`}>
    <p className="hero-metric__value">{metric.value}</p>
    <p className="hero-metric__label">{metric.label}</p>
  </article>;
}

export function Hero() {
  const content = heroContent;
  return (
    <section className="hero" data-spatial-tone="electric-blue" aria-labelledby="hero-title">
      <Container className="hero__inner">
        <div className="hero__topline">
          <p className="hero__edition"><span>EDITIONS</span><strong>FALL ’26</strong></p>
          <p className="hero__edition-name">{content.edition}</p>
        </div>
        <div className="hero__heading-wrap">
          <h1 id="hero-title" className="hero__title">{content.title}</h1>
          <div className="hero__message">
            <p className="hero__headline">{content.headline}</p>
            <p className="hero__description">{content.description}</p>
            <p className="hero__updates">{content.updateCount}<span aria-hidden="true"> · </span>{content.networkMessage}</p>
            <div className="hero__actions">
              <a className="hero__button hero__button--primary" href={content.primaryCta.href}>{content.primaryCta.label}<span aria-hidden="true">↗</span></a>
              <a className="hero__button hero__button--text" href={content.secondaryCta.href}>{content.secondaryCta.label}<span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
        <div className="hero-network" role="group" aria-label="Illustrative connected commerce network">
          <div className="hero-network__caption"><span>ONE CONNECTED COMMERCE NETWORK</span><span>EVERYTHING COMPOUNDS</span></div>
          <NetworkGraphic />
        </div>
        <nav className="hero-categories" aria-label="Edition categories">
          {content.categories.map((category) => <a href={category.href} key={category.id} className="hero-category">
            <span className="hero-category__number">{category.number}</span><span>{category.label}</span><span className="hero-category__arrow" aria-hidden="true">↗</span>
          </a>)}
        </nav>
        <div className="hero-metrics" aria-label="Shopify network statistics">
          {content.metrics.map((metric, index) => <MetricCard key={metric.value} metric={metric} index={index} />)}
        </div>
      </Container>
    </section>
  );
}
