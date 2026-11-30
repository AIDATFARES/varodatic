import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Varodatic | IPTV in Spain on Firestick, Smart TV, MAG & PC';
const description =
  'Varodatic works across Spain and Europe on Firestick, Samsung & LG TVs, Android TV, Apple TV, MAG, iPhone, Android, Windows and Mac, in 4K on up to 4 screens.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Devices', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Supported devices"
        title="Every device Varodatic runs on"
        lead="Varodatic plays inside player apps, so almost any recent television, streaming stick, set-top box, phone, tablet or computer can run it. Find your device, check which app store it uses and open its [setup guide](/installation/). One plan covers them all; your screen count decides how many play simultaneously."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            Your device is not listed? Anything that runs a player able to read Xtream Codes or an M3U playlist should work. <Link href="/contact/">Ask the team</Link> before ordering, or read the{' '}
            <Link href="/support/getting-started/#what-you-receive">help article on IPTV login formats</Link>.
          </p>
        </div>
      </section>
      <CtaBand
        title="Unsure which device to use?"
        text="Tell the [Varodatic team](/contact/) what is plugged into your TV and we will suggest the simplest setup. The [help article on login formats](/support/getting-started/#what-you-receive) also compares the options."
        primary={{ href: '/installation/', label: 'Browse the setup guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
