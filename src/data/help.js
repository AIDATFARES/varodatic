/**
 * Help centre topics and short articles.
 * Each topic has a page (/support/<id>/); articles are anchored sections
 * (#<slug>) so search results can jump to them directly.
 * Paragraphs accept [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'Varodatic | Getting Started: Ordering, Login & First Setup',
    metaDescription: 'Varodatic getting started: pick a plan, get your Xtream, M3U or MAG login, install a player and stream 50,000+ channels in 4K on day one. 24/7 WhatsApp help.',
    intro: 'Your first day covered, from choosing a plan to playing the first channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How an order works',
        body: [
          'Choose your screens and plan length on the [pricing page](/pricing/), or fill in the [order form](/order/). Either one opens WhatsApp with your choice already typed, so all that is left is pressing send.',
          'A team member answers in the chat, confirms the price and payment options, then activates your line. Nothing is ever charged on this website.',
        ],
      },
      {
        slug: 'what-you-receive',
        title: 'Which login you receive',
        body: [
          'You get one of three login formats: an **Xtream Codes** login (server URL, username and password), an **M3U playlist link**, or a **MAG portal** address for MAG boxes.',
          'Most modern players prefer Xtream Codes because it loads channel groups, the programme guide and the on-demand library in one go. Each setup guide states which format its player expects.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'Varodatic plays inside third-party player apps. The best choice depends on your hardware, so the team names one that currently runs smoothly on your model.',
          'When it is installed, follow the [guide for your device](/installation/). The player can go on several devices; your plan decides how many stream at once.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Enter the details exactly as sent. They are case-sensitive, and a trailing space triggers an error. The first sync fetches the channel list and the guide, which may take a minute or two.',
          'After that, add your everyday channels to favourites so they appear first.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial runs',
        body: [
          'Fill in the [free trial form](/free-trial/) with your device, your player and the channels you want to test. It opens WhatsApp with everything ready to go.',
          'The team replies with trial access in the chat. It is free, and you choose a plan only if you are satisfied. Our [plan guide](/blog/pick-iptv-plan/) lists what to test.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'Varodatic | Troubleshooting: Buffering, Login & TV Guide Fixes',
    metaDescription: 'Varodatic troubleshooting: fast fixes for buffering, refused logins, a blank TV guide, one channel that will not play and apps that crash. 24/7 WhatsApp help.',
    intro: 'Fast fixes for the issues we hear about most. If none of them help, the team is on WhatsApp at any hour.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels buffer or freeze',
        body: [
          'Restart the device and the router, then try an Ethernet cable instead of Wi-Fi. Pause downloads, console updates and other streams in the house.',
          'Check you are within the screen limit of your plan: a phone or second TV left playing counts too. The [freezing and buffering guide](/blog/stop-iptv-freezing/) covers every check.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The player refuses the login',
        body: [
          'Retype the details by hand. Look out for capital letters, zero versus the letter O, and a missing “http://” or port number in the server URL.',
          'If the error persists, send a photo of it to the [team](/contact/). We can check your line and resend the details.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The programme guide is blank',
        body: [
          'Guide data frequently shows up a few minutes after the first login. Find “Update EPG” or “Refresh guide” in the player settings and run it once.',
          'Some players only load the guide with an Xtream Codes login. Using an M3U link? Ask us whether switching formats would help, then run “Update EPG” again.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'A single channel will not play',
        body: [
          'Try two or three other channels. If those play, the fault is limited to that one channel, so send us its exact name and group.',
          'If nothing plays at all, restart the player and the router and follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free up storage. On a Firestick, a full stick is usually to blame.',
          'If it keeps crashing, reinstall the player or ask the team for another app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'Varodatic | Billing Help: Renewals, Extra Screens & Refunds',
    metaDescription: 'Varodatic billing help: how renewals, extra screens and the 5-day refund window work. Plans from €35 for 1 to 4 screens, never renewed automatically.',
    intro: 'Renewals, upgrades, refunds and keeping your login private.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'Plans do not renew on their own, since this website keeps no card details. Message the team before your plan runs out and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Want an extra screen? Send your current plan details to the [team](/contact/) and we will explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Refunds',
        body: [
          'If a technical fault prevents viewing and support cannot resolve it within 5 days of purchase, you may request a refund. The conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is for your own household. Do not post it online or share it outside your home: shared lines can be suspended, and outside viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the help-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
