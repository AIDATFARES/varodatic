'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { screenFilters, screens, screenSize } from '@/data/content';

const SPEED = 42; // px per second
const SLOW = 12; // px per second while hovered

/**
 * Player showcase as a continuously moving strip: filter chips, captioned cards
 * that loop endlessly (duplicated set), slow down on hover, pause on touch, focus,
 * lightbox or when off-screen, a pause/play button and arrows. Respects reduced motion.
 * Each card opens a full-size lightbox (arrows, arrow keys and Esc).
 */
export default function ScreenGallery() {
  const [filter, setFilter] = useState('all');
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const dialogRef = useRef(null);
  const trackRef = useRef(null);
  const state = useRef({ hover: false, hold: 0, focus: false, visible: true, reduce: false });

  const items = filter === 'all' ? screens : screens.filter((s) => s.cat === filter);
  const count = items.length;
  const current = items[index] || items[0];
  const [w, h] = screenSize(current.image);
  const go = useCallback((dir) => setIndex((i) => (i + dir + count) % count), [count]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // Auto-scroll loop.
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    const s = state.current;
    s.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(([e]) => { s.visible = e.isIntersecting; }, { threshold: 0.1 });
    io.observe(el);
    let raf; let last = performance.now(); let carry = 0;
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const half = el.scrollWidth / 2;
      const stopped = paused || open || s.reduce || !s.visible || s.focus || now < s.hold;
      if (!stopped && half > el.clientWidth) {
        carry += (s.hover ? SLOW : SPEED) * dt;
        const step = Math.floor(carry);
        if (step >= 1) {
          carry -= step;
          let next = el.scrollLeft + step;
          if (next >= half) next -= half;
          el.scrollLeft = next;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [paused, open, filter]);

  const nudge = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector('li');
    const step = card ? card.getBoundingClientRect().width + 16 : 320;
    state.current.hold = performance.now() + 2500;
    const half = el.scrollWidth / 2;
    let target = el.scrollLeft + dir * step;
    if (target < 0) { el.scrollLeft += half; target += half; }
    if (target >= half) { el.scrollLeft -= half; target -= half; }
    el.scrollTo({ left: target, behavior: 'smooth' });
  };

  const hold = () => { state.current.hold = performance.now() + 3500; };

  const card = (s, i, clone) => {
    const [sw, sh] = screenSize(s.image);
    return (
      <li key={`${clone ? 'c' : 'o'}-${s.id}`} aria-hidden={clone || undefined} inert={clone || undefined}>
        <button
          type="button"
          className="vd-strip__card"
          onClick={() => { setIndex(i); setOpen(true); }}
          aria-label={clone ? undefined : `Open full-size preview: ${s.title}`}
          tabIndex={clone ? -1 : undefined}
        >
          <span className="vd-strip__media">
            <Image src={s.image} alt={clone ? '' : `Varodatic player screenshot: ${s.title}`} width={sw} height={sh} sizes="(max-width: 600px) 80vw, 360px" loading="lazy" unoptimized />
            <span className="vd-strip__tag">{s.tag}</span>
          </span>
          <span className="vd-strip__body">
            <span className="vd-strip__title">{s.title}</span>
            <span className="vd-strip__text">{s.text}</span>
            <span className="vd-strip__meta">
              <span className="vd-strip__real"><Icon name="check" /> Real player screenshot</span>
              <span className="vd-strip__open" aria-hidden="true">Click to preview →</span>
            </span>
          </span>
        </button>
      </li>
    );
  };

  return (
    <div className="vd-strip">
      <div className="vd-strip__bar">
        <div className="vd-wall__filters" role="group" aria-label="Filter screenshots">
          {screenFilters.map((f) => {
            const n = f.id === 'all' ? screens.length : screens.filter((s) => s.cat === f.id).length;
            return (
              <button
                key={f.id}
                type="button"
                className={`chip${filter === f.id ? ' chip--active' : ''}`}
                aria-pressed={filter === f.id}
                onClick={() => { setFilter(f.id); setIndex(0); if (trackRef.current) trackRef.current.scrollLeft = 0; }}
              >
                {f.label} <span className="chip__count">{n}</span>
              </button>
            );
          })}
        </div>
        <div className="vd-strip__controls">
          <button type="button" className="round-btn" onClick={() => setPaused((v) => !v)} aria-pressed={paused} aria-label={paused ? 'Play the screenshot strip' : 'Pause the screenshot strip'}>
            <Icon name={paused ? 'play' : 'pause'} />
          </button>
          <button type="button" className="round-btn" onClick={() => nudge(-1)} aria-label="Previous screenshots"><Icon name="arrow" style={{ transform: 'rotate(180deg)' }} /></button>
          <button type="button" className="round-btn" onClick={() => nudge(1)} aria-label="Next screenshots"><Icon name="arrow" /></button>
        </div>
      </div>

      <div
        className="vd-strip__viewport"
        ref={trackRef}
        onMouseEnter={() => { state.current.hover = true; }}
        onMouseLeave={() => { state.current.hover = false; }}
        onTouchStart={hold}
        onWheel={hold}
        onFocus={() => { state.current.focus = true; }}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) state.current.focus = false; }}
      >
        <ul className="vd-strip__track" key={filter}>
          {items.map((s, i) => card(s, i, false))}
          {items.map((s, i) => card(s, i, true))}
        </ul>
      </div>
      <p className="vd-wall__note">The strip moves on its own and slows down when you point at it. Tap any capture to open it full size, then use the arrows or your keyboard to browse.</p>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={current ? current.title : 'Screenshot preview'}
        onClose={() => setOpen(false)}
        onClick={(e) => { if (e.target === dialogRef.current) setOpen(false); }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}
      >
        {open && current && (
          <figure className="lightbox__inner">
            <Image src={current.image} alt={`Varodatic player screenshot: ${current.title}`} width={w} height={h} unoptimized />
            <figcaption><strong>{current.title}</strong> — {current.text} <span className="lightbox__count">{index + 1} / {count}</span></figcaption>
            <button type="button" className="lightbox__close" onClick={() => setOpen(false)} aria-label="Close preview"><Icon name="close" /></button>
            {count > 1 && (
              <>
                <button type="button" className="lightbox__arrow lightbox__arrow--prev" onClick={() => go(-1)} aria-label="Previous screenshot"><Icon name="arrow" style={{ transform: 'rotate(180deg)' }} /></button>
                <button type="button" className="lightbox__arrow lightbox__arrow--next" onClick={() => go(1)} aria-label="Next screenshot"><Icon name="arrow" /></button>
              </>
            )}
          </figure>
        )}
      </dialog>
    </div>
  );
}
