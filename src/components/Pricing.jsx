'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { pricingConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { activeDurations, formatMoney, getDiscount, getPrice, planFeatures, savingsVsShortest } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';

const screensLabel = (n) => `${n} screen${n > 1 ? 's' : ''}`;
const audience = { 1: 'Solo viewer', 2: 'Two of you', 3: 'Family', 4: 'Big household' };

/**
 * Accessible segmented control (radiogroup, arrow keys move the choice).
 * @param {{ label: string, options: {value: any, label: string, sub?: string}[], value: any, onChange: Function, name: string }} props
 */
export function Segmented({ label, options, value, onChange, name }) {
  const idx = options.findIndex((o) => o.value === value);
  const refs = useRef([]);
  const onKey = (e) => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
    const next = (idx + dir + options.length) % options.length;
    onChange(options[next].value);
    refs.current[next]?.focus();
  };
  return (
    <div className="seg" role="radiogroup" aria-label={label} onKeyDown={onKey} style={{ '--index': idx, '--count': options.length }} data-name={name}>
      <span className="seg__thumb" aria-hidden="true" />
      {options.map((o, i) => (
        <button
          key={String(o.value)}
          ref={(el) => (refs.current[i] = el)}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          tabIndex={value === o.value ? 0 : -1}
          onClick={() => onChange(o.value)}
        >
          <span className="seg__label">{o.label}</span>
          {o.sub && <span className="seg__sub">{o.sub}</span>}
        </button>
      ))}
    </div>
  );
}

