import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Varodatic | IPTV Features for Spain & Europe: 4K, EPG, VOD';
const description =
  'Varodatic 4K IPTV: 50,000+ channels & 200,000+ VOD in Spain & Europe, with a built-in VPN, EPG, Xtream, M3U & MAG logins and up to 4 screens.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV that is easy to navigate',
    text: 'Channels are grouped by theme and by country, and each one shows its logo next to the programme currently airing. Hop between sport, news and entertainment in a few presses and pin your favourites to the top.',
    points: ['50,000+ live channels', 'Now-and-next in the programme guide', 'Favourites and recently watched in most apps'],
    image: '/images/screens/varo-tv-spain-national.webp',
    alt: 'Varodatic player listing Spain’s national channels in 4K, FHD, HD and SD versions, with a live report in the preview',
    w: 1920,
    h: 972,
    raw: true,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ films and series on your schedule',
    text: 'Films and shows sit on their own shelves with posters and ratings. Episodes are listed season by season, and most players resume at the second you stopped.',
    points: ['Films and complete series', 'Posters, ratings and plot summaries', 'Resume where you left off in most apps'],
    image: '/images/screens/varo-vod-film-wall.webp',
    alt: 'Varodatic on-demand film library shown as a wall of posters, each marked with its rating',
    w: 1920,
    h: 978,
    raw: true,
  },
  {
    eyebrow: 'Whole-home viewing',
    title: 'One account for the TV, the laptop and the phone',
    text: 'Install the player on every device you own. Your plan decides how many play at once, so a match, a drama and a cartoon can run side by side.',
    points: ['Up to 4 screens simultaneously', 'Smart TVs, sticks, MAG boxes, phones and computers', 'A setup guide written for each device'],
    image: '/images/art/varo-projector-beam.webp',
    alt: 'A vintage film projector throwing its beam through a dark room, the cinema feel Varodatic brings to every screen',
    w: 1200,
    h: 800,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="Varodatic features, screen by screen"
        lead="Varodatic combines live channels, an on-demand catalogue, a programme guide and three login formats in a single subscription. This page shows how each piece works at home, so you know exactly what you get before comparing the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight things every Varodatic plan includes" id="all-features-title">
            All eight come with every [plan](/pricing/), regardless of length or screen count.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--tilt">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three ways to sign in" id="login-title">
            We send whichever format suits your device. The [help article on login formats](/support/getting-started/#what-you-receive) sets out the differences.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server URL, a username and a password. It pulls in channel groups, the guide and the on-demand catalogue together, which is why most current players favour it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>A single web link that almost every player can read, including <Link href="/installation/windows/">VLC on a Windows computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where it goes.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Try every feature on your own television"
        text="Ask for a [free trial](/free-trial/) or head straight to the plans."
        primary={{ href: '/pricing/', label: 'Pick my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
