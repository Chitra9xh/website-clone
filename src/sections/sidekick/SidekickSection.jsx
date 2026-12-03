import { Container } from '../../components/ui/Container.jsx';
import { sidekickContent } from '../../data/sidekick.js';
import './sidekick.css';

function MediaFrame({ media }) {
  return (
    <figure className={`sidekick-media sidekick-media--${media.treatment}`}>
      <img
        src={media.src}
        alt={media.alt}
        width="1600"
        height="900"
        loading="lazy"
        decoding="async"
        onError={(event) => {
          event.currentTarget.hidden = true;
          event.currentTarget.parentElement.classList.add('sidekick-media--unavailable');
        }}
      />
      <figcaption className="sidekick-media__caption">
        <span>SHOPIFY REFERENCE MEDIA</span>
        <span>{media.caption}</span>
      </figcaption>
    </figure>
  );
}

function ResourceLink({ link }) {
  return (
    <a className="sidekick-resource" href={link.href} target="_blank" rel="noreferrer noopener">
      {link.label}<span aria-hidden="true">↗</span>
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}

function LeadFeature() {
  const feature = sidekickContent.lead;
  return (
    <article className="sidekick-lead">
      <div className="sidekick-lead__copy">
        <p className="sidekick-kicker">{feature.kicker}</p>
        <h3>{feature.title}</h3>
        <p className="sidekick-lead__description">{feature.description}</p>
        <ResourceLink link={feature.link} />
      </div>
      <MediaFrame media={feature.media} />
    </article>
  );
}

function SpotlightFeature({ feature, index }) {
  return (
    <article className={`sidekick-spotlight sidekick-spotlight--${feature.layout}`}>
      <div className="sidekick-spotlight__copy">
        <p className="sidekick-index">0{index + 2} <span>/ SIDEKICK</span></p>
        <h3>{feature.title}</h3>
        <p>{feature.description}</p>
        <ResourceLink link={feature.link} />
      </div>
      <MediaFrame media={feature.media} />
    </article>
  );
}

function UpdateRow({ feature, index }) {
  return (
    <article className="sidekick-update">
      <p className="sidekick-index">/{String(index + 4).padStart(2, '0')}</p>
      <div className="sidekick-update__body">
        <h3>{feature.title}</h3>
        <p>{feature.description}</p>
        {feature.link && <ResourceLink link={feature.link} />}
      </div>
    </article>
  );
}

export function SidekickSection() {
  return (
    <section id="sidekick" className="sidekick" data-spatial-tone="purple" aria-labelledby="sidekick-title">
      <Container className="sidekick__inner">
        <header className="sidekick__header">
          <div className="sidekick__identity">
            <p className="sidekick-kicker">{sidekickContent.eyebrow}</p>
            <h2 id="sidekick-title">Sidekick<span aria-hidden="true">.</span></h2>
          </div>
          <p className="sidekick__statement">{sidekickContent.statement}</p>
        </header>

        <LeadFeature />

        <div className="sidekick__spotlights" aria-label="Sidekick recommendations and guidance">
          {sidekickContent.spotlights.map((feature, index) => (
            <SpotlightFeature feature={feature} index={index} key={feature.id} />
          ))}
        </div>

        <div className="sidekick__updates-heading">
          <p className="sidekick-kicker">MORE WAYS TO WORK WITH SIDEKICK</p>
          <p>From everyday admin tasks to deeper store customizations.</p>
        </div>

        <div className="sidekick__updates">
          {sidekickContent.updates.map((feature, index) => (
            <UpdateRow feature={feature} index={index} key={feature.id} />
          ))}
        </div>

        <footer className="sidekick__footer">
          <span>SHOPIFY EDITIONS / FALL ’26</span>
          <span>02 — SIDEKICK</span>
        </footer>
      </Container>
    </section>
  );
}
