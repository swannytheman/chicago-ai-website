import { Link } from 'react-router-dom';
import { ArrowRight, Check, Shield } from 'lucide-react';
import { PLANS, AUDIT_PATH } from './siteConfig.js';
import { FadeInSection } from './PageLayout.jsx';

// The one pricing block, shared by the homepage, every industry page and /free-audit,
// so the offer reads the same everywhere: three cards (free audit, Follow-Up, Multiple
// Locations), then the guarantee and two plain notes. Prices come from PLANS in
// siteConfig.js. The goal is that an owner can see what they get and what it costs in
// under 30 seconds: one price per line, no ranges, no discounts, no labels.

// `auditHref`: on /free-audit the buttons scroll to the form on the same page instead
// of linking to it.
function AuditLink({ auditHref, className, children }) {
  if (auditHref) return <a href={auditHref} className={className}>{children}</a>;
  return <Link to={AUDIT_PATH} className={className}>{children}</Link>;
}

function Includes({ items, dark = false }) {
  return (
    <ul className={`space-y-3 pt-6 border-t ${dark ? 'border-white/15' : 'border-zinc-200'}`}>
      {items.map(item => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed">
          <Check className={`w-4 h-4 flex-shrink-0 mt-0.5 ${dark ? 'text-emerald-400' : 'text-emerald-600'}`} strokeWidth={2.5} aria-hidden="true" />
          <span className={dark ? 'text-zinc-200' : 'text-zinc-700'}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const BUTTON = 'mt-auto w-full px-6 py-3.5 rounded-full font-medium transition inline-flex items-center justify-center gap-2';

function AuditCard({ auditHref }) {
  return (
    <div className="h-full rounded-3xl border border-emerald-600/25 bg-emerald-50/70 p-7 md:p-8 flex flex-col">
      <h3 className="text-xl font-semibold tracking-[-0.02em] mb-1">Free audit</h3>
      <p className="text-sm text-zinc-600 mb-6">See what you&apos;re missing first.</p>
      <div className="text-5xl font-semibold tracking-[-0.04em] tabular-nums mb-8">$0</div>
      <p className="text-sm font-medium text-zinc-900 mb-3">Within 2 business days:</p>
      <ul className="space-y-3 pt-4 border-t border-emerald-600/15 mb-6">
        {[
          'An estimate of the revenue sitting in your old leads and unanswered quotes',
          '3 sample follow-up emails written in your voice',
          'A short video from Matt',
        ].map(item => (
          <li key={item} className="flex gap-3 text-sm leading-relaxed">
            <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-emerald-600" strokeWidth={2.5} aria-hidden="true" />
            <span className="text-zinc-700">{item}</span>
          </li>
        ))}
      </ul>
      <p className="text-sm text-zinc-500 leading-relaxed mb-8">No obligation. We never contact your customers.</p>
      <AuditLink auditHref={auditHref} className={`${BUTTON} bg-zinc-900 text-white hover:bg-zinc-700`}>
        Get my free audit <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </AuditLink>
    </div>
  );
}

function PlanCard({ plan, auditHref }) {
  return (
    <div className="h-full rounded-3xl border border-zinc-200 bg-white p-7 md:p-8 flex flex-col">
      <h3 className="text-xl font-semibold tracking-[-0.02em] mb-1">{plan.name}</h3>
      <p className="text-sm text-zinc-600 mb-6">{plan.scope}.</p>
      <div className="mb-1">
        <span className="text-5xl font-semibold tracking-[-0.04em] tabular-nums">{plan.monthly}</span>
        <span className="text-base text-zinc-500">/month</span>
      </div>
      <p className="text-zinc-800 font-medium tabular-nums">+ {plan.setup} one-time setup</p>
      <p className="text-sm text-zinc-500 tabular-nums mt-1 mb-8">Setup plus first 3 months: {plan.firstThree}</p>
      <div className="mb-8"><Includes items={plan.includes} /></div>
      <AuditLink auditHref={auditHref} className={`${BUTTON} border border-zinc-300 text-zinc-900 hover:border-zinc-400 hover:bg-zinc-50`}>
        Start with a free audit <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </AuditLink>
    </div>
  );
}

export function PricingCards({ auditHref, className = '' }) {
  return (
    <div className={`grid grid-cols-1 lg:grid-cols-3 gap-5 lg:items-stretch ${className}`}>
      <FadeInSection className="h-full"><AuditCard auditHref={auditHref} /></FadeInSection>
      <FadeInSection delay={80} className="h-full"><PlanCard plan={PLANS.followUp} auditHref={auditHref} /></FadeInSection>
      <FadeInSection delay={160} className="h-full"><PlanCard plan={PLANS.multi} auditHref={auditHref} /></FadeInSection>
    </div>
  );
}

// Under the cards: the guarantee (its first sentence is fixed wording, keep it exact),
// what is included in the price, and what we do not do. `id="guarantee"` is the anchor
// other links on the page scroll to.
export function PricingNotes({ className = '' }) {
  return (
    <FadeInSection className={className}>
      <div id="guarantee" className="scroll-mt-24 rounded-3xl border border-emerald-600/15 bg-gradient-to-b from-emerald-50 to-emerald-50/30 px-6 py-8 sm:p-10">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="w-10 h-10 rounded-xl bg-white border border-emerald-600/20 flex items-center justify-center flex-shrink-0">
            <Shield className="w-5 h-5 text-emerald-600" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-semibold text-zinc-900 mb-2">Our guarantees</h3>
            <p className="text-lg text-zinc-900 font-medium leading-relaxed">If the 30-day build does not recover or book at least 10 opportunities from your existing leads, we keep working at no charge until it does.</p>
            <p className="mt-3 text-zinc-700 leading-relaxed">We&apos;ll keep working for up to 60 extra days. An opportunity means a past lead or customer replies wanting to move forward, or books an appointment. Your monthly fee starts once we reach 10. Your team still closes the jobs.</p>
            <p className="mt-5 pt-5 border-t border-emerald-600/15 text-zinc-700 leading-relaxed"><span className="font-semibold text-zinc-900">14-day setup guarantee.</span> If something we set up doesn&apos;t work as agreed in your written scope within 14 days of go-live, we&apos;ll fix it within 5 business days at no charge. If we can&apos;t, we&apos;ll refund your setup fee.</p>
          </div>
        </div>
      </div>
      <ul className="mt-6 grid md:grid-cols-2 gap-x-10 gap-y-3 text-zinc-600 leading-relaxed">
        <li className="flex gap-3">
          <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <span>All AI, email and texting costs are included at normal volume. You keep paying for software you already use.</span>
        </li>
        <li className="flex gap-3">
          <span className="w-5 text-center text-zinc-400 flex-shrink-0" aria-hidden="true">&minus;</span>
          <span>We don&apos;t run ads, find new leads, or rebuild websites. Anything extra gets a written price first.</span>
        </li>
      </ul>
    </FadeInSection>
  );
}
