import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing, { PlanFinder } from '@/components/Pricing';
import ComparisonTable from '@/components/ComparisonTable';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText, SectionHead } from '@/components/ui';
import { pricingConfig, resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { pricingFaq } from '@/data/faq';
import { promises } from '@/data/content';
import { formatMoney, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'Varodatic | IPTV Prices from €35 – Save up to 54%, Free Trial';
const description =
  'Varodatic 4K IPTV prices: 3 months €35, 6 months €50, 12 months €65. 50,000+ channels & 200,000+ VOD in Spain & Europe. Up to 4 screens. Try it free!';
const path = '/pricing/';

export const metadata = buildMetadata({ title, description, path });

export default function PricingPage() {
  const crumbs = [{ name: 'Pricing', path }];
  const from = formatMoney(lowestPlanPrice(1));
  const jump = [
    { href: '#all-plans', n: '1', label: 'Plans', sub: `From ${from}` },
    { href: '#builder', n: '2', label: 'Plan builder', sub: 'Build your own' },
    { href: '#compare', n: '3', label: 'Compare', sub: 'Side by side' },
    { href: '#trial', n: '4', label: 'Free trial', sub: 'Test it first' },
  ];

  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), serviceLd(), faqLd(pricingFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Pricing"
        title="Varodatic plans and prices in euros, for one to four screens"
        lead="Every Varodatic plan includes the full set of 50,000+ [live channels](/channels/), 200,000+ movies and series, 4K and Full HD streams, the programme guide, [setup guides for each device](/installation/) and WhatsApp support around the clock. Your only decisions are how many screens and how many months; longer plans lower the monthly cost."
      >
        <nav className="jump jump--four" aria-label="On this page">
          {jump.map((j) => (
            <a key={j.href} href={j.href} className="jump__item">
              <span className="jump__n">{j.n}</span>
              <span className="jump__label">{j.label}</span>
              <span className="jump__sub">{j.sub}</span>
            </a>
          ))}
        </nav>
      </PageHero>

      <section className="section" id="all-plans" aria-labelledby="all-title">
        <div className="container">
          <SectionHead eyebrow="All plans" title="Pick the length that suits you" id="all-title">
            Switch the screen count and all prices refresh at once. Extra screens come with a discount: 10% off for two, 12% off for three and 15% off for four, compared with separate single-screen plans.
          </SectionHead>
          <Pricing syncUrl planHeading="h3" />
        </div>
      </section>

      <section className="section section--alt" id="builder" aria-labelledby="builder-title">
        <div className="container">
          <SectionHead eyebrow="Plan builder" title="Prefer to build it one choice at a time?" id="builder-title">
            Set your screens first, then the length. The total, the cost per month and the WhatsApp message change as you click, and one tap sends us that exact plan and price.
          </SectionHead>
          <PlanFinder headingLevel="h3" />
        </div>
      </section>

      <section className="section" id="compare" aria-labelledby="compare-title">
        <div className="container">
          <SectionHead eyebrow="Comparison" title="All plans compared" id="compare-title">
            What each plan length includes with one, two, three or four [screens streaming together](/faq/#plans).
          </SectionHead>
          {pricingConfig.deviceOptions.map((n) => (
            <div key={n} style={{ marginBottom: 40 }}>
              <h3>{n} screen{n > 1 ? 's' : ''} at once</h3>
              <ComparisonTable devices={n} />
            </div>
          ))}
        </div>
      </section>

      <section className="section section--alt" id="trial" aria-labelledby="inc-title">
        <div className="container split split--top">
          <div>
            <SectionHead eyebrow="Before you pay" title="Try Varodatic free, decide afterwards" id="inc-title">
              Tell us your device and the channels you care about, and trial access arrives on WhatsApp. No card, no strings.
            </SectionHead>
            <div className="btn-row">
              <Link href="/free-trial/" className="btn btn--primary">Request a free trial <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.freeTrial} variant="outline">Chat on WhatsApp</WhatsAppButton>
            </div>
          </div>
          <div className="grid promises promises--stack">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} selfPath={path} /></p>
                </div>
              </Reveal>
            ))}
            <div className="promise promise--link">
              <Icon name="coins" />
              <div>
                <h3>Planning to sell IPTV yourself?</h3>
                <p>The <Link href="/reseller/">reseller program</Link> runs on credit packages starting at {formatMoney(resellerConfig.packages[0].price)} rather than retail plans.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="pfaq-title">
        <div className="container faq-center">
          <SectionHead center eyebrow="FAQ" title="Questions about plans and payment" id="pfaq-title">
            Looking for something else? The [full FAQ](/faq/) covers devices, setup and support as well.
          </SectionHead>
          <FaqAccordion items={pricingFaq} />
        </div>
      </section>

      <CtaBand
        title="Can’t decide between two plans?"
        text="Let us know who watches and on what, and we will suggest the plan that fits. Or begin with a [free trial](/free-trial/)."
        primary={{ href: '/order/', label: 'Go to the order form' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
