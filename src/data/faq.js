export const faqCategories = [
  {
    id: 'basics',
    title: 'Varodatic in a nutshell',
    items: [
      { q: 'What is Varodatic?', a: 'Varodatic is an IPTV service: television delivered over your broadband rather than through a cable socket or a dish. Live channels and an on-demand catalogue of films and series play inside a player app on your TV, streaming stick, phone or computer. One login opens all of it, and every common device has its own [setup guide](/installation/).' },
      { q: 'What do I get with a subscription?', a: 'Every plan includes 50,000+ live channels and 200,000+ movies and series, organised by country and genre, streamed in 4K and Full HD, with an electronic programme guide. The [channels page](/channels/) explains how everything is arranged.' },
      { q: 'Will I need a dish, an aerial or a cable box?', a: 'None of those. Varodatic works purely over your internet connection. You only need a [compatible device](/devices/), a player app and the login details we send.' },
      { q: 'Can I try it for free?', a: 'Yes. Fill in the [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can see how it performs on your own TV and broadband before paying.' },
      { q: 'Do I need a VPN to watch in Spain?', a: 'No. Varodatic includes a built-in VPN, so viewers in Spain do not need to install or pay for a separate VPN app. Read more on the [no VPN needed page](/no-vpn-needed/).' },
      { q: 'Which countries is Varodatic made for?', a: 'It is set up first for homes in Spain and across Europe, including Portugal, France, Italy, Germany, the UK, Ireland and the Benelux, with channels gathered from every part of the world. Our [IPTV in Spain guide](/blog/iptv-spain/) covers local details. Living somewhere else? [Ask the team](/contact/) before ordering.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can a plan run?', a: 'Plans last 3, 6 or 12 months, and each can cover 1, 2, 3 or 4 screens at once. Prices are in euros, from €35. Totals and the matching monthly cost are all on the [pricing page](/pricing/).' },
      { q: 'What does “screen” mean here?', a: 'A screen is a single device playing at a given moment. Install the app on as many devices as you like; the plan simply caps how many stream simultaneously.' },
      { q: 'Is a multi-screen plan cheaper?', a: 'It is. Compared with separate single-screen plans of the same length, two screens cost 10% less, three screens 12% less and four screens 15% less, which makes sharing within a household easier on the budget.' },
      { q: 'Can I add a screen or extend my plan later?', a: 'Usually, yes. [Message the team](/contact/) with your current plan and they will explain how to add a screen or extend the subscription.' },
      { q: 'Will my plan renew by itself?', a: 'No. Card details are never stored on this website, so nothing renews automatically. Renewal happens only when you ask for it on WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices can I use?', a: 'Amazon Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows computers and Macs. Each one has its own entry on the [devices page](/devices/).' },
      { q: 'Which player app is best?', a: 'That depends on your hardware. When you order, the team recommends a player that is currently reliable on your model, and the [help article on login formats](/support/getting-started/#what-you-receive) explains what each kind of app needs.' },
      { q: 'Does it work away from home?', a: 'Yes. Your login works on any internet connection, in another room or another city, provided you stay within the screen count of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Setup and login',
    items: [
      { q: 'How will my login arrive?', a: 'Once the order is confirmed, the team sends Xtream Codes details, an M3U playlist link or a MAG portal address in your WhatsApp conversation. The [help article on login formats](/support/getting-started/#what-you-receive) compares them.' },
      { q: 'Is installation complicated?', a: 'Not really. Install a player, type in your details and wait for the first load to complete. Most [setup guides](/installation/) take a few minutes, and the team can guide you live if you would rather not do it alone.' },
      { q: 'Is there a programme guide?', a: 'Yes. The EPG is part of every plan and appears in apps that support it, showing what is on now and next. If it stays blank, try the [empty-guide fixes](/support/troubleshooting/#empty-guide).' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your selection from the [pricing page or order form](/order/). The team tells you which payment options are available and activates your line in the same WhatsApp chat. This website never takes a payment.' },
      { q: 'What if it does not work on my setup?', a: 'If a technical fault stops you from watching and the team cannot fix it within 5 days of purchase, you can ask for a refund. The full terms are in the [refund policy](/refund-policy/).' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How fast should my internet be?', a: 'Allow roughly 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A cable to the router beats Wi-Fi for stability. The [freezing and buffering guide](/blog/stop-iptv-freezing/) goes through every check in order.' },
      { q: 'A single channel will not play. Now what?', a: 'Try two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). The [troubleshooting page](/support/troubleshooting/) lists more fixes.' },
      { q: 'What hours is support available?', a: 'All hours. Real people reply to WhatsApp messages 24/7 about installation, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[3],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[3].items[0],
  faqCategories[5].items[0],
  faqCategories[4].items[1],
  faqCategories[1].items[4],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Does the trial cost anything?', a: 'No. Testing Varodatic is free and no card details are requested. The team sends your trial access on WhatsApp.' },
  { q: 'What should I test during the trial?', a: 'Live channels, the programme guide and picture quality on your own device and line. List the channels that matter most to you in the form, and read our [plan guide](/blog/pick-iptv-plan/) for a full test checklist.' },
  { q: 'What happens when the trial ends?', a: 'Nothing is billed. If you liked it, pick a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I run the trial on a MAG box?', a: 'Yes. Select “MAG portal” in the form, then send the MAC address from the sticker under the box when the team answers.' },
];

export const resellerFaq = [
  { q: 'What is one credit worth?', a: 'One credit equals one month of service for one client connection. A 12-month single-screen line uses 12 credits; a 3-month two-screen line uses 6.' },
  { q: 'Who sets the price my clients pay?', a: 'You. Choose prices that suit your market and use the [profit calculator](/reseller/#calculator) to estimate your margin.' },
  { q: 'How do I get into the panel?', a: 'Pick a credit package and send the request on WhatsApp. When payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see the panel before I buy?', a: 'Yes. Ask for a demo on WhatsApp and the team will show you how lines are created and extended.' },
  { q: 'Who supports my clients?', a: 'You are your clients’ first point of contact. Varodatic backs you, the reseller, on WhatsApp 24/7, and your clients can use the free public [setup guides](/installation/).' },
];
