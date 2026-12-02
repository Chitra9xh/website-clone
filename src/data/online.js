const help = 'https://help.shopify.com/';
const dev = 'https://shopify.dev/';
const apps = 'https://apps.shopify.com/';

export const onlineContent = {
  eyebrow: '03 / YOUR ONLINE STORE',
  title: 'Online',
  lead: {
    title: 'Your whole store edited in one view',
    description: 'Design your entire store in Canvas, zoom into any detail, and work with Sidekick to turn ideas into a fully custom design.',
    link: { label: 'Read help doc', href: 'https://help.shopify.com/en/manual/online-store/themes/canvas' },
    media: {
      src: 'https://cdn.shopify.com/b/shopify-brochure2-assets/414323aca349ca0f308872671271c00d.png?width=1600',
      alt: 'Shopify reference image showing the Cocotte Kitchen storefront editor with a Sidekick design prompt over the store preview.',
      width: 1600,
      height: 900,
      aspectRatio: '16 / 9',
      provenance: 'Official Shopify Editions Fall ’26 image link 70; CDN source exposes a 320px rendition. Displayed in a 16:9 editorial frame.',
      fit: 'contain',
    },
  },
  storefront: {
    title: 'A smarter storefront agent',
    description: 'Shoppers can get personalized recommendations, start checkout from the chat, and easily reach staff with Shopify Inbox.',
    link: { label: 'Read help doc', href: 'https://apps.shopify.com/inbox' },
    metric: 'Customers signed-in with Shop convert up to 1.5x higher in Shopify Inbox chats',
    media: {
      src: 'https://cdn.shopify.com/b/shopify-brochure2-assets/b12149cd000eea9546d0443077ea614b.png?width=1600',
      alt: 'Shopify reference image showing a shopper chatting with the Cocotte storefront to find and compare products and begin checkout.',
      width: 1600,
      height: 900,
      aspectRatio: '16 / 9',
      provenance: 'Official Shopify Editions Fall ’26 image link 73; image URL returned by the reference page. Displayed in a 16:9 editorial frame.',
      fit: 'contain',
    },
  },
  identityUpdates: [
    {
      id: 'store-management',
      title: 'Manage your themes, update your domain, and launch your store from the redesigned online store page.',
      description: 'The online store page brings core storefront management tasks into a redesigned admin surface.',
      link: { label: 'Read help doc', href: 'https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/setup-prepare-for-launch' },
    },
    {
      id: 'shop-sign-in-any-store',
      title: 'Businesses not on Shopify can add Shop sign-in to any store.',
      description: 'New and returning customers can use Shop sign-in to get personalized experiences.',
      link: { label: 'Read dev docs', href: 'https://shopify.dev/docs/api/shop/guides/use-cases/external-login-page' },
    },
    {
      id: 'shop-sign-in-forms',
      title: 'Connect Shop sign-in to your lead capture form using Shopify Forms or Klaviyo.',
      description: 'Identify verified customers earlier in their journey.',
      link: { label: 'Read dev docs', href: 'https://apps.shopify.com/shopify-forms' },
    },
    {
      id: 'first-sign-in-details',
      title: 'Coming soon, request additional information from customers after they first sign in.',
      description: 'Redirect customers to a custom form to collect additional details after their first sign-in.',
      status: 'Coming soon',
      link: { label: 'Read help doc', href: 'https://help.shopify.com/en/manual/customers/customer-accounts/customize-customer-accounts/collect-additional-customer-information' },
    },
  ],
  rollouts: {
    title: 'Clearer rollouts setup',
    description: 'Create and schedule launches, events, or experiments that include your theme, checkout configuration, catalogs, and discounts all as one rollout.',
    link: { label: 'Read help doc', href: 'https://help.shopify.com/en/manual/markets/rollouts/create-a-rollout' },
    media: {
      src: 'https://cdn.shopify.com/s/files/1/0762/1885/9705/files/U195_-_rollouts.png?v=1792690626&width=1600',
      alt: 'Shopify reference image showing a scheduled BFCM rollout with changes to the online store, catalog, discount, and checkout.',
      width: 1600,
      height: 900,
      aspectRatio: '16 / 9',
      provenance: 'Official Shopify Editions Fall ’26 image link 82; CDN source URL exposed by the reference page. Displayed in a 16:9 editorial frame.',
      fit: 'contain',
    },
  },
  updates: [
    {
      id: 'rollouts-channels',
      title: 'Launch scheduled changes or A/B tests for elements of your store across headless builds, Shopify POS, Google Shopping, and the Shop app.',
      description: 'Extend coordinated rollouts across more of the channels where customers shop.',
      link: { label: 'Read help doc', href: 'https://help.shopify.com/en/manual/markets/rollouts/reach-and-external-channels' },
    },
    {
      id: 'rollouts-discounts',
      title: 'Roll out discounts for launches, events, or A/B tests alongside coordinated changes to your theme and checkout.',
      description: 'Coordinate discount changes with the rest of a scheduled launch.',
      link: { label: 'Read help doc', href: 'https://help.shopify.com/en/manual/markets/rollouts/rollout-types' },
    },
    {
      id: 'rollouts-catalogs',
      title: 'Schedule changes to prices and product publishing as catalogs.',
      description: 'Roll changes out across markets, then roll them back automatically when the promotion ends.',
      link: { label: 'Read help doc', href: 'https://help.shopify.com/en/manual/markets/customizations/catalogs' },
    },
    {
      id: 'simgym-goals',
      title: 'Set a shopping goal for your next SimGym simulation.',
      description: 'Get actionable recommendations with a clear visual of where to apply them on your store.',
      link: { label: 'Read help doc', href: 'https://help.shopify.com/en/manual/online-store/simgym' },
    },
    {
      id: 'predictive-search',
      title: 'Shoppers searching on your store get better suggestions while they’re typing.',
      description: 'Add-to-carts from search have improved by 8%.',
      link: { label: 'Read help doc', href: 'https://help.shopify.com/en/manual/online-store/storefront-search/predictive-search' },
    },
    {
      id: 'rtl-languages',
      title: 'Launch your online store in Arabic, Hebrew, or Urdu.',
      description: 'Reach over 600 million people who read these right-to-left languages.',
      link: { label: 'Read help doc', href: 'https://help.shopify.com/en/manual/international/languages/requirements' },
    },
    {
      id: 'translated-versions',
      title: 'Every edit to your store stays current across translated versions with Shopify Translate & Adapt.',
      description: 'Keep translated storefront content in sync with edits to the original.',
      link: { label: 'Get app', href: 'https://help.shopify.com/en/manual/international/languages/translate-adapt-app/automatic-translation' },
    },
    {
      id: 'algolia-b2b',
      title: 'Show B2B customers search results with only products from their catalog at the price they’ve negotiated using the Algolia app.',
      description: 'Keep B2B search results aligned with each customer’s catalog and negotiated pricing.',
      link: { label: 'Get app', href: 'https://apps.shopify.com/algolia-search' },
    },
    {
      id: 'vendor-csv',
      title: 'See vendor details in every row of your CSV exports of B2B catalogs.',
      description: 'Filter by vendor to update pricing faster.',
      link: { label: 'Read help doc', href: 'https://help.shopify.com/en/manual/b2b/catalogs/creating-catalogs' },
    },
    {
      id: 'shop-cart-sync',
      title: 'Browsers with Shop accounts get their carts synced from your store across devices and visits.',
      description: 'Customers can pick up where they left off and keep shopping.',
      link: { label: 'Read help doc', href: 'https://help.shopify.com/en/manual/online-sales-channels/shop/customer-experience' },
    },
  ],
};
