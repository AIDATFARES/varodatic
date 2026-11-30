/**
 * Site navigation. An item with `children` becomes a dropdown on desktop
 * (and a plain list of links inside the mobile menu).
 */
export const mainNav = [
  { href: '/', label: 'Home' },
  { href: '/pricing/', label: 'Pricing' },
  { href: '/features/', label: 'Features' },
  { href: '/channels/', label: 'Channels' },
  { href: '/installation/', label: 'Setup Guides' },
  { href: '/reseller/', label: 'Reseller' },
  {
    label: 'Support',
    href: '/support/',
    children: [
      { href: '/support/', label: 'Help centre', text: 'Setup, login and playback answers' },
      { href: '/faq/', label: 'FAQ', text: 'Short answers before you order' },
      { href: '/devices/', label: 'Devices', text: 'Every screen Varodatic runs on' },
      { href: '/blog/', label: 'Blog', text: 'In-depth IPTV articles' },
      { href: '/contact/', label: 'Contact', text: 'Reach the team at any hour' },
    ],
  },
];

/** Extra links shown only in the mobile menu. */
export const mobileExtraNav = [
  { href: '/free-trial/', label: 'Free trial' },
  { href: '/no-vpn-needed/', label: 'No VPN needed (Spain)' },
  { href: '/about-us/', label: 'About us' },
];

export const footerNav = [
  {
    title: 'Service',
    links: [
      { href: '/pricing/', label: 'Plans and prices' },
      { href: '/free-trial/', label: 'Free trial' },
      { href: '/features/', label: 'Features' },
      { href: '/channels/', label: 'Channels' },
      { href: '/devices/', label: 'Devices' },
      { href: '/order/', label: 'Order form' },
      { href: '/no-vpn-needed/', label: 'Built-in VPN' },
    ],
  },
  {
    title: 'Setup',
    links: [
      { href: '/installation/firestick/', label: 'Firestick' },
      { href: '/installation/samsung-tv/', label: 'Samsung TV' },
      { href: '/installation/lg-tv/', label: 'LG TV' },
      { href: '/installation/apple-tv/', label: 'Apple TV' },
      { href: '/installation/mag/', label: 'MAG box' },
      { href: '/installation/', label: 'All setup guides' },
    ],
  },
  {
    title: 'Help',
    links: [
      { href: '/support/', label: 'Help centre' },
      { href: '/faq/', label: 'FAQ' },
      { href: '/blog/', label: 'Blog' },
      { href: '/contact/', label: 'Contact' },
      { href: '/reseller/', label: 'Resellers' },
      { href: '/about-us/', label: 'About Varodatic' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/terms-of-service/', label: 'Terms of Service' },
      { href: '/privacy-policy/', label: 'Privacy Policy' },
      { href: '/refund-policy/', label: 'Refund Policy' },
      { href: '/dmca/', label: 'DMCA' },
    ],
  },
];
