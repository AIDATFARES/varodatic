import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Varodatic | Watch IPTV in Spain with No Extra VPN – 4K Ready';
const description =
  'Varodatic 4K IPTV with a built-in VPN for Spain: no extra app, no second bill, no setup. Watch football and 50,000+ channels on any device. Free trial!';
const path = '/no-vpn-needed/';

export const metadata = buildMetadata({ title, description, path });

const benefits = [
  { icon: 'shield', title: 'VPN already built in', text: 'The protection runs inside the service itself, so there is nothing extra to install, configure or keep updated on your [devices](/devices/).' },
  { icon: 'coins', title: 'No second subscription', text: 'You do not pay for a separate VPN on top of your plan. Everything is included in every [Varodatic plan](/pricing/).' },
  { icon: 'devices', title: 'Works on every screen', text: 'Smart TVs, Fire TV Sticks, MAG boxes, phones and computers all use the same login, with no VPN app needed on any of them.' },
  { icon: 'spark', title: 'Simpler setup', text: 'Install the player, enter your login and watch. The [setup guides](/installation/) are the same as anywhere else, with no extra VPN step.' },
];

const faq = [
  { q: 'Do I need a VPN to watch Varodatic in Spain?', a: 'No. Varodatic already includes a built-in VPN, so viewers living in Spain can watch without installing or paying for a separate VPN service.' },
  { q: 'Do I have to set anything up for the built-in VPN?', a: 'No. It is part of the service and works automatically once you log in with the details we send you. Just follow the [setup guide for your device](/installation/).' },
  { q: 'I already use a VPN. Should I keep it on?', a: 'It is not needed for Varodatic. An extra VPN adds another step between you and the stream and can reduce speed, so for the smoothest picture try watching with it switched off. Our [freezing and buffering guide](/blog/stop-iptv-freezing/) explains why.' },
  { q: 'Does the built-in VPN cost extra?', a: 'No. It is included in every plan, from 3 to 12 months and from 1 to 4 screens. Prices are on the [pricing page](/pricing/).' },
  { q: 'Does it work on Smart TVs and MAG boxes too?', a: 'Yes. Because it is built into the service rather than installed on the device, it covers Smart TVs, Fire TV, Android TV, Apple TV, MAG boxes, phones and computers alike.' },
  { q: 'Can I test it before paying?', a: 'Yes. Request a [free trial](/free-trial/) and watch on your own TV and internet connection in Spain before choosing a plan.' },
];

export default function NoVpnPage() {
  const crumbs = [{ name: 'No VPN needed', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(faq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Built-in VPN · Spain"
        title="No VPN needed in Spain: Varodatic has one built in"
        lead="Living in Spain? You do not need to buy, install or switch on a separate VPN to watch Varodatic. The service already includes a built-in VPN, so you simply log in and enjoy 50,000+ live channels and 200,000+ films and series in up to 4K on any [supported device](/devices/)."
      >
        <div className="btn-row">
          <Link href="/free-trial/" className="btn btn--primary">Try it free in Spain <Icon name="arrow" /></Link>
          <WhatsAppButton message="Hello Varodatic, I live in Spain and want to know more about the built-in VPN." variant="outline">Ask on WhatsApp</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="vpn-benefits">
        <div className="container">
          <SectionHead eyebrow="Included in every plan" title="Why viewers in Spain skip the extra VPN" id="vpn-benefits">
            Many people in Spain have been told they need a separate VPN app to watch IPTV smoothly. With Varodatic that step is already taken care of inside the service.
          </SectionHead>
          <CardGrid items={benefits} cols={4} />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="vpn-how">
        <div className="container split split--top">
          <div className="prose">
            <h2 id="vpn-how">How it works for you</h2>
            <p>
              A typical VPN is an extra app that sits between your device and the internet. It needs its own subscription, has to be installed on every screen, must be switched on before you watch and often slows the picture down. On many Smart TVs and MAG boxes it cannot be installed at all.
            </p>
            <p>
              Varodatic removes that whole layer for viewers in Spain. The VPN is built into the service, so your television, stick or phone connects exactly as it would to any other app. There is no extra login, no setting to remember and no separate bill.
            </p>
            <h2>What you still need</h2>
            <p>
              Only the basics: a stable internet connection, a <Link href="/devices/">supported device</Link> and the login we send you on WhatsApp. For the best result, use a cable or strong Wi-Fi at the television, as explained in our <Link href="/blog/iptv-spain/">guide to IPTV in Spain</Link>.
            </p>
          </div>
          <ol className="mini-steps">
            <li><span className="mini-steps__n" aria-hidden="true">1</span><div><h3>Choose a plan or a free trial</h3><p>Pick 3, 6 or 12 months and up to 4 screens, from €35.</p></div></li>
            <li><span className="mini-steps__n" aria-hidden="true">2</span><div><h3>Install your player</h3><p>Follow the guide for your device. No VPN app to add.</p></div></li>
            <li><span className="mini-steps__n" aria-hidden="true">3</span><div><h3>Log in and watch</h3><p>The built-in VPN works automatically in the background.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="vpn-faq">
        <div className="container faq-center">
          <SectionHead center eyebrow="FAQ" title="Built-in VPN: your questions" id="vpn-faq" />
          <FaqAccordion items={faq} />
        </div>
      </section>

      <CtaBand
        title="Watch in Spain without a separate VPN"
        text="Start with a [free trial](/free-trial/) or choose your plan now. The built-in VPN is included either way."
        primary={{ href: '/pricing/', label: 'View plans from €35' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
