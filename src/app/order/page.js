import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Varodatic | Order IPTV in Spain & Europe: Plan & Screens';
const description =
  'Varodatic order form for Spain and Europe: pick 3, 6 or 12 months, 1 to 4 screens and your device, then confirm on WhatsApp. Every plan has 4K, EPG and support.';
const path = '/order/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Pricing', path: '/pricing/' },
    { name: 'Order', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Order"
        title="Order a Varodatic plan"
        lead="Select your plan, screens and device, and Varodatic turns your choices into a WhatsApp message ready to send. A team member then confirms the total, payment and activation in the chat. Comparing first? See [every price](/pricing/) or read the [refund policy](/refund-policy/)."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}
