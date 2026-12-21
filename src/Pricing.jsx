import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Tag, Search, Hammer, Users, Plus } from 'lucide-react';
import { FOUNDING_ACTIVE, SETUP_ONLY, PLANS, SPRINT, AUDIT_PATH, GUARANTEE_OPPORTUNITIES, EXTERNAL_URLS, SECURE_LINK_PROPS } from './siteConfig.js';
import { FadeInSection } from './PageLayout.jsx';

// Pricing pieces shared by the homepage and the industry landing pages, so the founding
// offer, the setup prices and Setup Only read the same everywhere. Everything founding
// related keys off FOUNDING_ACTIVE in siteConfig.js: switch it off and the banner, the
// struck-through prices and the "founding price" labels all disappear together.

// Shown above the managed plans while the founding offer runs. No counter and no end
// date, on purpose: it ends when 3 founding clients have signed, and then the flag goes.
export function FoundingBanner({ className = '' }) {
  if (!FOUNDING_ACTIVE) return null;
  return (
    <div className={`flex gap-4 rounded-2xl border border-emerald-600/20 bg-emerald-50 px-5 py-4 sm:px-6 sm:py-5 ${className}`}>
      <div className="w-9 h-9 rounded-xl bg-white border border-emerald-600/20 flex items-center justify-center flex-shrink-0">
        <Tag className="w-4 h-4 text-emerald-700" aria-hidden="true" />
      </div>
      <div>
        <p className="font-semibold text-emerald-950 leading-snug">Founding client pricing: 25% off the build for our first 3 clients.</p>
        <p className="mt-1 text-sm text-emerald-900/80 leading-relaxed">Applies to the one-time 30-day build fee on every managed plan. Monthly pricing stays the same. The offer ends once 3 founding clients have signed on. Not available on Setup Only.</p>
      </div>
    </div>
  );
}

// A managed plan's setup fee: the regular price, or the regular price struck through
// next to the founding price. Screen readers do not announce strikethrough, so the
// two prices are labelled in words. `founding` adds the visible "(founding price)".
export function SetupPrice({ plan, suffix = 'one-time setup', founding = true, strikeClass = '' }) {
  if (!FOUNDING_ACTIVE) return <>{plan.setup} {suffix}</>;
  return (
    <>
      <s className={`font-normal ${strikeClass}`}><span className="sr-only">Regular setup price </span>{plan.setup}</s>{' '}
      <span className="sr-only">founding price </span>{plan.foundingSetup} {suffix}
      {founding && <> (founding price)</>}
    </>
  );
}

// The visible "Founding price" label for a plan card where the inline "(founding price)"
// would wrap. Nothing when the offer is off.
export function FoundingTag({ className = '' }) {
  if (!FOUNDING_ACTIVE) return null;
  return <div className={`text-xs font-semibold uppercase tracking-[0.08em] ${className}`}>Founding price</div>;
}

// The do-it-yourself option, below the managed plans and deliberately lighter than them.
// `onBook` is how the page books a call: the homepage scrolls to its booking section,
// like its managed plans do; the industry pages link straight to the calendar.
export function SetupOnlyCard({ onBook, className = '' }) {
  const label = <>Book a call about Setup Only <ArrowRight className="w-4 h-4" aria-hidden="true" /></>;
  const btn = 'w-full md:w-auto px-7 py-3.5 rounded-full font-medium border border-zinc-300 text-zinc-900 hover:border-zinc-400 hover:bg-white transition inline-flex items-center justify-center gap-2 whitespace-nowrap';
  return (
    <div className={`rounded-3xl border border-zinc-200 bg-zinc-50/70 p-7 md:p-10 ${className}`} aria-labelledby="setup-only-heading" role="region">
      <div className="grid md:grid-cols-12 gap-6 md:gap-10 md:items-center">
        <div className="md:col-span-8">
          <p className="text-sm text-zinc-500 mb-1">Prefer to run it yourself?</p>
          <h3 id="setup-only-heading" className="text-2xl font-semibold tracking-[-0.025em] mb-2">Setup Only</h3>
          <p className="text-lg font-medium text-zinc-900 mb-4">{SETUP_ONLY.setup} one-time. No monthly fee.</p>
          <p className="text-zinc-600 leading-relaxed">We build it, connect one inbound source, train it on your voice, and hand it over. After handoff, you run it. No ongoing monitoring or management from us.</p>
          <p className="mt-4 flex gap-2 text-sm text-zinc-500 leading-relaxed">
            <Shield className="w-4 h-4 flex-shrink-0 mt-0.5 text-zinc-400" aria-hidden="true" />
            <span>Covered by our 14-day workmanship guarantee.{FOUNDING_ACTIVE && ' Founding pricing does not apply.'}</span>
          </p>
        </div>
        <div className="md:col-span-4 md:flex md:justify-end">
          {onBook
            ? <button type="button" onClick={onBook} className={btn}>{label}</button>
            : <a href={EXTERNAL_URLS.appointments} {...SECURE_LINK_PROPS} className={btn}>{label}</a>}
        </div>
      </div>
    </div>
  );
}

