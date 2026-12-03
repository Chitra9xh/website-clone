import { Container } from '../../components/ui/Container.jsx';
import { onlineContent } from '../../data/online.js';
import './online.css';

function ResourceLink({ link }) {
  if (!link?.href) return null;
  return (
    <a className="online-resource" href={link.href} target="_blank" rel="noreferrer noopener">
      {link.label}<span aria-hidden="true">↗</span>
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}

function ReferenceMedia({ media, className = '' }) {
  return (
    <figure className={`online-media ${className}`} style={{ aspectRatio: media.aspectRatio }}>
      <img
        src={media.src}
        alt={media.alt}
        width={media.width}
        height={media.height}
        loading="lazy"
        decoding="async"
        style={{ objectFit: media.fit || 'cover' }}
        onError={(event) => {
          event.currentTarget.hidden = true;
          event.currentTarget.parentElement.classList.add('online-media--unavailable');
        }}
      />
      <figcaption className="online-media__caption">
        <span>OFFICIAL SHOPIFY REFERENCE MEDIA</span>
        <span>{media.provenance}</span>
      </figcaption>
    </figure>
  );
}

function LeadFeature() {
  const { lead } = onlineContent;
  return (
    <article className="online-lead">
      <div className="online-lead__copy">
        <p className="online-kicker">01 / STORE DESIGN</p>
        <h3>{lead.title}</h3>
        <p>{lead.description}</p>
        <ResourceLink link={lead.link} />
      </div>
      <ReferenceMedia media={lead.media} className="online-lead__media" />
    </article>
  );
}

function StorefrontFeature() {
  const { storefront } = onlineContent;
  return (
    <article className="online-storefront">
      <div className="online-storefront__copy">
        <p className="online-kicker">02 / SHOPPER EXPERIENCE</p>
        <h3>{storefront.title}</h3>
        <p>{storefront.description}</p>
        <ResourceLink link={storefront.link} />
        <p className="online-storefront__metric">{storefront.metric}</p>
      </div>
      <ReferenceMedia media={storefront.media} className="online-storefront__media" />
    </article>
  );
}

function UpdateRow({ feature, index, numbered = true }) {
  return (
    <article className="online-update">
      {numbered && <p className="online-update__index">{String(index).padStart(2, '0')}</p>}
      <div className="online-update__body">
        <h4>{feature.title}</h4>
        <p>{feature.description}</p>
        {feature.status && <span className="online-status">{feature.status}</span>}
        <ResourceLink link={feature.link} />
      </div>
    </article>
  );
}

function RolloutsFeature() {
  const { rollouts } = onlineContent;
  return (
    <article className="online-rollouts">
      <ReferenceMedia media={rollouts.media} className="online-rollouts__media" />
      <div className="online-rollouts__copy">
        <p className="online-kicker">07 / COORDINATED LAUNCHES</p>
        <h3>{rollouts.title}</h3>
        <p>{rollouts.description}</p>
        <ResourceLink link={rollouts.link} />
      </div>
    </article>
  );
}

export function OnlineSection() {
  return (
    <section id="online" className="online" data-spatial-tone="magenta" aria-labelledby="online-title">
      <Container className="online__inner">
        <header className="online__header">
          <p className="online-kicker">{onlineContent.eyebrow}</p>
          <h2 id="online-title">{onlineContent.title}<span aria-hidden="true">.</span></h2>
        </header>

        <LeadFeature />
        <StorefrontFeature />

        <div className="online__identity">
          <div className="online__group-heading">
            <p className="online-kicker">03—06 / CUSTOMER IDENTITY</p>
            <h3>Make every sign-in count.</h3>
          </div>
          <div className="online__identity-list">
            {onlineContent.identityUpdates.map((feature, index) => (
              <UpdateRow feature={feature} index={index + 3} key={feature.id} />
            ))}
          </div>
        </div>

        <RolloutsFeature />

        <div className="online__updates-heading">
          <p className="online-kicker">08—17 / MORE STOREFRONT UPDATES</p>
          <p>Coordinate launches, improve discovery, and keep every customer experience connected.</p>
        </div>
        <div className="online__updates">
          {onlineContent.updates.map((feature, index) => (
            <UpdateRow feature={feature} index={index + 8} key={feature.id} />
          ))}
        </div>

        <footer className="online__footer">
          <span>SHOPIFY EDITIONS / FALL ’26</span>
          <span>03 — ONLINE</span>
        </footer>
      </Container>
    </section>
  );
}
