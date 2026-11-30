import Link from 'next/link';
import Logo from './Logo';
import WhatsAppButton from './WhatsAppButton';
import { footerNav } from '@/data/navigation';
import { whatsappMessages } from '@/config/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="footer-strip" aria-hidden="true" />
      <div className="container">
        <div className="footer-help">
          <div>
            <p className="footer-help__title">Not sure which plan fits?</p>
            <p>Tell us your device and the channels you can’t miss. Someone from the team answers on WhatsApp, day or night.</p>
          </div>
          <WhatsAppButton message={whatsappMessages.footer}>Chat on WhatsApp</WhatsAppButton>
        </div>
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>
              <Link href="/"><span className="notranslate" translate="no">Varodatic</span></Link> streams <Link href="/channels/">50,000+ live channels</Link> and 200,000+ movies and series in 4K and Full HD to the screens you already have. <Link href="/pricing/">Plans start at €35</Link>, and the <Link href="/support/">help team</Link> never logs off.
            </p>
            <ul className="footer-region" aria-label="Regions served">
              <li>Spain</li>
              <li>Portugal</li>
              <li>Europe</li>
            </ul>
          </div>
          {footerNav.map((col) => (
            <nav key={col.title} className="footer-col" aria-label={`${col.title} links`}>
              <p className="footer-col__title">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© {year} <span className="notranslate" translate="no">Varodatic</span>. All rights reserved.</p>
          <p>Names of devices, apps and channels belong to their respective owners and are used only to describe compatibility.</p>
        </div>
      </div>
    </footer>
  );
}
