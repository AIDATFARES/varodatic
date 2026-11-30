import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { PackPicker, ProfitCalculator } from '@/components/ResellerTools';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { resellerFaq } from '@/data/faq';
import { formatMoney } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Varodatic | IPTV Reseller Panel in Europe: Credits from €399';
const description =
  'Varodatic reseller program for Spain and Europe: credit packs from €399, a personal panel and your own prices. Resell 50,000+ channels in 4K with 24/7 backing.';
const path = '/reseller/';

export const metadata = buildMetadata({ title, description, path });

const panelFeatures = [
  { icon: 'users', title: 'Create client lines', text: 'Set up a client in a few clicks, pick the length and screen count, then hand over the login.' },
  { icon: 'clock', title: 'Extend ahead of time', text: 'Top up lines before they expire so clients never lose a match or an episode.' },
  { icon: 'doc', title: 'Every login format', text: 'Issue Xtream Codes, an M3U playlist or a MAG portal, whichever each client’s device needs.' },
  { icon: 'coins', title: 'Live credit balance', text: 'Check the credits you have left and what a new line will cost before creating it.' },
  { icon: 'gift', title: 'Test lines', text: 'Give prospects a short test before they commit, the same way Varodatic does for its own viewers.' },
  { icon: 'chat', title: 'Backed by our team', text: 'Message the Varodatic team on WhatsApp at any hour for anything the panel cannot do.' },
];

const creditTable = [
  { months: 3, label: '3 months' },
  { months: 6, label: '6 months' },
  { months: 12, label: '12 months' },
];

const startSteps = [
  { title: 'Ask for a demo', text: 'Watch the panel in action and get your questions answered before spending anything.' },
  { title: 'Pick a credit pack', text: 'Choose a package below and send the request over WhatsApp.' },
  { title: 'Receive panel access', text: 'Once payment is confirmed, your reseller login arrives in the chat.' },
  { title: 'Create your first line', text: 'Open a client line, share the details and send your client to the free setup guides.' },
];

export default function ResellerPage() {
  const crumbs = [{ name: 'Reseller program', path }];
  const packs = resellerConfig.packages;
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(resellerFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Reseller program"
        title="Become a Varodatic reseller"
        lead="As a Varodatic reseller you get your own panel and a balance of credits. You create client lines, extend them and decide what to charge. Your clients receive the same 50,000+ channels, 4K streams and [setup guides](/installation/) as our direct viewers, under your brand."
      >
        <div className="btn-row">
          <a href="#packs" className="btn btn--primary">See credit packages <Icon name="arrow" /></a>
          <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="How credits turn into client lines" id="how-title">
            {resellerConfig.creditMeaning}. Credits come off your balance when you create or extend a line, so you know your cost before each sale.
          </SectionHead>
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Credits used per client line">
            <table className="compare-table">
              <caption>Credits needed per client line</caption>
              <thead>
                <tr>
                  <th scope="col">Line length</th>
                  <th scope="col">1 screen</th>
                  <th scope="col">2 screens</th>
                  <th scope="col">3 screens</th>
                  <th scope="col">4 screens</th>
                </tr>
              </thead>
              <tbody>
                {creditTable.map((r) => (
                  <tr key={r.months}>
                    <th scope="row">{r.label}</th>
                    {[1, 2, 3, 4].map((n) => <td key={n}>{r.months * n} credits</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section--alt" id="packs" aria-labelledby="packs-title">
        <div className="container">
          <SectionHead eyebrow="Credit packages" title="Pick your starting balance" id="packs-title">
            Larger packs bring the cost per credit down. Each pack is confirmed and paid inside the WhatsApp chat.
          </SectionHead>
          <PackPicker />
          <div className="table-wrap" tabIndex={0} role="region" aria-label="All reseller credit packages" style={{ marginTop: 32 }}>
            <table className="compare-table">
              <caption>All credit packages</caption>
              <thead>
                <tr>
                  <th scope="col">Package</th>
                  <th scope="col">Price</th>
                  <th scope="col">Per credit</th>
                  <th scope="col">Order</th>
                </tr>
              </thead>
              <tbody>
                {packs.map((p) => (
                  <tr key={p.credits}>
                    <th scope="row">{p.credits} credits</th>
                    <td>{formatMoney(p.price)}</td>
                    <td>{formatMoney(Math.round((p.price / p.credits) * 100) / 100)}</td>
                    <td>
                      <a className="text-link" href={whatsappUrl(whatsappMessages.reseller(p.credits, formatMoney(p.price)))} target="_blank" rel="noopener noreferrer">
                        Buy on WhatsApp<span className="sr-only">: {p.credits} credits (opens in a new tab)</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" id="calculator" aria-labelledby="calc-title">
        <div className="container">
          <SectionHead eyebrow="Profit calculator" title="Work out your margin" id="calc-title">
            Type in how many single-screen clients you expect and the monthly price you plan to charge. Results update as you type.
          </SectionHead>
          <ProfitCalculator />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="panel-title">
        <div className="container">
          <SectionHead eyebrow="Your panel" title="What you can do in the panel" id="panel-title" />
          <div className="grid grid--3">
            {panelFeatures.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.05}>
                <div className="card card--hover">
                  <div className="icon-badge"><Icon name={f.icon} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="start-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="Demo to first client in four steps" id="start-title" />
          <ol className="mini-steps mini-steps--row">
            {startSteps.map((s, i) => (
              <li key={s.title}>
                <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="muted" style={{ marginTop: 28 }}>
            Your clients have free access to the public <Link href="/installation/">setup guides</Link> and the <Link href="/support/">help centre</Link>. Buying just for your own home? The <Link href="/pricing/">standard plans</Link> are a better fit.
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="rfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="Reseller FAQ" title="Questions from resellers" id="rfaq-title" />
          <FaqAccordion items={resellerFaq} />
        </div>
      </section>

      <CtaBand
        title="Start your Varodatic reseller business"
        text="Request a demo or order your first credit pack on WhatsApp. Someone replies at any hour."
        primary={{ href: '#packs', label: 'Pick a credit package' }}
        whatsappMessage={whatsappMessages.reseller()}
        whatsappLabel="Message the reseller team"
      />
    </>
  );
}
