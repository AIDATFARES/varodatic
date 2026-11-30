import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import { TrialForm } from '@/components/Forms';
import { JsonLd, PageHero } from '@/components/ui';
import { trialFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Varodatic | Free IPTV Trial Spain – Test 4K Before You Pay';
const description =
  'Varodatic 4K IPTV free trial: test 50,000+ channels & 200,000+ VOD in Spain & Europe on your own TV before paying. No card needed, just WhatsApp.';
const path = '/free-trial/';

export const metadata = buildMetadata({ title, description, path });

const how = [
  { icon: 'doc', title: 'Complete a quick form', text: 'Your device, your player and the channels you want to test. About a minute of your time.' },
  { icon: 'whatsapp', title: 'Press send', text: 'The form opens WhatsApp with your answers pre-filled. You just tap send.' },
  { icon: 'play', title: 'Watch, then decide', text: 'We reply with trial access. See the picture on your own screen and your own connection.' },
];

export default function FreeTrialPage() {
  const crumbs = [{ name: 'Free trial', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(trialFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Free trial"
        title="Try Varodatic free on your own TV"
        lead="The test that counts takes place at home: your TV, your broadband and the channels you really watch. Varodatic gives a free trial on request, with no card and no catch. Pick a [plan](/pricing/) afterwards only if you are happy."
      />
      <section className="section">
        <div className="container trial-layout">
          <TrialForm />
          <aside className="trial-aside" aria-label="How the free trial works">
            <h2 className="heading-style trial-aside__title">How it works</h2>
            <ol className="mini-steps">
              {how.map((h, i) => (
                <li key={h.title}>
                  <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="card card--quiet">
              <p><Icon name="info" width="18" height="18" style={{ display: 'inline', verticalAlign: '-3px' }} /> Get more from your trial: skim the <Link href="/blog/pick-iptv-plan/">plan guide</Link> and the <Link href="/installation/">setup guide</Link> for your device first.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="tfaq-title">
        <div className="container faq-split">
          <div className="section-head">
            <span className="eyebrow">Trial FAQ</span>
            <h2 id="tfaq-title">Trial questions</h2>
            <p>Something else? <Link href="/contact/">Message the team</Link> at any time.</p>
          </div>
          <FaqAccordion items={trialFaq} />
        </div>
      </section>
    </>
  );
}
