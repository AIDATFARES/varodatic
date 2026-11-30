import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Varodatic | About Us: 4K IPTV for Spain & Europe';
const description =
  'Varodatic is a 4K IPTV service built for Spain and Europe: 50,000+ channels, 200,000+ movies & series, a free trial, a 5-day refund and 24/7 WhatsApp help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Nothing hidden', text: 'Prices, setup guides and [policies](/terms-of-service/) are published openly, so every detail is visible before you decide.' },
  { icon: 'devices', title: 'Use what you own', text: 'Varodatic runs on the [devices already in your home](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'A guide per device', text: 'Every [setup guide](/installation/) targets one device, so you read only the steps that match your screen.' },
  { icon: 'chat', title: 'A human on the other end', text: 'Your message goes to a team member who looks at your actual setup. Reach us through the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About Varodatic"
        lead="Varodatic (also written Varo Datic) is a [4K IPTV service](/features/) for viewers who want live TV, sport, films and series on their own terms, with no cable contract, no dish on the wall and no technical know-how required."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/art/varo-reach-map.webp" alt="Illustration of Spain, France and Germany joined by amber signal arcs, with channels arriving from every region" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What we do</h2>
            <p>
              Varodatic streams live channels and an on-demand catalogue over your home broadband, in up to 4K. Put a player on a <Link href="/devices/">device you already have</Link>, enter the login we send, and the whole line-up appears, sorted by theme and country.
            </p>
            <h2>Why we started</h2>
            <p>
              Few homes still share one television. Sport is on in the lounge, a series plays on a tablet and the headlines scroll on a phone, frequently all at once. Varodatic was built for that: <Link href="/pricing/">simple plans</Link>, a <Link href="/free-trial/">free trial</Link> before any payment, and support that never expects you to know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="Varodatic in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Four promises we keep" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Built for Spain and the rest of Europe</h2>
          <p>
            Varodatic is built first for viewers in Spain and across Europe, from Madrid, Barcelona and Valencia to Lisbon, Paris, Milan, Berlin, Amsterdam and London, carrying channels from every part of the world. Our <Link href="/blog/iptv-spain/">guide to IPTV in Spain</Link> covers the local details. After something specific? Visit the <Link href="/channels/">channels page</Link> or send us your list.
          </p>
          <h2>Opportunities for resellers</h2>
          <p>
            Independent sellers can offer Varodatic to their own clients via the <Link href="/reseller/">reseller program</Link>, using a personal panel, credit packs and their own pricing.
          </p>
          <h2>How we handle copyright</h2>
          <p>
            Varodatic publishes a <Link href="/dmca/">copyright policy</Link> and acts on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">View the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Want a word with the Varodatic team?" text="Drop us a WhatsApp message before you buy. Plenty of answers are in the [FAQ](/faq/) too." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
