import { devices } from './devices';

/**
 * One setup guide per supported device. Steps stay app-neutral on purpose:
 * the Varodatic team tells each customer which login format applies
 * (Xtream Codes, M3U playlist or MAG portal) and which player currently
 * behaves best on their hardware.
 */

const loginStep = {
  title: 'Type in your Varodatic details',
  body: 'Pick the [login format](/support/getting-started/#what-you-receive) that matches what we sent you: Xtream Codes (server URL, username, password) or an M3U playlist link. Enter each field by hand. Every character is case-sensitive, and a stray space after the password is the number-one cause of a “login failed” message.',
};

const firstLoadStep = {
  title: 'Wait for the first sync, then pin favourites',
  body: 'On the first sign-in the app pulls down the full channel list and programme guide, which can take a minute or two. Once it settles, open a group, start a channel and star the ones you watch most so they sit at the top.',
};

const sharedRequirements = [
  'A live Varodatic plan or free trial, with the login details we sent on WhatsApp',
  'A steady internet connection (for a television, an Ethernet cable beats Wi-Fi)',
  'Room on the device for one player app',
];

const sharedFixes = [
  {
    q: 'The app rejects my login',
    a: 'Retype the details rather than pasting them. Watch for capital letters, zero versus the letter O, and check that the server URL starts with “http://” and finishes with its port number. Still refused? Send us a screenshot via the [contact page](/contact/).',
  },
  {
    q: 'Channels freeze or keep buffering',
    a: 'Power-cycle the device and the router, switch to a cable if you can and pause big downloads on the same network. Also check you are within the screen limit of [your plan](/pricing/). Our [freezing and buffering guide](/blog/stop-iptv-freezing/) walks through every test.',
  },
  {
    q: 'The programme guide is blank',
    a: 'Guide data sometimes needs a few minutes after the first login. If it stays empty, find “Update EPG” or “Refresh guide” in the app settings. The help centre has more [empty-guide fixes](/support/troubleshooting/#empty-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick turns nearly any television with an HDMI socket into a Varodatic screen. Add one player from the Amazon Appstore, enter your [login](/support/getting-started/#what-you-receive) a single time, and the channels are there whenever you switch on.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition set logged in to an Amazon account'],
    steps: [
      { title: 'Go to Find → Search', body: 'On the Fire TV home screen, open Find and select Search. You can also hold the microphone button and say the name of the player our team recommended.' },
      { title: 'Download the player', body: 'Open the app page, choose Get or Download and wait until the button reads Open. Not sure which player to pick? [Ask us](/contact/) first.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or shuts itself down', a: 'Open Settings → Applications → Manage Installed Applications, select the player, then Clear cache and Force stop. Reboot via Settings → My Fire TV → Restart. A nearly full stick is the usual reason, so uninstall apps you no longer open.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV televisions, Chromecast with Google TV and NVIDIA Shield all install players directly from Google Play. After you sign in, Varodatic feels like a built-in TV app, and the same details work on [Android phones](/installation/android/) too.',
    requirements: ['An Android TV or Google TV device logged in to a Google account'],
    steps: [
      { title: 'Launch Google Play', body: 'On Google TV, open the Apps tab and choose Search for apps. On older Android TV sets, start the Google Play Store from the apps row.' },
      { title: 'Add the player', body: 'Search for the player we suggested, or one named on the [getting started page](/support/getting-started/), then select Install and Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app is stuck on its splash screen', a: 'Go to Settings → Apps, pick the player and clear its cache and storage. Restart through Settings → System → Restart and log in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen, and its store offers several IPTV players. Some take your Varodatic login on the TV itself; others show a device code that you activate on the player’s website. The route for [LG televisions](/installation/lg-tv/) is very close.',
    requirements: ['A Samsung Smart TV (Tizen) online and signed in to a Samsung account'],
    steps: [
      { title: 'Open Apps in Smart Hub', body: 'Press Home on the remote, go to Apps and use the search icon to find the player our team named.' },
      { title: 'Install and open it', body: 'Choose Install, then Open. If the app displays a device ID or MAC address rather than a login screen, note it down for the next step.' },
      { title: 'Activate the set or log in', body: 'For code-based apps, visit the player’s website on a phone or laptop, enter the code and add your Varodatic M3U link or Xtream details there. Other apps accept the login directly on the TV. You can also send the code to the [Varodatic team](/contact/) so we can double-check it.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'I cannot find the player in the store', a: 'Store listings differ by country and model year. Ask us for an alternative that suits your set, or plug a [Firestick](/installation/firestick/) into a free HDMI port as a simple workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG televisions use webOS and the LG Content Store. Install a player from there and Varodatic runs on the set with no extra box. The steps mirror those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and launch the LG Content Store, labelled simply Apps on some models.' },
      { title: 'Install the player', body: 'Search for the player we recommended, choose Install and open it from the home bar when it is ready.' },
      { title: 'Register the set or sign in', body: 'If the app shows a MAC address or device key, register it on the player’s website along with your Varodatic playlist. If not, enter your login straight on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Fast-moving sport looks jerky', a: 'Turn off TruMotion (motion smoothing) in the picture settings and use an Ethernet cable where possible. The [freezing and buffering guide](/blog/stop-iptv-freezing/) explains why wired is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, Varodatic plays through an App Store player you steer with the Siri Remote, one of the neatest living-room setups around. Every other device has its own page on the [setup guides hub](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K running a current tvOS release'],
    steps: [
      { title: 'Start the App Store', body: 'From the home screen, open the App Store and go to Search.' },
      { title: 'Get the player', body: 'Locate the player we recommended, select Get and open it once the download finishes.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not launch after a tvOS update', a: 'Hold the TV button and pick Restart, or use Settings → System → Restart. If that fails, delete and reinstall the app, and [let us know](/contact/) if the issue returns.' },
    ],
  },
  mag: {
    intro:
      'MAG boxes skip apps altogether. They load Varodatic from a portal that recognises the box by its MAC address. We attach your box to your plan and send a [portal URL](/support/getting-started/#what-you-receive) to enter in its settings.',
    requirements: ['A MAG box wired to your TV and to the internet', 'The MAC address from the sticker under the box (usually beginning 00:1A:79)'],
    steps: [
      { title: 'Share the MAC address', body: 'Send the MAC address from the sticker to Varodatic [on WhatsApp](/contact/). We link it to your plan and reply with your portal URL.' },
      { title: 'Open the portal menu', body: 'On the box, go to Settings → System settings → Servers → Portals.' },
      { title: 'Enter the portal', body: 'Name Portal 1 “Varodatic”, type the portal URL exactly as sent and press OK to save.' },
      { title: 'Reboot the box', body: 'Choose Restart portal, or unplug the box for ten seconds. The Varodatic channel list loads during start-up.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” at start-up', a: 'Check the MAC address you sent against the sticker, one character at a time, look for typos in the portal URL and restart. The [login formats article](/support/getting-started/#what-you-receive) explains how portal logins work.' },
    ],
  },
  iphone: {
    intro: 'Install a player from the App Store and Varodatic travels with your iPhone or iPad: to the kitchen, the garden or a hotel abroad. At home it pairs well with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent version of iOS or iPadOS'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we recommended and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: put it on the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Center and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Playback stops on mobile data', a: 'Open Settings → Mobile Data (Cellular) and allow the player to use data. Live TV is data-hungry, so the [freezing and buffering guide](/blog/stop-iptv-freezing/) includes ways to use less.' },
    ],
  },
  android: {
    intro: 'Google Play lists plenty of IPTV players for Android phones and tablets, so Varodatic goes wherever you have a [stable connection](/blog/stop-iptv-freezing/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Install a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon while a channel plays to send it to your television.' },
    ],
    troubleshooting: [
      { q: 'The stream stops when the screen locks', a: 'Go to Settings → Apps → your player → Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows computer, use an IPTV player from the Microsoft Store or load your playlist into a media player like VLC. The [Mac guide](/installation/mac/) follows nearly the same route.',
    requirements: ['A PC running Windows 10 or Windows 11'],
    steps: [
      { title: 'Pick a player', body: 'Install the IPTV player we recommended from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as shown in the next step. In VLC, choose Media → Open Network Stream, paste your [M3U link](/support/getting-started/#what-you-receive) and press Play.' },
      loginStep,
      { title: 'Browse the line-up', body: 'In VLC, press Ctrl + L to see the full playlist. A dedicated IPTV player adds groups, favourites and the programme guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays just one channel', a: 'Open View → Playlist (Ctrl + L) to list every channel and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch Varodatic in a native player from the Mac App Store or open the playlist in VLC, the same way as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent version of macOS'],
    steps: [
      { title: 'Pick a player', body: 'Install the player we recommended from the Mac App Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your Varodatic login. In VLC, choose File → Open Network, paste your [M3U link](/support/getting-started/#what-you-receive) and click Open.' },
      loginStep,
      { title: 'Browse the line-up', body: 'In VLC, open Window → Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS refuses to open the app', a: 'Apps from outside the App Store may need approval under System Settings → Privacy & Security. Download only from the App Store or the developer’s official site, and [check with us](/contact/) if in doubt.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player should I use on ${d.short}?`,
          a: 'Players change often, so the [Varodatic team](/contact/) suggests one that is running well on your exact model today. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Does one plan cover ${d.short} and my other devices?`,
          a: 'Yes. Install the player everywhere you want it. How many devices can stream at the same time depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
