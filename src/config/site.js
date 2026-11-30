/**
 * Varodatic — central business details. Prices live in ./pricing.js.
 * A `null` value is unconfirmed and stays off the pages; never replace it with a guess.
 */

export const site = {
  name: 'Varodatic',
  shortName: 'Varodatic',
  /** Alternative spellings people type (structured data, Google site name). */
  alternateNames: ['Varo Datic', 'Varodatic IPTV', 'Varodatic TV', 'varodatic.net'],
  /** Date of the last real content change; used as the sitemap lastmod. */
  contentUpdated: '2026-11-30',
  /**
   * Webmaster verification codes. Paste only the value inside content="…":
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** The www host is canonical. Never mix it with the bare domain. */
  url: 'https://www.varodatic.net',
  locale: 'en',
  ogLocale: 'en_GB',
  tagline: 'IPTV for Spain and Europe: world TV, sport and cinema in up to 4K.',
  description:
    'Varodatic 4K IPTV: 50,000+ live channels and 200,000+ VOD titles for Spain and Europe, with a built-in VPN, EPG, up to 4 screens, a free trial and 24/7 WhatsApp help.',
  ogImage: '/og/varodatic-og.png',
  themeColor: '#0b0d12',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null, // add a real support inbox once one exists
  },

  social: [], // genuine profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed facts about the service. `null` = unconfirmed, so it stays hidden.
 * Never swap a null for an estimate.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // arranged on WhatsApp
  jurisdiction: null,
  builtInVpn: true, // owner-confirmed: viewers in Spain need no separate VPN
  servingRegions: ['Spain', 'Portugal', 'France', 'Italy', 'Germany', 'United Kingdom', 'Ireland', 'Netherlands', 'Belgium', 'Switzerland', 'Austria', 'Europe'],
};

/** Prefilled WhatsApp messages, one per context. */
export const whatsappMessages = {
  general: 'Hello Varodatic, I would like to know more about your IPTV service.',
  header: 'Hello Varodatic, I have a question before I subscribe.',
  support: 'Hello Varodatic, I need help getting my subscription working.',
  help: (topic) => `Hello Varodatic, I followed "${topic}" in your help centre and I am still stuck.`,
  installation: (device) => `Hello Varodatic, can you help me set up the service on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hello Varodatic, I want to order the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''}. What is the next step?`,
  planPrice: (planLabel, devices, price) =>
    `Hello Varodatic, I want to order the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''} (${price}). What is the next step?`,
  channels: 'Hello Varodatic, could you confirm whether a few channels I follow are included?',
  category: (name) => `Hello Varodatic, tell me more about the ${name} section, please.`,
  freeTrial: 'Hello Varodatic, I would like a free trial to test the picture on my device.',
  reseller: (credits, price) =>
    credits
      ? `Hello Varodatic, I would like the ${credits}-credit reseller package (${price}).`
      : 'Hello Varodatic, please send me the details of the reseller program.',
  resellerDemo: 'Hello Varodatic, can I get a look at the reseller panel before buying credits?',
  footer: 'Hello Varodatic, I have a question for your team.',
};