// The Setup Only line in each guarantee section, so nobody reads the opportunity
// guarantee as covering it.
export function SetupOnlyGuaranteeNote({ className = '' }) {
  return (
    <div className={`rounded-2xl border border-emerald-600/15 bg-white/70 px-6 py-5 text-left ${className}`}>
      <h3 className="font-semibold text-zinc-900 mb-1">Setup Only: 14-day workmanship guarantee</h3>
      <p className="text-sm text-zinc-700 leading-relaxed">Setup Only is not covered by the 10-Opportunity Guarantee. If something we built does not work as scoped within 14 days of handoff, we fix it at no charge.</p>
    </div>
  );
}

// The lowest and highest build fee across the plans, at founding prices while the
// founding offer runs. Read from PLANS so the ladder can never quote a stale range.
function buildRange() {
  const fees = Object.values(PLANS).map(p => (FOUNDING_ACTIVE ? p.foundingSetup : p.setup));
  return `${fees[0]} to ${fees[fees.length - 1]}`;
}
const MONTHLY_RANGE = `${PLANS.Starter.monthly} to ${PLANS.Enterprise.monthly}`;

// The four-step AI Employee ladder: how a client starts, what the build costs, what
// they pay monthly, and where it grows. Shared by the homepage and every industry page
// so the offer reads the same everywhere. The plan picker or cards below it on each
// page are the detail for step 3.
export function PricingLadder({ className = '' }) {
  const steps = [
    {
      icon: Search,
      label: 'Start here',
      title: 'Free Revenue Leak Audit',
      price: 'Free',
      body: 'Tell us how leads come in and roughly how many old leads and quotes you have. Within 2 business days you get a dollar estimate of what is leaking, a 3-email sample in your voice, and a short video walkthrough from Matt.',
      note: <>Want results first? The {SPRINT.days}-day Revenue Leak Sprint ({SPRINT.price}) runs a real campaign on your old leads, and the fee is credited to your build.</>,
      cta: { to: AUDIT_PATH, label: 'Get my free audit' },
    },
    {
      icon: Hammer,
      label: 'Step 2',
      title: '30-Day Bottleneck Build',
      price: <>{buildRange()}<span className="block text-sm font-normal tracking-normal text-zinc-500">one-time</span></>,
      body: 'We pull your old leads and quotes, train the AI on your voice, wire your lead sources, and run the first reactivation campaign. 50% to start, 50% when it is live.',
      note: <>Backed by the {GUARANTEE_OPPORTUNITIES}-Opportunity Guarantee.{FOUNDING_ACTIVE && ' Founding price shown.'}</>,
    },
    {
      icon: Users,
      label: 'Step 3',
      title: 'Managed AI Employee',
      price: <>{MONTHLY_RANGE}<span className="text-base font-normal text-zinc-500">/mo</span></>,
      body: 'We run it every month: new leads answered in minutes, open quotes chased, old leads woken up, and booked on your calendar. Pick the plan below.',
      note: 'Prefer to pay on results? Ask about 10–20% of closed revenue on old-lead reactivation.',
    },
    {
      icon: Plus,
      label: 'Step 4',
      title: 'Add AI employees',
      price: 'Scoped on a call',
      body: 'Once follow-up runs itself, add AI employee #2 and #3: review requests, scheduling, dispatch and admin follow-up.',
    },
  ];
  return (
    <ol className={`grid md:grid-cols-2 xl:grid-cols-4 gap-4 ${className}`}>
      {steps.map((step, i) => (
        <li key={step.title} className="h-full">
          <FadeInSection delay={i * 80} className="h-full">
            <div className={`h-full rounded-3xl border p-6 md:p-7 flex flex-col ${i === 0 ? 'border-emerald-600/30 bg-emerald-50/70' : 'border-zinc-200 bg-white'}`}>
              <div className="flex items-center justify-between mb-6">
                <span className={`t-eyebrow ${i === 0 ? '' : '!text-zinc-500'}`}>{step.label}</span>
                <step.icon className="w-5 h-5 text-emerald-600" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold tracking-[-0.02em] mb-2">{step.title}</h3>
              <div className="text-2xl font-semibold tracking-[-0.03em] tabular-nums text-zinc-900 mb-4">{step.price}</div>
              <p className="text-sm text-zinc-600 leading-relaxed">{step.body}</p>
              {step.note && <p className="mt-4 pt-4 border-t border-zinc-200/80 text-sm text-zinc-500 leading-relaxed">{step.note}</p>}
              {step.cta && (
                <Link to={step.cta.to} className="mt-6 pt-1 inline-flex items-center gap-2 font-medium text-emerald-700 hover:text-emerald-800 transition">
                  {step.cta.label} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </FadeInSection>
        </li>
      ))}
    </ol>
  );
}

// The outcome guarantee, shared by the homepage and the industry pages. `what` is the
// page's word for a booked opportunity ("an estimate, visit, or consult").
export function OpportunityGuarantee({ headingId, booked = 'an estimate, visit, or consult' }) {
  const blocks = [
    { title: 'What counts', items: [
      `An opportunity is a past lead or customer who replies wanting to move forward, or who books ${booked}.`,
      'You see every one in a running list, with the whole conversation attached.',
      'New leads wired into it also get a first reply, typically within 5 minutes.',
    ] },
    { title: 'How it works', items: [
      'The count runs through the 30-day build, from the first message to your old leads.',
      `If we have not hit ${GUARANTEE_OPPORTUNITIES} by the end of the build, we keep working, and your monthly fee does not start until we do.`,
      'Ask through the Contact page. We do not make you chase it.',
    ] },
    { title: 'What we need from you', items: [
      'A list of old leads and quotes we are allowed to contact. We check it is big enough during the audit, before you pay anything.',
      'Someone who answers the opportunities it books and shows up to the appointments.',
      'Messages go only to people who contacted you before, or where you have permission.',
    ] },
  ];
  return (
    <div className="rounded-3xl border border-emerald-600/15 bg-gradient-to-b from-emerald-50 to-emerald-50/30 px-6 py-12 sm:p-10 md:p-16">
      <div className="text-center max-w-3xl mx-auto">
        <div className="w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-6 bg-white border border-emerald-600/20 shadow-sm">
          <Shield className="w-6 h-6 text-emerald-600" aria-hidden="true" />
        </div>
        <h2 id={headingId} className="t-h2 mb-6">The {GUARANTEE_OPPORTUNITIES}-Opportunity Guarantee</h2>
        <p className="text-xl md:text-2xl text-zinc-900 font-medium tracking-[-0.015em] leading-[1.45]">If the 30-day build does not recover or book at least {GUARANTEE_OPPORTUNITIES} opportunities from your existing leads, we keep working at no charge until it does.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-10 md:gap-0 md:divide-x divide-emerald-600/15 text-left mt-14 pt-12 border-t border-emerald-600/15">
        {blocks.map(block => (
          <div key={block.title} className="md:px-8 first:md:pl-0 last:md:pr-0">
            <h3 className="t-eyebrow mb-5">{block.title}</h3>
            <ul className="space-y-3">
              {block.items.map(item => (
                <li key={item} className="flex gap-3 text-sm text-zinc-700 leading-relaxed">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="text-base md:text-lg text-emerald-800 font-medium leading-relaxed mt-12 max-w-2xl mx-auto text-center">It guarantees opportunities, not closed jobs. Closing them is still your team&apos;s part.</p>
      <SetupOnlyGuaranteeNote className="mt-10 max-w-2xl mx-auto" />
    </div>
  );
}
