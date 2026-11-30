import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups } from '@/data/devices';
import { guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Varodatic | IPTV Setup Guides for Spain & Europe';
const description =
  'Varodatic setup guides for viewers in Spain and Europe: Firestick, Samsung & LG TVs, Apple TV, MAG, phones and PCs, with Xtream, M3U and portal steps and help.';
const path = '/installation/';

export const metadata = buildMetadata({ title, description, path });

export default function InstallationIndex() {
  const crumbs = [{ name: 'Setup guides', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Setup guides"
        title="Install Varodatic on the screen you use"
        lead="Pick your device and follow its guide, from adding a player to starting the first channel. Most setups take only a few minutes. If your screen looks different from the steps, the Varodatic team helps on WhatsApp around the clock, and the [help centre](/support/) covers common errors."
      />

      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = guides.filter((gd) => gd.device.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((gd, i) => (
                    <Reveal key={gd.slug} delay={(i % 4) * 0.05}>
                      <Link href={`/installation/${gd.slug}/`} className="device-card">
                        <div className="icon-badge"><Icon name={gd.device.icon} /></div>
                        <h3>{gd.device.name}</h3>
                        <p>{gd.steps.length} steps · {gd.device.store ? gd.device.store : 'Portal login, no app required'}</p>
                        <span className="text-link">Read the guide <Icon name="arrow" /></span>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Before you start" title="Have these three things ready" />
          <div className="grid grid--3">
            <div className="card">
              <div className="icon-badge"><Icon name="doc" /></div>
              <h3>Your login</h3>
              <p>Sent the moment your plan or trial starts: an <Link href="/support/getting-started/#what-you-receive">Xtream Codes login or an M3U link</Link>, or a MAG portal address.</p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="wifi" /></div>
              <h3>A steady connection</h3>
              <p>
                Allow about 10 Mbps per Full HD screen and 25 Mbps or more for 4K. An Ethernet cable is steadier than Wi-Fi, as the <Link href="/blog/stop-iptv-freezing/">freezing and buffering guide</Link> explains.
              </p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="play" /></div>
              <h3>A player app</h3>
              <p>When you <Link href="/order/">order</Link> or request a <Link href="/free-trial/">free trial</Link>, we name a player that fits your device.</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Want someone to walk you through it?"
        text="Send your device model through the [contact page](/contact/) and someone from the Varodatic team will guide you screen by screen."
        primary={{ href: '/pricing/', label: 'View the plans' }}
        whatsappMessage={whatsappMessages.support}
        whatsappLabel="Get help with setup"
      />
    </>
  );
}
