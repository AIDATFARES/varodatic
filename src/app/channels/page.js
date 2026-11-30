import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import ScreenGallery from '@/components/ScreenGallery';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { categories, categoryTabs } from '@/data/content';
import { serviceStats } from '@/lib/stats';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Varodatic | IPTV Channels List – 50,000+ Live TV Spain & Europe';
const description =
  'Varodatic lista IPTV España: 50,000+ live channels from Spain, the UK, France, Italy, Germany & more, plus 200,000+ VOD in 4K and a full EPG. Try it free.';
const path = '/channels/';

export const metadata = buildMetadata({ title, description, path });

export default function ChannelsPage() {
  const crumbs = [{ name: 'Channels', path }];
  const groups = categoryTabs.filter((t) => t.id !== 'all').map((t) => ({ ...t, items: categories.filter((c) => c.tab === t.id) }));
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Channels & library"
        title="50,000+ live channels and 200,000+ films and series"
        lead="Varodatic sorts its line-up by theme and by country, which keeps live sport, news, kids’ channels and world TV a few clicks away. Everything is included in every [plan](/pricing/), in 4K or Full HD, alongside the programme guide."
      />

      <section className="section section--tight" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface & 4K feeds" title="The line-up, captured from a real player" id="gallery-title">
            Every image comes from a player app logged in to the service: Spanish league and European cup football, Spain’s national and regional channels, international news and the on-demand film shelves. Filter by type and open any capture full size.
          </SectionHead>
          <ul className="stat-tiles">
            {serviceStats().map((s) => (
              <li key={s.label}><strong>{s.value}</strong> <span>{s.label}</span></li>
            ))}
          </ul>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Ready to watch these channels on your own screen?</p>
              <p>Pick a <Link href="/pricing/">plan</Link>, or check first that your <Link href="/devices/">device</Link> is supported.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">View the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="groups-title">
        <div className="container">
          <SectionHead eyebrow="How it is organised" title="Five content families under one login" id="groups-title">
            Channel names and bundles shift over time, so instead of a list that would age fast, this is how the line-up is organised. Looking for one specific channel? [Ask us](/contact/) or search for it during a [free trial](/free-trial/).
          </SectionHead>
          <div className="channel-groups">
            {groups.map((g) => (
              <Reveal key={g.id} className="channel-group">
                <h3 className="channel-group__title">{g.label}</h3>
                <ul>
                  {g.items.map((c) => (
                    <li key={c.id} className={`bento__card bento__card--${c.tone} bento__card--static`}>
                      <div className="bento__head">
                        <span className="bento__icon"><Icon name={c.icon} /></span>
                        <h4 className="bento__title">{c.title}</h4>
                      </div>
                      <p>{c.text}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="quality-title">
        <div className="container split">
          <Reveal className="split__media">
            <div className="media-frame media-frame--tilt">
              <Image src="/images/art/varo-pitch-closeup.webp" alt="Close-up of a football at a player’s feet on a sunlit pitch, the kind of live sport Varodatic streams in 4K" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </Reveal>
          <div>
            <SectionHead eyebrow="Picture & guide" title="Picture quality, guide and uptime" id="quality-title" />
            <ul className="check-list check-list--big">
              <li><Icon name="check" /> <span><strong>4K and Full HD.</strong> A large share of channels and titles run in 4K, the rest in Full HD. Your line and your device set the upper limit, as the <Link href="/blog/stop-iptv-freezing/">freezing and buffering guide</Link> explains.</span></li>
              <li><Icon name="check" /> <span><strong>A programme guide that keeps up.</strong> Now-and-next for each channel in apps with EPG support. If listings disappear, try the <Link href="/support/troubleshooting/#empty-guide">guide fixes</Link>.</span></li>
              <li><Icon name="check" /> <span><strong>99.9% server uptime.</strong> The servers are sized for packed match nights and big live events. If a single channel acts up, the <Link href="/support/troubleshooting/">troubleshooting page</Link> lists what to check.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Make sure your favourite channel is there"
        text="Ask us before ordering, or find it yourself during a [free trial](/free-trial/)."
        primary={{ href: '/pricing/', label: 'View Varodatic plans' }}
        whatsappMessage={whatsappMessages.channels}
        whatsappLabel="Ask about a channel"
      />
    </>
  );
}
