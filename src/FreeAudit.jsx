import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, DollarSign, Mail, Video, Shield } from 'lucide-react';
import { SiteNav, SiteFooter } from './SiteChrome.jsx';
import { EXTERNAL_URLS, SECURE_LINK_PROPS, SPRINT, GUARANTEE_OPPORTUNITIES } from './siteConfig.js';
import { HeadshotAvatar } from './Headshot.jsx';
import { usePageMeta } from './usePageMeta.js';
import { PAGE_META } from './seo.js';
import { getAttribution } from './attribution.js';
import { FadeInSection, Section, SectionHeader } from './PageLayout.jsx';

// /free-audit: the free Revenue Leak Audit, the main call to action across the site.
// One step, six questions, delivered by Matt within 2 business days: a dollar estimate
// of what is leaking, a 3-email sample in the visitor's voice, and a short video.
//
// It posts to the Contact webhook, not the old sample-sequence hook: that scenario
// auto-sends three demo emails, and an audit is written by hand. The Contact scenario
// already maps name, email, company, website and message, so `message` carries a plain
// summary of every answer and the audit_* keys are extra, for mapping when wanted.
// A hook on another host also needs adding to connect-src in vercel.json.
const AUDIT_WEBHOOK_URL = 'https://hook.us2.make.com/lofq2qmzeyblqzint5lrgss0g6c1yrig';
const LEAD_SOURCE_DETAIL = 'Revenue Leak Audit Form';

const LEAD_SOURCES = ['Website form', 'Phone calls', 'Google / Local Services Ads', 'Angi / HomeAdvisor / Thumbtack', 'Referrals', 'Email', 'Other'];

// `n` and `value` are the midpoints the what-if below multiplies. They are only for that
// rough illustration; the audit itself works from the visitor's real numbers.
const OLD_LEADS = [
  { label: 'Under 100', n: 50 },
  { label: '100 to 500', n: 300 },
  { label: '500 to 1,000', n: 750 },
  { label: 'Over 1,000', n: 1500 },
  { label: 'Not sure', n: 0 },
];
const JOB_VALUES = [
  { label: 'Under $500', value: 300 },
  { label: '$500 to $2,000', value: 1200 },
  { label: '$2,000 to $10,000', value: 5000 },
  { label: 'Over $10,000', value: 15000 },
];
// The what-if rate: 2 in 100 old leads turning into a job. Stated on the page as an
// assumption, never as a result we promise.
const WHAT_IF_RATE = 0.02;

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function normalizeUrl(value) {
  const trimmed = value.trim();
  if (!trimmed) return '';
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

function formatDollars(n) {
  // Round to something that reads like an estimate, not a quote.
  const step = n >= 100000 ? 10000 : n >= 10000 ? 1000 : 100;
  return `$${(Math.round(n / step) * step).toLocaleString('en-US')}`;
}

const FIELD_CLASS = 'w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-zinc-900 placeholder:text-zinc-400 outline-none transition focus:border-emerald-500/50 focus:bg-white';
const LABEL_CLASS = 'block t-label mb-2';
const ERROR_CLASS = 'text-xs text-red-600 mt-2';

function Chip({ selected, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`min-h-[44px] px-4 rounded-full border text-sm font-medium transition ${selected
        ? 'border-emerald-600/40 bg-emerald-50 text-emerald-800'
        : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:text-zinc-900'}`}
    >
      {children}
    </button>
  );
}

