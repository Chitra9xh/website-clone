import { sectionNavigation } from './site.js';

export const heroContent = {
  edition: 'Exponential',
  title: "Shopify Editions Fall '26",
  headline: 'Everything new for non-linear growth',
  description: 'Fast-track growth with the platform trusted by shoppers, connected to the newest AI channels, and picked by businesses to get ahead.',
  updateCount: '150+ updates',
  networkMessage: 'Next-level network effects.',
  metrics: [
    { value: '1B+', label: 'products in our catalog can get discovered across AI channels' },
    { value: '400M+', label: 'shoppers with Shop Pay accounts' },
    { value: '12K+', label: 'high-risk payments prevented by Shopify Payments each minute' },
  ],
  categories: sectionNavigation.map((item, index) => ({
    ...item,
    number: String(index + 1).padStart(2, '0'),
  })),
  primaryCta: { label: 'Explore Agentic', href: '#agentic' },
  secondaryCta: { label: 'Start for free', href: 'https://admin.shopify.com/signup?itcat=editions&language=en&locale=en&signup_page=' },
};
