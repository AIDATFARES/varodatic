# Varodatic website

Website for **Varodatic**: https://www.varodatic.net/ (www is the canonical host).

- **Stack:** Next.js 16 (App Router) · React 19 · JavaScript/JSX only
- **Node:** ≥ 20.9

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run assets     # rebuild the logo, icons, favicon, share image and illustrations
```

## Where things live

| File | What it controls |
|---|---|
| `src/config/site.js` | Brand, domain, WhatsApp number, confirmed facts, prefilled WhatsApp messages, search-console verification codes |
| `src/config/pricing.js` | Every price (3/6/12 months × 1/2/3 screens), badges, reseller credit packages |
| `src/data/content.js` | Homepage sections, highlights, steps and the player screenshot wall |
| `src/data/faq.js`, `help.js`, `guides.js`, `devices.js`, `legal.js` | FAQ, support centre, setup guides, device list and legal pages |
| `src/data/posts/*.js` | Blog articles (Markdown-style, parsed by `src/lib/article.js`) |
| `src/styles/tokens.css` → `varodatic.css` | Design tokens, base, components, sections and the Varodatic brand layer |

Values left as `null` in `facts` are unconfirmed and stay hidden. Only genuine, consented reviews go in `reviews`. Set `legalReviewed = true` in `src/data/legal.js` once the policies have been checked and the bracketed placeholders filled in.

The WhatsApp number is only used inside `wa.me` links and is never printed on the page.

## Deploy (Vercel)

In Vercel → Settings → Domains: `www.varodatic.net` → Production, and `varodatic.net` → 308 redirect to `www.varodatic.net`.
