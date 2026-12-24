// Oceanver Phase 2-C: approved canonical diagnosis URLs.
// Shared by sitemap and proxy; all other pages remain noindex.
export const SITEMAP_ALLOWLIST = [
  '/',
  '/bill-optimization',
  '/cellphone/diagnosis',
  '/internet/diagnosis',
  '/internet/price-hike',
  '/internet/spectrum/price-increase',
  '/internet/cox-to-spectrum',
  '/internet/att-fiber/price-increase',
  '/internet/frontier/price-increase',
  '/internet/xfinity/faq',
  '/cellphone/price-hike',
  '/cellphone/family-plan-exit-account-holder',
  '/cellphone/faq/promo-credit-not-received',
  '/internet/att/fiber/faq/att-fiber-buried-wire-installation',
  '/internet/att/fiber/faq/att-fiber-frequent-disconnections',
  '/internet/faq/after-cancel-final-bill',
  '/internet/xfinity/faq/xfinity-billing-error-appeal',
  '/internet/xfinity/faq/xfinity-equipment-not-returned',
  '/internet/xfinity/faq/xfinity-judge-line-issue',
] as const;

export const PHASE2_SECOND_BATCH_CANDIDATES = [] as const;
