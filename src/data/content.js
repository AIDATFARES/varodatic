/** Marketing blocks for Varodatic. Only confirmed facts belong here. */

/**
 * "What's on" sections (homepage grid + /channels/).
 * Only the confirmed totals are published, never per-section counts.
 */
export const categoryTabs = [
  { id: 'all', label: 'All sections' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Film & series' },
  { id: 'live', label: 'News & live TV' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football from league to cup', text: 'Domestic leagues, midweek European nights and international breaks, with kick-off times already printed in the programme guide.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'North American leagues', text: 'Hockey, basketball, baseball and football on the big sports networks, plus single-game channels when several matches overlap.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sports', text: 'Qualifying, race day, boxing and MMA cards gathered in dedicated groups, frequently offered with more than one commentary language.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A cinema shelf that never closes', text: 'Recent releases, cult favourites and every genre in between, inside a 200,000+ title library with posters, ratings and plot notes.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series sorted by season', text: 'Each show is split into seasons and episodes, so binge-watching from the pilot or jumping back in mid-season takes a couple of clicks.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'Dedicated 4K corners', text: 'Ultra HD channels and titles live in their own groups, with a Full HD twin beside them for older TVs or slower lines.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News around the clock', text: 'Domestic and international news desks broadcasting all day, from the breakfast bulletin to live coverage when a story breaks.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and city stations', text: 'National networks with their local affiliates grouped by city, each line showing what is on air now and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Factual, music and lifestyle', text: 'Wildlife, history, travel, food, reality and music channels for evenings without a big fixture.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Cartoons and kids’ channels', text: 'Children’s television has its own groups, and most player apps can lock adult sections behind a PIN.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Films for the whole sofa', text: 'Animation and all-ages favourites in the on-demand library for a rainy Sunday or a sleepover night.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Television from back home', text: 'Channels from Europe, Latin America, Africa, the Middle East and Asia, so every language in the household has its own corner.' },
];

export const steps = [
  { n: 1, title: 'Pick your plan', text: 'Choose 3, 6 or 12 months and how many screens you need on the [pricing page](/pricing/). Want proof first? Ask for a [free trial](/free-trial/).', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Confirm on WhatsApp', text: 'Your choice arrives as a pre-written message. When payment is settled, your [Xtream, M3U or MAG details](/support/getting-started/#what-you-receive) come back in the same chat.', href: '/order/', cta: 'Go to the order form' },
  { n: 3, title: 'Log in and watch', text: 'Open the [guide for your device](/installation/), type in your details and the channel list loads. Stuck at any step? Support answers day and night.', href: '/installation/', cta: 'Browse setup guides' },
];

/** Genuine, consented customer reviews only. Stays empty until there are some. */
export const reviews = [];

/**
 * Real player screenshots from the owner (D:/iptv img/eroup chaneel): app title bar
 * cropped where present, political headlines and an on-screen phone number blurred,
 * upscaled to 1920px wide and served as-is. Captions describe only what is visible.
 */
export const screenFilters = [
  { id: 'all', label: 'Every capture' },
  { id: 'sport', label: 'Live sport' },
  { id: 'tv', label: 'Live TV & news' },
  { id: 'vod', label: 'Films on demand' },
];

const S = (name) => `/images/screens/${name}.webp`;

/** Pixel size of each processed screenshot (printed by scripts/process-screens.mjs). */
const SIZE = {
  'varo-sport-hoops-package': [1920, 946], 'varo-tv-uk-newsdesk': [1920, 950], 'varo-sport-paddock': [1920, 946],
  'varo-sport-cup-replay': [1920, 952], 'varo-sport-europe-night': [1920, 950], 'varo-vod-film-wall': [1920, 978],
  'varo-vod-film-shelf': [1920, 973], 'varo-vod-animation': [1920, 968], 'varo-sport-spain-league': [1920, 970],
  'varo-tv-film-premieres': [1920, 974], 'varo-tv-spain-lineup': [1920, 962], 'varo-sport-spain-live': [1920, 984],
  'varo-tv-spain-national': [1920, 972], 'varo-tv-spain-24h': [1920, 985], 'varo-tv-spain-general': [1920, 922],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** `shape` sets the crop in the masonry wall: wide (16:9), tall (4:3) or square (5:4). */
export const screens = [
  { id: 'spain-league', cat: 'sport', shape: 'wide', tag: 'Spanish football', image: S('varo-sport-spain-league'), title: 'Spanish league football, every quality', text: 'A Spanish football group listing league channels in HEVC, FHD and live-event versions, with a match in progress in the preview.' },
  { id: 'spain-national', cat: 'tv', shape: 'tall', tag: 'Spain TV', image: S('varo-tv-spain-national'), title: 'Spain’s national channels in 4K, FHD, HD and SD', text: 'The Spanish free-to-air group with each channel offered in several qualities, from 4K/UHD down to SD, and a live report in the preview.' },
  { id: 'film-wall', cat: 'vod', shape: 'square', tag: 'Films', image: S('varo-vod-film-wall'), title: 'A film library in poster view', text: 'The on-demand film catalogue laid out as posters with ratings, and Spanish-language categories such as 2026 premieres and 4K/UHD in the menu.' },
  { id: 'europe-night', cat: 'sport', shape: 'tall', tag: 'European football', image: S('varo-sport-europe-night'), title: 'European club football replays', text: 'A replay group listing dozens of European cup matches, with a night fixture playing and the score running across the top.' },
  { id: 'spain-24h', cat: 'tv', shape: 'wide', tag: 'News', image: S('varo-tv-spain-24h'), title: 'A 24-hour Spanish news channel', text: 'A rolling news channel playing live, with the current programme and the time remaining shown in the guide bar underneath.' },
  { id: 'paddock', cat: 'sport', shape: 'square', tag: 'Motorsport', image: S('varo-sport-paddock'), title: 'Formula 1 and MotoGP channels', text: 'A motorsport group with dedicated channels and their schedules, here airing a paddock interview before the race.' },
  { id: 'spain-lineup', cat: 'tv', shape: 'wide', tag: 'Spain line-up', image: S('varo-tv-spain-lineup'), title: 'A large Spanish channel group with its guide', text: 'A Spain group of regional and thematic channels, a cookery programme in the preview and the day’s timeline along the bottom.' },
  { id: 'animation', cat: 'vod', shape: 'tall', tag: 'Animation', image: S('varo-vod-animation'), title: 'Anime and animated films', text: 'An animation category in poster view, mixing anime features and family favourites, each with its year and rating.' },
  { id: 'spain-live', cat: 'sport', shape: 'square', tag: 'Live football', image: S('varo-sport-spain-live'), title: 'A live top-flight match from Spain', text: 'A Spanish sports group playing a live league match, with the score, the referee and other football channels listed beside it.' },
  { id: 'uk-newsdesk', cat: 'tv', shape: 'wide', tag: 'World news', image: S('varo-tv-uk-newsdesk'), title: 'International news channels', text: 'A news group where every channel shows the programme on air and its progress, with live news footage in the preview.' },
  { id: 'film-shelf', cat: 'vod', shape: 'square', tag: 'Films', image: S('varo-vod-film-shelf'), title: 'Another shelf of on-demand films', text: 'A second film category in the same poster layout, part of the 200,000+ title library of movies and series.' },
  { id: 'cup-replay', cat: 'sport', shape: 'wide', tag: 'Cup football', image: S('varo-sport-cup-replay'), title: 'Cup nights on replay', text: 'European cup replays numbered in order, a match under the lights with the scoreline in the top corner.' },
  { id: 'film-premieres', cat: 'tv', shape: 'tall', tag: 'Film channels', image: S('varo-tv-film-premieres'), title: 'Numbered film premiere channels', text: 'A group of film channels numbered one after another, with a drama scene playing in the preview window.' },
  { id: 'spain-general', cat: 'tv', shape: 'square', tag: 'Entertainment', image: S('varo-tv-spain-general'), title: 'Spanish general entertainment', text: 'A general Spanish channel airing a live magazine show, with its sister channels and quality versions stacked down the side.' },
  { id: 'hoops-package', cat: 'sport', shape: 'wide', tag: 'Basketball', image: S('varo-sport-hoops-package'), title: 'A basketball package, one game per channel', text: 'A basketball group giving each game its own channel, the preview showing the end-of-game card of a summer fixture.' },
];

/** Headline numbers (confirmed facts only — see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
];

export const features = [
  { icon: 'spark', title: '4K where it counts', text: 'Plenty of channels and films stream in 4K Ultra HD, with Full HD covering the rest. What you see also depends on the source, your screen and [the speed of your line](/blog/stop-iptv-freezing/).' },
  { icon: 'epg', title: 'Programme guide built in', text: 'The EPG shows inside compatible apps, so you can read the evening schedule instead of zapping channel to channel.' },
  { icon: 'devices', title: 'No new box needed', text: 'Add one player app to [hardware you already own](/devices/): a Fire TV Stick, a Smart TV, Apple TV, a MAG box, a phone, a tablet or a computer.' },
  { icon: 'doc', title: 'Xtream, M3U or MAG', text: 'Three ways to log in, depending on the app. Our [help article on login formats](/support/getting-started/#what-you-receive) tells you which one to use.' },
  { icon: 'grid', title: 'Groups that make sense', text: 'Sport, news, cinema, kids and world TV are grouped by theme and country, which keeps the [channel line-up](/channels/) quick to scan.' },
  { icon: 'screens', title: 'Up to four screens', text: 'Pick how many devices may stream at the same moment. Installs are unlimited; the [screens on your plan](/pricing/) set what plays together.' },
  { icon: 'chat', title: 'People, not scripts', text: 'Message [support](/support/) at any hour. Someone checks your actual device and app, then replies with steps written for it.' },
  { icon: 'gift', title: 'Free test run', text: 'Ask for a [free trial](/free-trial/) and see how the picture holds up on your own TV and connection before you spend a cent.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Test before buying', text: 'A [free trial](/free-trial/) lets you see Varodatic on your own screen first.' },
  { icon: 'plans', title: 'Clear totals', text: 'Every [plan](/pricing/) states its price, length and screen count up front. No contract and no add-ons.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and our team cannot solve it, the [refund policy](/refund-policy/) covers you for 5 days.' },
  { icon: 'globe', title: 'Made for Spain & Europe', text: 'Built for viewers in Spain and across Europe, carrying channels from every corner of the world.' },
];