function useUrlSync(enabled, devices, setDevices, duration, setDuration) {
  useEffect(() => {
    if (!enabled) return;
    const p = new URLSearchParams(window.location.search);
    const d = Number(p.get('devices'));
    const plan = p.get('plan');
    if (pricingConfig.deviceOptions.includes(d)) setDevices(d);
    if (plan && activeDurations().some((x) => x.id === plan)) setDuration?.(plan);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);
  useEffect(() => {
    if (!enabled) return;
    const url = new URL(window.location.href);
    url.searchParams.set('devices', String(devices));
    if (duration) url.searchParams.set('plan', duration);
    window.history.replaceState(null, '', url);
  }, [enabled, devices, duration]);
}

/**
 * Plan builder: choose screens and length, get one live summary card with the
 * total, the monthly equivalent and a WhatsApp button that carries the
 * exact selection and price.
 */
export function PlanFinder({ syncUrl = false, headingLevel: H = 'h3' }) {
  const durations = activeDurations();
  const highlighted = pricingConfig.highlightedDuration;
  const [devices, setDevices] = useState(pricingConfig.defaultDevices);
  const [durationId, setDurationId] = useState(durations.some((d) => d.id === highlighted) ? highlighted : durations[0]?.id);
  const [pulse, setPulse] = useState(0);
  useUrlSync(syncUrl, devices, setDevices, durationId, setDurationId);

  const duration = durations.find((d) => d.id === durationId);
  const { price } = getPrice(devices, durationId);
  const formatted = formatMoney(price);
  const discount = getDiscount(devices, durationId);
  const saving = savingsVsShortest(devices, durationId);
  const perMonth = price != null ? formatMoney(price / duration.months) : null;
  const wa = formatted ? whatsappMessages.planPrice(duration.label, devices, formatted) : whatsappMessages.plan(duration.label, devices);

  const set = (fn) => (v) => { fn(v); setPulse((n) => n + 1); };

  return (
    <div className="builder">
      <div className="builder__controls">
        <div className="builder__group">
          <p className="builder__label"><span aria-hidden="true">1</span> How many screens play together?</p>
          <Segmented
            name="screens"
            label="Screens streaming at the same time"
            value={devices}
            onChange={set(setDevices)}
            options={pricingConfig.deviceOptions.map((n) => ({ value: n, label: screensLabel(n), sub: audience[n] }))}
          />
        </div>
        <div className="builder__group">
          <p className="builder__label"><span aria-hidden="true">2</span> Choose the plan length</p>
          <Segmented
            name="duration"
            label="Plan length"
            value={durationId}
            onChange={set(setDurationId)}
            options={durations.map((d) => ({ value: d.id, label: d.label, sub: pricingConfig.badges[d.id] || (d.months === 3 ? 'Short start' : 'Six months') }))}
          />
        </div>
        <ul className="builder__includes">
          {planFeatures().slice(0, 4).map((f) => (
            <li key={f.text}><Icon name="check" /> {f.text}</li>
          ))}
        </ul>
      </div>

      <div className="builder__ticket" aria-live="polite">
        <div key={pulse} className="builder__ticket-inner">
          <span className="builder__kicker">Your Varodatic selection</span>
          <H className="builder__title">{duration.label} · {screensLabel(devices)}</H>
          <div className="builder__price">
            {discount && <s className="builder__was">{formatMoney(discount.compareAt)}</s>}
            <span className="builder__amount">{formatted ?? 'On request'}</span>
            <span className="builder__once">paid once</span>
          </div>
          {perMonth && <p className="builder__permonth">Works out at <strong>{perMonth}</strong> a month for {screensLabel(devices)}.</p>}
          <div className="builder__tags">
            {discount && <span className="tag tag--warm">{Math.round((discount.saved / discount.compareAt) * 100)}% off — save {formatMoney(discount.saved)}</span>}
            {saving && <span className="tag">Save {saving.pct}% vs {saving.baseMonths}-month plan</span>}
            {pricingConfig.badges[durationId] && <span className="tag tag--warm">{pricingConfig.badges[durationId]}</span>}
          </div>
          <div className="builder__perf" aria-hidden="true" />
          <a className="btn btn--wa btn--lg btn--block" href={whatsappUrl(wa)} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" /> Send this plan on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <Link href={`/order/?plan=${durationId}&devices=${devices}`} className="btn btn--ghost btn--block">
            Rather use a form? Order here <Icon name="arrow" />
          </Link>
          <p className="builder__note">No payment is taken on this website. Payment and activation are arranged with you in the WhatsApp chat.</p>
        </div>
      </div>
    </div>
  );
}

const lengthName = { 3: 'Starter', 6: 'Season', 12: 'Full year' };

function PlanRow({ duration, devices, highlighted, badge, heading: H = 'h3' }) {
  const { price } = getPrice(devices, duration.id);
  const discount = getDiscount(devices, duration.id);
  const formatted = formatMoney(price);
  const perMonth = price != null && duration.months > 1 ? formatMoney(price / duration.months) : null;
  const saving = savingsVsShortest(devices, duration.id);
  const wa = formatted ? whatsappMessages.planPrice(duration.label, devices, formatted) : whatsappMessages.plan(duration.label, devices);

  return (
    <article className={`plan-row${highlighted ? ' plan-row--star' : ''}`} aria-label={`${duration.label} plan, ${screensLabel(devices)}`}>
      {badge && <span className="plan-row__badge"><Icon name="crown" /> {badge}</span>}
      <div className="plan-row__head">
        <H className="plan-row__name">{duration.label}</H>
        <span className="plan-row__screens"><Icon name={devices > 1 ? 'screens' : 'tv'} /> {lengthName[duration.months] || 'Plan'} · {screensLabel(devices)}</span>
      </div>
      <div className="plan-row__money">
        <div className="plan-row__price">
          <span className="plan-row__amount">{formatted ?? 'On request'}</span>
          {discount && <s className="plan-row__was">{formatMoney(discount.compareAt)}</s>}
        </div>
        {perMonth && <p className="plan-row__pm">about {perMonth} per month</p>}
        <div className="plan-row__tags">
          {discount && <span className="tag tag--warm">{Math.round((discount.saved / discount.compareAt) * 100)}% off — save {formatMoney(discount.saved)}</span>}
          {!discount && saving && <span className="tag">Save {saving.pct}% vs {saving.baseMonths}-month plan</span>}
          {!discount && !saving && <span className="tag">Lowest upfront cost</span>}
        </div>
      </div>
      <ul className="plan-row__perks">
        <li><Icon name="check" /> Full line-up and library for {duration.months} months</li>
        <li><Icon name="check" /> 4K & Full HD with the TV guide</li>
        <li><Icon name="check" /> Setup help from a real person</li>
      </ul>
      <div className="plan-row__actions">
        <a className={`btn ${highlighted ? 'btn--primary' : 'btn--secondary'} btn--block`} href={whatsappUrl(wa)} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" /> Choose {duration.label}<span className="sr-only"> for {screensLabel(devices)} on WhatsApp (opens in a new tab)</span>
        </a>
        <Link href={`/order/?plan=${duration.id}&devices=${devices}`} className="plan-row__order">
          Order with the form instead<span className="sr-only"> for {duration.label}, {screensLabel(devices)}</span>
        </Link>
      </div>
    </article>
  );
}

/** One card per plan length, a screens switch above, and the list of what every plan includes. */
export default function Pricing({ syncUrl = false, planHeading = 'h3' }) {
  const [devices, setDevices] = useState(pricingConfig.defaultDevices);
  const [switching, setSwitching] = useState(false);
  const durations = activeDurations();
  const features = planFeatures();
  useUrlSync(syncUrl, devices, setDevices);

  const change = (n) => {
    if (n === devices) return;
    setSwitching(true);
    setTimeout(() => {
      setDevices(n);
      setSwitching(false);
    }, 140);
  };

  return (
    <div className="rows-wrap">
      <div className="rows-switch">
        <span className="rows-switch__label"><Icon name="screens" /> Show prices for</span>
        <Segmented
          name="plan-screens"
          label="Show prices for"
          value={devices}
          onChange={change}
          options={pricingConfig.deviceOptions.map((n) => ({ value: n, label: screensLabel(n) }))}
        />
      </div>
      <p className="sr-only" aria-live="polite">Prices shown for {screensLabel(devices)}.</p>
      <div className={`plan-rows${switching ? ' is-switching' : ''}`}>
        {durations.map((d) => (
          <PlanRow
            key={d.id}
            duration={d}
            devices={devices}
            highlighted={pricingConfig.highlightedDuration === d.id}
            badge={pricingConfig.badges[d.id]}
            heading={planHeading}
          />
        ))}
      </div>
      <div className="rows__included">
        <p className="rows__included-title">Every Varodatic plan includes</p>
        <ul>
          {features.map((f) => (
            <li key={f.text}><Icon name="check" /> {f.text}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
