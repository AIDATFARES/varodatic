import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing, { PlanFinder } from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice } from '@/lib/pricing';
import { serviceStats } from '@/lib/stats';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'Varodatic | IPTV Spain & Europe – 50K Channels, 200K VOD, 4K';
const description =
  'Varodatic IPTV España: LaLiga, Champions League, films & series in 4K. 50,000+ channels, 200,000+ VOD, VPN included. Start your free trial in 5 minutes.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: framed player on the left, copy on the right */}
      <section className="vd-hero" aria-labelledby="hero-title">
        <div className="container vd-hero__grid">
          <div className="vd-hero__copy hero-enter">
            <Link href="/no-vpn-needed/" className="vd-hero__promo">
              <Icon name="shield" /> <span><strong>Built-in VPN</strong> · no VPN needed in Spain</span> <Icon name="arrow" />
            </Link>
            <p className="vd-hero__pill">
              <b>4K</b> 50,000+ channels · 200,000+ VOD
            </p>
            <h1 id="hero-title">
              <span className="notranslate" translate="no"><span className="gradient-text">Varodatic</span> – </span>The Premier IPTV Provider for Spain and Europe
            </h1>
            <p className="lead">
              Premium IPTV for homes in Spain and right across Europe: one subscription opens <Link href="/channels/">50,000+ live channels</Link> from around the globe and 200,000+ movies and series, streamed in up to 4K from servers holding 99.9% uptime. Keep the <Link href="/devices/">TV, stick or phone you already use</Link> and let our <Link href="/installation/">step-by-step setup guides</Link> get you watching.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                Explore subscription plans <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Get a free trial
                </WhatsAppButton>
              )}
            </div>
            <ul className="vd-hero__points">
              <li><Icon name="spark" /> Up to 4K</li>
              <li><Icon name="screens" /> Up to 4 screens</li>
              <li><Icon name="chat" /> 24/7 WhatsApp</li>
            </ul>
          </div>

          <div className="vd-hero__stage">
            <span className="vd-hero__halo" aria-hidden="true" />
            <div className="hero__screen">
              <Image
                src="/images/screens/varo-sport-europe-night.webp"
                alt="Varodatic player showing a European club football replay, with football categories on the left and the channel list beside the live picture"
                width={1920}
                height={950}
                sizes="(max-width: 980px) 100vw, 620px"
                priority
                unoptimized
              />
            </div>
            <span className="vd-hero__float vd-hero__float--a" aria-hidden="true">
              <Icon name="tv" /> {facts.channelCount.toLocaleString('en-US')}+ channels
            </span>
            <span className="vd-hero__float vd-hero__float--b" aria-hidden="true">
              <Icon name="spark" /> {lowestMonthly ? `From ${lowestMonthly}/mo` : 'Up to 4 screens'}
            </span>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section section--alt" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="Three steps between you and the first channel" id="how-title">
            Forget dishes, engineers and rented decoders. All it takes is a [compatible device](/devices/) and a broadband connection.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Plans */}
      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="Plans & prices" title="Same full service, three plan lengths" id="plans-title" center>
            Whichever plan you pick, you get the whole [channel list](/channels/), the on-demand library, 4K and Full HD streams, the programme guide and [round-the-clock support](/support/). The longer the plan, the less each month costs.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Player screenshot showcase */}
      <section className="section section--alt" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface & 4K feeds" title="What the Varodatic player actually looks like" id="gallery-title">
            Unedited captures taken inside a player app: Spanish and European football, Spain’s national channels in every quality, rolling news, motorsport and the on-demand film library. Every one of them comes with a single [Varodatic plan](/pricing/), and the [channels page](/channels/) shows how the line-up is arranged.
          </SectionHead>
          <ul className="stat-tiles">
            {serviceStats().map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Ready to watch these channels on your own screen?</p>
              <p>Compare the <Link href="/pricing/">plans</Link>, make sure your <Link href="/devices/">device</Link> is supported, or ask us to check a channel you follow.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">View the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Devices */}
      <section className="section" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Works on the screens already in your home" id="devices-title">
            Varodatic runs on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers, each with a dedicated setup guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">Every supported device <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* Content sections */}
      <section className="section section--alt" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What’s on" title="Live channels and on-demand, sorted by what you love" id="cats-title">
            Sport, cinema, news, children’s TV and world channels each sit in their own area, so the match or the next episode is only a few presses of the remote away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Plan builder */}
      <section className="section" id="build" aria-labelledby="build-title">
        <div className="container">
          <div className="build-intro">
            <Reveal>
              <div className="media-frame media-frame--tilt">
                <Image
                  src="/images/art/varo-screening-room.webp"
                  alt="Rows of red cinema seats in a darkened screening room, the feeling Varodatic brings to the living room"
                  width={1200}
                  height={800}
                  sizes="(max-width: 900px) 100vw, 560px"
                />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">Plan builder</span>
              <h2 id="build-title">Size the plan to your household</h2>
              <p className="lead">
                Two, three or four screens mean the big game can run in the lounge, a box set in the bedroom and cartoons on a tablet, all from one Varodatic account. Build your plan below and send it with one tap.
              </p>
              <ul className="check-list">
                <li><Icon name="check" /> <span>Multi-screen plans are cheaper: 10% off for two screens, 12% off for three and 15% off for four</span></li>
                <li><Icon name="check" /> <span>Install the app on any number of devices; screens limit only simultaneous playback</span></li>
                <li><Icon name="check" /> <span>Still weighing it up? Our <Link href="/blog/pick-iptv-plan/">plan-picking guide</Link> runs the numbers</span></li>
              </ul>
            </Reveal>
          </div>
          <PlanFinder />
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section section--tight" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">Reseller program</span>
              <h2 id="resell-title">Sell IPTV across Spain and Europe with Varodatic</h2>
              <p className="lead">
                Buy credits in bulk, create client lines from your own panel and decide your retail price. One credit covers one month on one connection, and packages begin at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Explore the reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>A personal panel</strong> to create, extend and watch over client lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> from {packs[0].credits} up to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A profit calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>Direct WhatsApp contact</strong> with the Varodatic team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ: sticky heading beside the questions */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split--home">
          <div className="section-head">
            <span className="eyebrow">FAQ</span>
            <h2 id="faq-title">Before you subscribe</h2>
            <p>Short answers to the questions that come up most. The <Link href="/faq/">complete FAQ</Link> and the <Link href="/support/">help centre</Link> go deeper.</p>
            <div className="faq-foot">
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Ask the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Practical IPTV reading, no jargon" id="blog-title">
            Long-form guides from the Varodatic team, including a complete guide to [IPTV in Spain](/blog/iptv-spain/). Every article is on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--three">
            {posts.slice(0, 3).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Tonight’s match, film or series is one message away"
        text="Choose a plan now, or [ask for a free trial](/free-trial/) and judge the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'View Varodatic plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
