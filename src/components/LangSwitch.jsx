'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Automatic translation by the visitor's language (Google Translate website widget).
 * - First visit: if the browser/phone language is one of LANGS (not English), the page
 *   is translated automatically. The choice is remembered (localStorage).
 * - The picker lets visitors switch language or go back to English at any time.
 * - The Google script is only loaded when a non-English language is active, so
 *   English visitors get the plain, fast page.
 */
export const LANGS = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'pt', label: 'Português' },
  { code: 'fr', label: 'Français' },
  { code: 'it', label: 'Italiano' },
  { code: 'de', label: 'Deutsch' },
  { code: 'nl', label: 'Nederlands' },
];
const CODES = LANGS.map((l) => l.code);
const KEY = 'vd-lang';

function readCookieLang() {
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([a-z-]+)/i);
  return m ? m[1].toLowerCase() : 'en';
}

function setCookieLang(code) {
  const host = window.location.hostname;
  const bare = host.replace(/^www\./, '');
  const value = code === 'en' ? '' : `/en/${code}`;
  const expires = code === 'en' ? '; expires=Thu, 01 Jan 1970 00:00:00 GMT' : '; max-age=31536000';
  // Set (or clear) on the host and on the parent domain, as Google Translate reads either.
  document.cookie = `googtrans=${value}; path=/${expires}`;
  if (bare.includes('.')) document.cookie = `googtrans=${value}; path=/; domain=.${bare}${expires}`;
}

/** Keep the brand name untranslated: wrap each "Varodatic" in a notranslate span. */
function protectBrand() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (/Varodatic/.test(n.nodeValue) && !n.parentElement?.closest('.notranslate, script, style') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    const frag = document.createDocumentFragment();
    node.nodeValue.split(/(\s?Varodatic\s?)/).forEach((part) => {
      if (!part) return;
      if (part.trim() === 'Varodatic') {
        const span = document.createElement('span');
        span.className = 'notranslate';
        span.setAttribute('translate', 'no');
        span.textContent = part.replace(/\s/g, ' ');
        frag.appendChild(span);
      } else frag.appendChild(document.createTextNode(part));
    });
    node.parentNode.replaceChild(frag, node);
  }
}

function loadGoogle() {
  if (window.__vdTranslateLoaded) return;
  window.__vdTranslateLoaded = true;
  protectBrand();
  window.vdTranslateInit = () => {
    // eslint-disable-next-line no-new
    new window.google.translate.TranslateElement({ pageLanguage: 'en', includedLanguages: CODES.join(','), autoDisplay: false }, 'vd-google-translate');
  };
  const s = document.createElement('script');
  s.src = 'https://translate.google.com/translate_a/element.js?cb=vdTranslateInit';
  s.async = true;
  document.body.appendChild(s);
}

/** Small flat flags (inline SVG: emoji flags do not render on Windows). */
const FLAGS = {
  en: (
    <>
      <rect width="24" height="16" fill="#b22234" />
      {[1, 3, 5, 7, 9, 11].map((i) => <rect key={i} y={(i * 16) / 13} width="24" height={16 / 13} fill="#fff" />)}
      <rect width="10.5" height={(16 * 7) / 13} fill="#3c3b6e" />
    </>
  ),
  es: (<><rect width="24" height="16" fill="#c60b1e" /><rect y="4" width="24" height="8" fill="#ffc400" /></>),
  pt: (<><rect width="24" height="16" fill="#da291c" /><rect width="9.6" height="16" fill="#046a38" /><circle cx="9.6" cy="8" r="3" fill="#ffe900" /></>),
  fr: (<><rect width="24" height="16" fill="#fff" /><rect width="8" height="16" fill="#0055a4" /><rect x="16" width="8" height="16" fill="#ef4135" /></>),
  it: (<><rect width="24" height="16" fill="#fff" /><rect width="8" height="16" fill="#009246" /><rect x="16" width="8" height="16" fill="#ce2b37" /></>),
  de: (<><rect width="24" height="16" fill="#000" /><rect y="5.33" width="24" height="5.34" fill="#dd0000" /><rect y="10.67" width="24" height="5.33" fill="#ffce00" /></>),
  nl: (<><rect width="24" height="16" fill="#ae1c28" /><rect y="5.33" width="24" height="5.34" fill="#fff" /><rect y="10.67" width="24" height="5.33" fill="#21468b" /></>),
};

function Flag({ code }) {
  return (
    <svg className="lang-float__flag" viewBox="0 0 24 16" width="22" height="15" aria-hidden="true">
      {FLAGS[code]}
    </svg>
  );
}

/** Floating language button (bottom-left, opposite the WhatsApp button). */
export default function LangSwitch() {
  const [lang, setLang] = useState('en');
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const boxRef = useRef(null);
  const btnRef = useRef(null);

  // After client-side navigation, protect the brand name in the new page content too.
  useEffect(() => {
    if (lang === 'en') return undefined;
    const t = setTimeout(protectBrand, 50);
    return () => clearTimeout(t);
  }, [pathname, lang]);

  useEffect(() => {
    let stored = null;
    try { stored = localStorage.getItem(KEY); } catch { /* storage blocked */ }
    let current = readCookieLang();
    if (!stored) {
      // First visit: follow the visitor's device language.
      const prefs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'])
        .map((l) => String(l).slice(0, 2).toLowerCase());
      const auto = prefs.find((l) => CODES.includes(l)) || 'en';
      try { localStorage.setItem(KEY, auto); } catch { /* ignore */ }
      if (auto !== current) { setCookieLang(auto); current = auto; }
    }
    setLang(current);
    if (current !== 'en') loadGoogle();
  }, []);

  // Close on outside click or Esc.
  useEffect(() => {
    if (!open) return undefined;
    const onDoc = (e) => { if (!boxRef.current?.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); btnRef.current?.focus(); } };
    document.addEventListener('pointerdown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDoc); document.removeEventListener('keydown', onKey); };
  }, [open]);

  const choose = (code) => {
    setOpen(false);
    if (code === lang) return;
    try { localStorage.setItem(KEY, code); } catch { /* ignore */ }
    setCookieLang(code);
    window.location.reload();
  };

  return (
    <div className="lang-float notranslate" translate="no" ref={boxRef}>
      {open && (
        <ul className="lang-float__menu" id="lang-menu" role="listbox" aria-label="Choose a language">
          {LANGS.map((l) => (
            <li key={l.code} role="option" aria-selected={l.code === lang}>
              <button type="button" onClick={() => choose(l.code)} className={l.code === lang ? 'is-active' : undefined}>
                <Flag code={l.code} />
                <span>{l.label}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <button
        ref={btnRef}
        type="button"
        className="lang-float__btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="lang-menu"
        aria-label={`Language: ${LANGS.find((l) => l.code === lang)?.label}. Change language`}
        onClick={() => setOpen((v) => !v)}
      >
        <Flag code={lang} />
        <span className="lang-float__code">{lang.toUpperCase()}</span>
        <svg className="lang-float__chev" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
      </button>
    </div>
  );
}
