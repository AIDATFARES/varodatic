import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { getGuide, guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, howToLd, plainText, webPageLd } from '@/lib/jsonld';

/** Per-device meta descriptions (unique per guide). */
const guideMeta = {
  firestick: 'Varodatic on Firestick & Fire TV: add a player from the Amazon Appstore, enter your login and stream 50,000+ live channels in up to 4K. Simple steps, 24/7 WhatsApp help.',
  'android-tv': 'Varodatic on Android TV & Google TV: grab a player from Google Play, sign in and watch live channels plus 200,000+ films and series on the big screen within minutes.',
  'samsung-tv': 'Varodatic on a Samsung Smart TV with no extra box: pick a player in Samsung Apps, link your playlist and stream in 4K with the full programme guide (EPG) built in.',
  'lg-tv': 'Varodatic on an LG Smart TV: install a webOS player from the Content Store, connect your playlist and watch sport, news and cinema without a box. Fixes included.',
  'apple-tv': 'Varodatic on Apple TV: get a tvOS player, log in with the Siri Remote and enjoy live channels and 4K films from the sofa. Clear steps plus fixes for common errors.',
  mag: 'Varodatic on a MAG box: send the MAC address, type the portal URL, reboot and the channels load with the programme guide. Error fixes and 24/7 WhatsApp help included.',
  iphone: 'Varodatic on iPhone & iPad: install a player, log in and take live TV and whole series with you, then AirPlay them to the TV at home. Set up in a few minutes.',
  android: 'Varodatic on Android phones & tablets: download a Google Play player, sign in and watch live TV and films anywhere, or cast them to your television in one tap.',
  windows: 'Varodatic on a Windows PC: watch live TV and 4K films through a Microsoft Store player or VLC with your M3U link. Quick setup steps and fixes for frequent errors.',
  mac: 'Varodatic on Mac: make your MacBook or iMac a TV with a native player or VLC, opening 50,000+ live channels and 200,000+ films and series. Easy-to-follow steps.',
};

const guideTitle = (name) => {
  const long = `Varodatic | How to Install IPTV on ${name} – Easy Guide`;
  const mid = `Varodatic | How to Install IPTV on ${name}`;
  return long.length <= 65 ? long : mid.length <= 65 ? mid : `Varodatic | Install IPTV on ${name}`;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) return {};
  return buildMetadata({
    title: guideTitle(g.device.seoName || g.device.name),
    description: guideMeta[g.device.slug] || `Varodatic setup guide for ${g.device.seoName || g.device.name}: install a player, enter your login and start watching, with 24/7 WhatsApp support.`,
    path: `/installation/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) notFound();
  const path = `/installation/${g.slug}/`;
  const crumbs = [
    { name: 'Setup guides', path: '/installation/' },
    { name: g.device.name, path },
  ];
  const related = g.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ path, name: g.title, description: plainText(g.intro) }),
          breadcrumbLd(crumbs),
          howToLd(g),
          faqLd(g.faq),
        )}
      />
      <PageHero breadcrumbs={crumbs} eyebrow="Setup guide" title={g.title} lead={g.intro}>
        <div className="btn-row">
          <a href="#steps" className="btn btn--primary">Jump to the steps</a>
          <WhatsAppButton message={whatsappMessages.installation(g.device.name)} variant="outline">
            Get help on WhatsApp
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container guide-layout">
          <div>
            <div className="guide-section">
              <h2>Before you begin</h2>
              <ul className="req-list">
                {g.requirements.map((r) => (
                  <li key={r}><Icon name="check" /> {r}</li>
                ))}
              </ul>
            </div>

            <div className="guide-section" id="steps">
              <h2>Installing Varodatic on {g.device.short}</h2>
              <ol className="step-list">
                {g.steps.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p><RichText text={s.body} /></p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="guide-section">
              <h2>Common {g.device.short} problems and fixes</h2>
              <div className="grid" style={{ gap: 14 }}>
                {g.troubleshooting.map((t) => (
                  <div key={t.q} className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{t.q}</h3>
                    <p><RichText text={t.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-section">
              <h2>{g.device.short} questions</h2>
              <FaqAccordion items={g.faq} defaultOpen={-1} />
            </div>
          </div>

          <aside className="guide-aside" aria-label="Guide navigation">
            <div className="card">
              <p className="heading-style guide-aside__title">Need a hand?</p>
              <p style={{ marginBottom: 16 }}>Send your device model and a photo of your screen, or look through the <Link href="/support/">help centre</Link>.</p>
              <WhatsAppButton message={whatsappMessages.installation(g.device.name)} block size="sm">
                Chat on WhatsApp
              </WhatsAppButton>
            </div>
            {related.length > 0 && (
              <div className="card">
                <p className="heading-style guide-aside__title">Related guides</p>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/installation/${r.slug}/`}>{r.device.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card">
              <p className="heading-style guide-aside__title">Useful pages</p>
              <ul>
                <li><Link href="/devices/">Supported devices</Link></li>
                <li><Link href="/pricing/">Pricing</Link></li>
                <li><Link href="/faq/">FAQ</Link></li>
                <li><Link href="/support/getting-started/#what-you-receive">Login formats explained</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Ready to watch on ${g.device.short}?`}
        text="Choose a [Varodatic plan](/pricing/) or [ask for a free trial](/free-trial/). Your login lands in WhatsApp as soon as the line is active."
        whatsappMessage={whatsappMessages.installation(g.device.name)}
        whatsappLabel="Message the team"
      />
    </>
  );
}
