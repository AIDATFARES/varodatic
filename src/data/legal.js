import { site, facts } from '@/config/site';

/**
 * Legal pages, drafted to match how this website really works: no customer
 * accounts, no tracking cookies, no payments on the site, and forms that only
 * prepare a WhatsApp message. Bracketed placeholders mark details the operator
 * still has to supply. Have the text reviewed, ideally by a lawyer; while
 * `legalReviewed` is false each page shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-11-30';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“Varodatic”, “we”, “us”)` : 'Varodatic (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what} — to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'Varodatic | Terms of Service: Orders, Screens & Fair Use',
    metaDescription: 'Varodatic terms of service in plain English: how orders and activation work, screen limits, household use, refunds and support, set out before you subscribe.',
    description: 'The rules that apply when you use this website or buy a Varodatic plan.',
    sections: [
      { h: '1. Scope', p: [`These terms cover every visit to ${domain} and every subscription supplied by ${operator}. Placing an order means you accept them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What we provide', p: ['Varodatic supplies access to a television service streamed over the internet. Once an order is confirmed, we send login details that you enter into a compatible player app made by a third party. We do not build, sell or control those apps.', 'The channel line-up and on-demand catalogue change over time. If a particular channel is important to you, ask [the team](/contact/) before paying or request a [free trial](/free-trial/).'] },
      { h: '3. Ordering and payment', p: ['Orders are placed by messaging us on WhatsApp, directly or through the [pricing page](/pricing/) and [order form](/order/), which only prepare that message. This website never takes a payment.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team sets out the available payment methods in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Each plan allows a set number of screens to stream simultaneously. The player may be installed on extra devices, but only that number can play at once.', 'A login is for one household. Sharing it beyond your home, reselling it or publishing it is not allowed, and lines used that way may be suspended. Resale is permitted only through the official [reseller program](/reseller/).'] },
      { h: '5. Acceptable use', p: ['You agree not to use the service unlawfully, not to interfere with it, not to record or redistribute streams and not to get around its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests follow our [Refund Policy](/refund-policy/).'] },
      { h: '7. Service availability', p: ['We put real effort into keeping the service stable, but viewing also depends on things we do not control, including your internet connection, your device and third-party apps. Uninterrupted access cannot be promised.'] },
      { h: '8. Copyright', p: ['We respect the rights of content owners. Our [DMCA & Copyright Policy](/dmca/) explains how to raise a concern.'] },
      { h: '9. Limitation of liability', p: ['As far as the law allows, Varodatic is not liable for indirect or consequential losses linked to use of the service. Nothing here reduces your statutory consumer rights.'] },
      { h: '10. Updates to these terms', p: ['These terms may be revised. The date at the top of this page identifies the version in force.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Questions about these terms? Reach us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'Varodatic | Privacy Policy: What We Collect and Why',
    metaDescription: 'Varodatic privacy policy: no accounts, no tracking cookies, forms that only open WhatsApp, the few subscription details we keep and how to use your data rights.',
    description: 'What this website and the Varodatic team collect, the reasons for it and the choices you have.',
    sections: [
      { h: '1. Who controls your data', p: [`This policy describes how ${operator} handles personal data when you visit ${domain} or get in touch. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the website collects', p: ['There are no customer accounts on this website, and nothing typed into its forms is stored. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms run in your browser and open WhatsApp with a ready-made message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may handle routine technical data, such as IP address, browser type and pages viewed, in order to serve the site securely.'] },
      { h: '3. Cookies and browser storage', p: ['No advertising or analytics cookies are used. The site keeps one session flag in your browser so the WhatsApp tip stays closed after you dismiss it. Should this change, we will update this policy and request consent where required.'] },
      { h: '4. WhatsApp conversations', p: ['When you write to us on WhatsApp we see your number, profile name and messages, and use them to answer, process your order and give support. WhatsApp is run by WhatsApp LLC / Meta, whose own privacy policy governs message handling.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is needed: your contact number, your plan, its start and end dates and, for MAG boxes, the device MAC address.'] },
      { h: '6. Retention', p: ['Subscription and support records are held only as long as the service and our legal duties require, then deleted.'] },
      { h: '7. Sharing', p: ['Personal data is never sold. It is passed only to providers required to operate the service, or where the law demands it.'] },
      { h: '8. Your rights', p: [`To see, correct or erase your data, contact us on [WhatsApp](/contact/)${emailLine}. Local law may give you further rights.`] },
      { h: '9. Changes', p: ['This policy may be updated. The “last updated” date above marks the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'Varodatic | Refund Policy: 5-Day Technical Guarantee',
    metaDescription: 'Varodatic refund policy: report a technical fault within 5 days of purchase and, if support cannot fix it, ask for your money back. Every condition explained.',
    description: 'When a Varodatic subscription can be refunded and how to ask for it.',
    sections: [
      { h: '1. Before you buy', p: ['Read the [setup guide](/installation/) for your device and ask the team about compatibility or specific channels before paying. A [free trial](/free-trial/) is available on request and prevents most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If we cannot fix it in that time, you may ask for a refund.` : 'The team confirms the refund period in writing when you order.', 'To ask for a refund, message us on [WhatsApp](/contact/) with your order details and a short description of the problem.'] },
      { h: '3. When refunds do not apply', p: ['Refunds cover faults on our side that support cannot resolve. They normally do not apply when the cause is a connection slower than recommended, a device unable to run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Give us a chance to fix it', p: ['Most issues, such as [login errors](/support/troubleshooting/#login-error), player choice or [buffering](/blog/stop-iptv-freezing/), are solved quickly. Please let the team help before a refund is processed.'] },
      { h: '5. How refunds are paid', p: ['Approved refunds go back through the original payment method wherever possible. Timing depends on that method.'] },
      { h: '6. Statutory rights', p: ['This policy does not affect your rights under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'Varodatic | DMCA & Copyright Policy: Notices & Responses',
    metaDescription: 'Varodatic DMCA and copyright policy: how rights holders send a notice, what it must include, how counter-notices are handled and what happens to repeat infringers.',
    description: 'How rights holders can raise a copyright concern with Varodatic, and how counter-notices work.',
    sections: [
      { h: '1. Our position', p: ['Varodatic respects the rights of content owners and expects its customers to do the same. Every copyright notice is reviewed and valid ones are acted on, which may mean removing or disabling access to the material in question.'] },
      { h: '2. Sending a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. A notice should contain:`], list: ['A physical or electronic signature of the rights holder or a person authorised to act for them', 'Identification of the copyrighted work said to be infringed', 'A description of the material or channel concerned, detailed enough for us to find it', 'Your full name, postal address, telephone number and email address', 'A statement that you believe in good faith the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the information is accurate and that you are authorised to act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you believe material was taken down by mistake, you may send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringers', p: ['Subscriptions belonging to users who repeatedly infringe copyright may be suspended or ended.'] },
      { h: '5. Trademarks', p: ['Names of devices, apps and channels on this website belong to their owners and appear only to describe [compatibility](/devices/). Mentioning them does not imply endorsement.'] },
    ],
  },
};
