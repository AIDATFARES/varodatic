import Link from 'next/link';
import { JsonLd, Notice, PageHero, RichText } from './ui';
import { formatDate } from './Sections';
import { legalPages, legalReviewed, legalUpdated } from '@/data/legal';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

export function legalMetadata(key) {
  const p = legalPages[key];
  return buildMetadata({ title: p.seoTitle, description: p.metaDescription, path: p.path });
}

/** Shared layout for the four legal pages. */
export default function LegalPage({ pageKey }) {
  const p = legalPages[pageKey];
  const crumbs = [{ name: p.title, path: p.path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path: p.path, name: p.seoTitle, description: p.metaDescription }), breadcrumbLd(crumbs))} />
      <PageHero breadcrumbs={crumbs} eyebrow="Legal" title={p.title} lead={`${p.description} Written in plain language by Varodatic.`}>
        <p className="legal-meta">Last updated: <time dateTime={legalUpdated}>{formatDate(legalUpdated)}</time></p>
      </PageHero>
      <section className="section">
        <div className="container legal-layout">
          <nav className="legal-nav" aria-label="Legal pages">
            {Object.values(legalPages).map((lp) => (
              <Link key={lp.path} href={lp.path} className={`chip${lp.path === p.path ? ' chip--active' : ''}`} aria-current={lp.path === p.path ? 'page' : undefined}>
                {lp.title}
              </Link>
            ))}
          </nav>
          <div className="prose">
            {!legalReviewed && (
              <div style={{ marginBottom: 32 }}>
                <Notice>This text is still being reviewed and may change. Details in square brackets will be filled in by the operator. Questions? <Link href="/contact/">Contact Varodatic</Link>.</Notice>
              </div>
            )}
            {p.sections.map((s) => (
              <section key={s.h}>
                <h2>{s.h}</h2>
                {s.p.map((t) => (
                  <p key={t}><RichText text={t} selfPath={p.path} /></p>
                ))}
                {s.list && (
                  <ul>
                    {s.list.map((li) => <li key={li}>{li}</li>)}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
