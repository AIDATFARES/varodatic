/**
 * Varodatic pricing: every price shown on the website is read from this file.
 *
 * - `price: null` shows "Price on request" and the CTA opens WhatsApp for that exact plan.
 * - `enabled: false` hides a duration everywhere (cards, table, order form).
 * - `compareAtPrice` is only rendered when it is a real previous price AND greater than `price`.
 * - "Save X% vs N-month plan" is CALCULATED against the shortest enabled plan of the same device count — never typed in.
 * - `badges` are optional labels; keep them truthful.
 *
 * Prices in EUR, set by the owner for Varodatic (30 Nov 2026):
 * 1 device: 3 months €35, 6 months €50, 12 months €65.
 * 2 devices = 2 × the 1-device price − 10%; 3 devices = 3 × − 12%; 4 devices = 4 × − 15%.
 * `compareAtPrice` is the undiscounted multiple, so the saving shown is real.
 * 1-month and 24-month plans are disabled (owner playbook).
 */

export const pricingConfig = {
  currency: 'EUR',
  currencySymbol: '€',
  deviceOptions: [1, 2, 3, 4],
  defaultDevices: 1,

  durations: [
    { id: '1-month', months: 1, label: '1 Month', enabled: false },
    { id: '3-months', months: 3, label: '3 Months', enabled: true },
    { id: '6-months', months: 6, label: '6 Months', enabled: true },
    { id: '12-months', months: 12, label: '12 Months', enabled: true },
    { id: '24-months', months: 24, label: '24 Months', enabled: false },
  ],

  /** prices[devices][durationId] */
  prices: {
    1: {
      '1-month': { price: null, compareAtPrice: null }, // disabled
      '3-months': { price: 35.00, compareAtPrice: null },
      '6-months': { price: 50.00, compareAtPrice: null },
      '12-months': { price: 65.00, compareAtPrice: null },
      '24-months': { price: null, compareAtPrice: null }, // disabled
    },
    2: {
      '1-month': { price: null, compareAtPrice: null }, // disabled
      '3-months': { price: 63.00, compareAtPrice: 70.00 }, // 2 x EUR 35 = EUR 70, minus 10%
      '6-months': { price: 90.00, compareAtPrice: 100.00 }, // 2 x EUR 50 = EUR 100, minus 10%
      '12-months': { price: 117.00, compareAtPrice: 130.00 }, // 2 x EUR 65 = EUR 130, minus 10%
      '24-months': { price: null, compareAtPrice: null }, // disabled
    },
    3: {
      '1-month': { price: null, compareAtPrice: null }, // disabled
      '3-months': { price: 92.40, compareAtPrice: 105.00 }, // 3 x EUR 35 = EUR 105, minus 12%
      '6-months': { price: 132.00, compareAtPrice: 150.00 }, // 3 x EUR 50 = EUR 150, minus 12%
      '12-months': { price: 171.60, compareAtPrice: 195.00 }, // 3 x EUR 65 = EUR 195, minus 12%
      '24-months': { price: null, compareAtPrice: null }, // disabled
    },
    4: {
      '1-month': { price: null, compareAtPrice: null }, // disabled
      '3-months': { price: 119.00, compareAtPrice: 140.00 }, // 4 x EUR 35 = EUR 140, minus 15%
      '6-months': { price: 170.00, compareAtPrice: 200.00 }, // 4 x EUR 50 = EUR 200, minus 15%
      '12-months': { price: 221.00, compareAtPrice: 260.00 }, // 4 x EUR 65 = EUR 260, minus 15%
      '24-months': { price: null, compareAtPrice: null }, // disabled
    },
  },

  /** Visual highlight. Set to a duration id, or null for none. */
  highlightedDuration: '12-months',
  badges: {
    '12-months': 'Recommended',
  },

  /**
   * Features included in every plan. Items with `requires` only show when that
   * fact in config/site.js is confirmed true.
   */
  features: [
    { text: '50,000+ live channels sourced worldwide' },
    { text: '200,000+ films and series on demand', requires: 'vodCount' },
    { text: 'Streams in 4K Ultra HD and Full HD', requires: 'maxQuality' },
    { text: 'Programme guide (EPG) with now and next', requires: 'epgAvailable' },
    { text: 'Login by Xtream Codes, M3U playlist or MAG portal' },
    { text: 'Works on Smart TVs, Fire TV, MAG, phones, tablets and computers' },
    { text: 'WhatsApp help from real people, 24/7', requires: 'supportHours' },
    { text: 'Catch-up on selected channels', requires: 'catchUpAvailable' },
  ],
};

/**
 * Comparison table rows. `fact` rows read from config/site.js facts;
 * `null` renders as "Confirm with support".
 */
export const comparisonRows = [
  { id: 'duration', label: 'Subscription length', value: (d) => d.label },
  { id: 'connections', label: 'Screens streaming together', value: (_d, devices) => `${devices}` },
  { id: 'quality', label: 'Video quality', fact: 'maxQuality' },
  { id: 'epg', label: 'TV guide (EPG)', fact: 'epgAvailable' },
  { id: 'login', label: 'Xtream Codes & M3U access', value: () => true },
  { id: 'devices', label: 'Supported devices', value: () => 'Smart TVs, Fire TV, MAG, phones, PC & Mac' },
  { id: 'guides', label: 'Step-by-step guide per device', value: () => true },
  { id: 'support', label: 'WhatsApp support', fact: 'supportHours' },
];

/**
 * Reseller credit packages (owner playbook).
 * 1 credit = 1 month of service for one client connection.
 */
export const resellerConfig = {
  enabled: true,
  creditMeaning: '1 credit = 1 month of service for one client connection',
  packages: [
    { credits: 120, price: 399 },
    { credits: 240, price: 799 },
    { credits: 360, price: 1199 },
    { credits: 480, price: 1599 },
    { credits: 600, price: 1999 },
  ],
};