export default function FreeAudit() {
  usePageMeta(PAGE_META.audit);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [website, setWebsite] = useState('');
  const [sources, setSources] = useState([]);
  const [oldLeads, setOldLeads] = useState('');
  const [jobValue, setJobValue] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // 'sent' | 'failed'

  const clearError = (key) => setErrors(p => ({ ...p, [key]: null }));
  const toggleSource = (s) => {
    setSources(prev => (prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]));
    clearError('sources');
  };

  // A live what-if, so the visitor sees a dollar figure the moment they answer the two
  // questions it needs. Nothing when either is missing or "Not sure".
  const whatIf = useMemo(() => {
    const leads = OLD_LEADS.find(o => o.label === oldLeads)?.n;
    const value = JOB_VALUES.find(j => j.label === jobValue)?.value;
    if (!leads || !value) return null;
    const jobs = Math.max(1, Math.round(leads * WHAT_IF_RATE));
    return { jobs, dollars: formatDollars(jobs * value) };
  }, [oldLeads, jobValue]);

  async function handleSubmit(e) {
    e.preventDefault();
    // A bot filled the hidden field: show the normal confirmation and send nothing.
    if (honeypot) { setStatus('sent'); return; }

    const next = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!isValidEmail(email.trim())) next.email = 'Please enter a valid work email.';
    if (!company.trim()) next.company = 'We need this to research your business.';
    if (!sources.length) next.sources = 'Pick at least one.';
    if (!oldLeads) next.oldLeads = 'A rough guess is fine.';
    if (!jobValue) next.jobValue = 'A rough guess is fine.';
    setErrors(next);
    if (Object.keys(next).length) return;

    const summary = [
      'Revenue Leak Audit request',
      `Lead sources: ${sources.join(', ')}`,
      `Old leads and quotes: ${oldLeads}`,
      `Average job value: ${jobValue}`,
      whatIf ? `What-if shown on the page: ${whatIf.jobs} jobs, about ${whatIf.dollars}` : 'What-if shown on the page: none',
    ].join('\n');

    setStatus(null);
    setIsSubmitting(true);
    try {
      const res = await fetch(AUDIT_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        keepalive: true,
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          website: normalizeUrl(website),
          message: summary,
          audit_lead_sources: sources.join(', '),
          audit_old_leads: oldLeads,
          audit_avg_job_value: jobValue,
          lead_source_detail: LEAD_SOURCE_DETAIL,
          submitted_at: new Date().toISOString(),
          page_url: window.location.href,
          ...getAttribution(),
        }),
      });
      // Make answers 200 once it has the payload. Anything else is a failure, and the
      // visitor's answers stay in the form so they can try again.
      if (res.status !== 200) throw new Error(`Webhook responded ${res.status}`);
      setStatus('sent');
    } catch {
      setStatus('failed');
    } finally {
      setIsSubmitting(false);
    }
  }

  const deliverables = [
    { icon: DollarSign, title: 'A dollar estimate', desc: 'What your old leads, open quotes, and slow replies are likely costing you, worked out from your numbers.' },
    { icon: Mail, title: 'A 3-email sample in your voice', desc: 'The follow-up we would send your old leads, written for your business, so you can judge it yourself.' },
    { icon: Video, title: 'A short video from Matt', desc: 'A 60 to 90 second walkthrough of what we found and what we would fix first. No call needed.' },
  ];

  return (
    <div className="min-h-screen bg-white text-zinc-900 overflow-x-hidden">
      <SiteNav solid />

      <section className="pt-28 pb-16 md:pt-36 md:pb-24" aria-labelledby="audit-heading">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="t-eyebrow mb-4">Free Revenue Leak Audit</span>
            <h1 id="audit-heading" className="t-h1 mb-6">Find out what your old leads are worth.</h1>
            <p className="t-lede mb-10">Answer a few quick questions. Within 2 business days, you get three things, free:</p>
            <ul className="space-y-6">
              {deliverables.map(d => (
                <li key={d.title} className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-600/20 flex items-center justify-center flex-shrink-0">
                    <d.icon className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-semibold mb-1">{d.title}</div>
                    <p className="text-zinc-600 leading-relaxed">{d.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-10 pt-8 border-t border-zinc-200 flex items-center gap-4">
              <HeadshotAvatar size={48} className="border border-zinc-200" />
              <p className="text-sm text-zinc-600 leading-relaxed">Done by Matt Swanson, not a bot. No obligation, and we never contact your customers from an audit.</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 md:p-10 shadow-[0_1px_2px_rgba(24,24,27,0.04),0_32px_64px_-32px_rgba(24,24,27,0.18)]">
              {status === 'sent' ? (
                <div role="status">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-600/20 flex items-center justify-center mb-6">
                    <Check className="w-6 h-6 text-emerald-700" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-semibold tracking-[-0.025em] mb-3">Got it. Your audit is on the way.</h2>
                  <p className="text-zinc-700 leading-relaxed mb-8">Within 2 business days you&apos;ll get your dollar estimate, a 3-email sample in your voice, and a short video from Matt at the email you gave us. Want to talk it through sooner?</p>
                  <a href={EXTERNAL_URLS.appointments} {...SECURE_LINK_PROPS} className="w-full sm:w-auto bg-zinc-900 text-white px-8 py-4 rounded-full font-medium hover:bg-zinc-700 transition inline-flex items-center justify-center gap-2">
                    Book a 15-minute call with Matt <ArrowRight className="w-5 h-5" aria-hidden="true" />
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h2 className="text-2xl font-semibold tracking-[-0.025em] mb-8">Get my free audit</h2>

                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className={LABEL_CLASS} htmlFor="audit-name">Name</label>
                      <input id="audit-name" type="text" className={FIELD_CLASS} placeholder="Sarah Miller" autoComplete="name" maxLength={80}
                        value={name} onChange={e => { setName(e.target.value); clearError('name'); }} aria-invalid={!!errors.name} />
                      {errors.name && <p className={ERROR_CLASS}>{errors.name}</p>}
                    </div>
                    <div>
                      <label className={LABEL_CLASS} htmlFor="audit-email">Work email</label>
                      <input id="audit-email" type="email" className={FIELD_CLASS} placeholder="you@yourbusiness.com" autoComplete="email" maxLength={120}
                        value={email} onChange={e => { setEmail(e.target.value); clearError('email'); }} aria-invalid={!!errors.email} />
                      {errors.email && <p className={ERROR_CLASS}>{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 mb-8">
                    <div>
                      <label className={LABEL_CLASS} htmlFor="audit-company">Company</label>
                      <input id="audit-company" type="text" className={FIELD_CLASS} placeholder="Lakeside Heating & Cooling" autoComplete="organization" maxLength={80}
                        value={company} onChange={e => { setCompany(e.target.value); clearError('company'); }} aria-invalid={!!errors.company} />
                      {errors.company && <p className={ERROR_CLASS}>{errors.company}</p>}
                    </div>
                    <div>
                      <label className={LABEL_CLASS} htmlFor="audit-website">Website <span className="normal-case tracking-normal text-zinc-400">(optional)</span></label>
                      <input id="audit-website" type="text" inputMode="url" className={FIELD_CLASS} placeholder="yourbusiness.com" autoComplete="url" maxLength={120}
                        value={website} onChange={e => setWebsite(e.target.value)} />
                    </div>
                  </div>

                  <fieldset className="mb-8">
                    <legend className={LABEL_CLASS}>How do leads reach you? <span className="normal-case tracking-normal text-zinc-400">(pick all that apply)</span></legend>
                    <div className="flex flex-wrap gap-2">
                      {LEAD_SOURCES.map(s => <Chip key={s} selected={sources.includes(s)} onClick={() => toggleSource(s)}>{s}</Chip>)}
                    </div>
                    {errors.sources && <p className={ERROR_CLASS}>{errors.sources}</p>}
                  </fieldset>

                  <fieldset className="mb-8">
                    <legend className={LABEL_CLASS}>Roughly how many old leads and unsigned quotes are in your CRM or inbox?</legend>
                    <div className="flex flex-wrap gap-2">
                      {OLD_LEADS.map(o => <Chip key={o.label} selected={oldLeads === o.label} onClick={() => { setOldLeads(o.label); clearError('oldLeads'); }}>{o.label}</Chip>)}
                    </div>
                    {errors.oldLeads && <p className={ERROR_CLASS}>{errors.oldLeads}</p>}
                  </fieldset>

                  <fieldset className="mb-8">
                    <legend className={LABEL_CLASS}>What is an average job worth to you?</legend>
                    <div className="flex flex-wrap gap-2">
                      {JOB_VALUES.map(j => <Chip key={j.label} selected={jobValue === j.label} onClick={() => { setJobValue(j.label); clearError('jobValue'); }}>{j.label}</Chip>)}
                    </div>
                    {errors.jobValue && <p className={ERROR_CLASS}>{errors.jobValue}</p>}
                  </fieldset>

                  {/* Live what-if: the first dollar figure the visitor sees, before they submit. */}
                  <div className={`rounded-2xl border px-5 py-4 mb-8 transition ${whatIf ? 'border-emerald-600/25 bg-emerald-50' : 'border-dashed border-zinc-200 bg-zinc-50/60'}`} aria-live="polite">
                    {whatIf ? (
                      <>
                        <p className="text-zinc-900 leading-relaxed">If just 2 in 100 of your old leads turned into a job, that&apos;s about <strong className="text-emerald-800">{whatIf.jobs} {whatIf.jobs === 1 ? 'job' : 'jobs'}</strong> worth <strong className="text-emerald-800">{whatIf.dollars}</strong>.</p>
                        <p className="text-xs text-zinc-500 mt-1.5">A quick what-if, not a promise. The audit does the real math from your numbers.</p>
                      </>
                    ) : (
                      <p className="text-sm text-zinc-500">Answer the two questions above to see a quick what-if.</p>
                    )}
                  </div>

                  {/* Honeypot: hidden from people, tempting to bots. */}
                  <div className="absolute -left-[9999px] w-px h-px overflow-hidden" aria-hidden="true">
                    <label htmlFor="audit-url-confirm">Leave this empty</label>
                    <input id="audit-url-confirm" type="text" name="url_confirm" tabIndex={-1} autoComplete="off" value={honeypot} onChange={e => setHoneypot(e.target.value)} />
                  </div>

                  {status === 'failed' && (
                    <div className="rounded-xl border border-red-400/35 bg-red-400/[0.08] p-4 mb-5 text-sm leading-relaxed text-red-700" role="alert">
                      <strong className="block text-red-800 mb-1">That didn&apos;t go through.</strong>
                      Your answers are still here. Try again in a moment, or{' '}
                      <a href={EXTERNAL_URLS.appointments} {...SECURE_LINK_PROPS} className="underline">book a call instead</a>.
                    </div>
                  )}

                  <button type="submit" disabled={isSubmitting}
                    className="w-full bg-zinc-900 text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-zinc-700 transition disabled:opacity-60 inline-flex items-center justify-center gap-2">
                    {isSubmitting ? 'Sending…' : <>Get my free audit <ArrowRight className="w-5 h-5" aria-hidden="true" /></>}
                  </button>
                  <p className="mt-4 text-xs text-zinc-500 text-center leading-relaxed">
                    We use your details only to prepare your audit and reply to you.{' '}
                    <Link to="/privacy" className="underline hover:text-zinc-700">Privacy Policy</Link>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Section id="after-audit" labelledBy="after-audit-heading">
        <SectionHeader
          eyebrow="After the audit"
          headingId="after-audit-heading"
          title="If it's worth fixing, here's how it goes"
          lede="No pressure either way. If the numbers say it's worth it, there are two ways to start."
        />
        <div className="grid md:grid-cols-2 gap-5">
          <FadeInSection>
            <div className="h-full rounded-3xl border border-zinc-200 p-7 md:p-8">
              <div className="t-eyebrow mb-4">Want proof first</div>
              <h3 className="t-h3 mb-2">{SPRINT.days}-day Revenue Leak Sprint</h3>
              <div className="text-2xl font-semibold tracking-[-0.03em] mb-4">{SPRINT.price}</div>
              <p className="text-zinc-600 leading-relaxed">We run a real follow-up campaign on your old leads and quotes, book what comes back, and show you the dollar figure at the end. The fee is credited in full to your build if you go ahead.</p>
            </div>
          </FadeInSection>
          <FadeInSection delay={100}>
            <div className="h-full rounded-3xl border border-zinc-900 bg-zinc-900 text-white p-7 md:p-8">
              <div className="t-eyebrow mb-4 !text-emerald-400">Ready to go</div>
              <h3 className="t-h3 mb-2">30-Day Bottleneck Build</h3>
              <div className="text-2xl font-semibold tracking-[-0.03em] mb-4">50% to start, 50% at go-live</div>
              <p className="text-zinc-300 leading-relaxed">We build your AI follow-up employee, run the first reactivation campaign, and keep running it every month. If the build doesn&apos;t recover or book at least {GUARANTEE_OPPORTUNITIES} opportunities, we keep working at no charge until it does.</p>
            </div>
          </FadeInSection>
        </div>
        <FadeInSection delay={150}>
          <p className="mt-10 text-sm text-zinc-500 flex items-start gap-2 justify-center text-center">
            <Shield className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span>See full pricing and the guarantee on the <Link to="/#services" className="underline hover:text-zinc-700">homepage</Link>.</span>
          </p>
        </FadeInSection>
      </Section>

      <SiteFooter />
    </div>
  );
}
