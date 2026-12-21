import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { Users, ChevronRight, Check, Star, ArrowRight, Zap, Plus, MessageSquare, Search, Shield, Sparkles, RotateCcw, FileText, Rocket } from 'lucide-react';
import FreeAudit from './FreeAudit.jsx';
import PropertyManagement from './PropertyManagement.jsx';
import Contact from './Contact.jsx';
import Privacy from './Privacy.jsx';
import Terms from './Terms.jsx';
import Roofing from './Roofing.jsx';
import Hvac from './Hvac.jsx';
import Plumbing from './Plumbing.jsx';
import MedSpa from './MedSpa.jsx';
import { SiteNav, SiteFooter } from './SiteChrome.jsx';
import { EXTERNAL_URLS, SECURE_LINK_PROPS, PLANS, AUDIT_PATH, GUARANTEE_OPPORTUNITIES, sectionId } from './siteConfig.js';
import { FoundingBanner, SetupPrice, SetupOnlyCard, PricingLadder, OpportunityGuarantee } from './Pricing.jsx';
import { usePageMeta } from './usePageMeta.js';
import { PAGE_META } from './seo.js';
import EmailPreview from './EmailPreview.jsx';
import HeroDemo from './HeroDemo.jsx';
import { SUMMIT_ROOFING_REACTIVATION } from './demoScenarios.js';
import { HeadshotPortrait, HeadshotAvatar } from './Headshot.jsx';
import ScrollToTop from './ScrollToTop.jsx';
import { FadeInSection, Section, SectionHeader, AccentRule } from './PageLayout.jsx';


function MainSite() {
  usePageMeta(PAGE_META.home);
  const [activeFaq, setActiveFaq] = useState(null);
  const [selectedTier, setSelectedTier] = useState(1);
  const planRefs = useRef([]);
  const { hash } = useLocation();

  // A radiogroup is expected to move selection with the arrow keys and expose a single
  // tab stop; three plain tabbable buttons is not that pattern. Selection follows focus
  // here, which is correct for radios and keeps the includes panel in step.
  const onPlanKeyDown = useCallback((e, count) => {
    const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next = null;
    if (e.key in keys) next = (selectedTier + keys[e.key] + count) % count;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = count - 1;
    if (next === null) return;
    e.preventDefault();
    setSelectedTier(next);
    planRefs.current[next]?.focus();
  }, [selectedTier]);

  const scrollTo = useCallback((id) => {
    document.getElementById(sectionId(id))?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  // Arriving from a subpage's nav as /#pricing: sections are in the DOM immediately
  // (FadeInSection only animates opacity), so one frame is enough before scrolling.
  useEffect(() => {
    if (!hash) return;
    const target = sectionId(hash.slice(1));
    const timer = setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
    return () => clearTimeout(timer);
  }, [hash]);

  const salesAgent = useMemo(() => ({
    icon: Users,
    name: "Managed AI Employee",
    tagline: "Step 3: we run your follow-up every month. Pick the plan that fits.",
    // `forWho` and `includes` live on the plan, not beside it, so choosing a plan
    // changes what it includes and not only the price. These lines agree with the
    // "How the plans differ" rows in #scope; keep the two in step if either changes.
    pricing: [
      {
        tier: "Starter", ...PLANS.Starter,
        details: "New leads answered, open quotes chased, booked.",
        forWho: "An owner-led service business with one main lead source and quotes that go quiet.",
        includes: [
          "New leads from one source answered, typically within 5 minutes",
          "Every open quote followed up until they answer or opt out",
          "Qualify rules, and booking into the calendar you already use",
          "Email follow-up, in your voice",
          "We monitor it and send you a monthly recovered-revenue report"
        ]
      },
      {
        tier: "Pro", ...PLANS.Pro,
        details: "Plus ongoing reactivation of old leads, SMS, and CRM sync.", popular: true,
        forWho: "Businesses with a CRM or job software full of old leads and past customers.",
        includes: [
          "Everything in the AI Follow-Up Employee",
          "Ongoing reactivation campaigns to old leads and past customers",
          "SMS, where you have permission",
          "Lead scoring",
          "Sync to the CRM or job software you already use"
        ]
      },
      {
        tier: "Enterprise", ...PLANS.Enterprise,
        details: "Every location and lead source, plus priority support.",
        forWho: "More than one location, brand, or lead source.",
        includes: [
          "Everything in the Department",
          "Additional lead sources and locations",
          "Copy tests",
          "Priority check-ins",
          "Optional: 10–20% of closed revenue on old-lead reactivation"
        ]
      }
    ]
  }), []);

  const testimonial = useMemo(() => ({
    quote: "We were drowning in lead follow-ups—losing deals just because we couldn't respond fast enough. Now our AI handles first contact with the customer within just a few minutes, and our sales team closes 35% more deals. They paid for themselves in the first month.",
    author: "Erik Sandoval",
    title: "VP of Operations, Luigi Trucking Insurance"
  }), []);

  // Second voice, shown smaller under the featured quote: Luigi's carries the number,
  // this one speaks to Matt as the builder. Quoted as received, bar a doubled space.
  const crownTestimonial = useMemo(() => ({
    quote: "Matt is an incredible workflow developer, we built an insanely complex CRM that did pretty well and helped assist our overall operation greatly",
    title: "Owner, Crown Counseling",
    logo: '/logos/crown-counseling.svg',
    logoAlt: 'Crown Counseling',
  }), []);

  const faqs = useMemo(() => [
    { q: "What is a \"managed AI employee\"?", a: "An AI that does one job in your business, set up and run by us. The first one is follow-up: it answers new leads in minutes, chases quotes that went quiet, and reaches out to old leads and past customers, all in your voice, and books the ones ready to buy on your calendar. You do not log into anything. We build it, watch it, and report what it brought back." },
    { q: "What is the free Revenue Leak Audit?", a: "You tell us how leads reach you, roughly how many old leads and quotes are sitting in your CRM or inbox, and your average job value. Within 2 business days you get a dollar estimate of what is leaking, a 3-email follow-up sample written in your voice, and a short video walkthrough from Matt. It is free and there is no obligation." },
    { q: "What is the Revenue Leak Sprint?", a: "A paid 2-week version for owners who want results before committing. We run a real follow-up campaign on your old leads and quotes, book what comes back, and show you the dollar figure at the end. The fee is credited in full toward the 30-day build if you go ahead." },
    { q: "Who is this for, and who is it not for?", a: "Owner-led service businesses that already have leads, including a pile of old ones: HVAC companies, property managers, insurance agencies, practices, and similar businesses that run on quotes and appointments. It is not a fit if you have no leads yet, or if what you need is a custom CRM rebuild." },
    { q: "What does the 10-Opportunity Guarantee cover?", a: `If the 30-day build does not recover or book at least ${GUARANTEE_OPPORTUNITIES} opportunities from your existing leads, we keep working, and your monthly fee does not start until we get there. An opportunity is a past lead or customer who replies wanting to move forward, or who books an estimate, visit, or consult. It does not guarantee closed jobs; closing is still your team's part.` },
    { q: "Is it legal to contact old leads?", a: "Yes, when it is done right, and doing it right is part of the build. We only contact people who reached out to you before or gave permission, we lead with email for old lists, we text only where there is consent, we send in small batches during business hours, and every message has an easy way to opt out." },
    { q: "How fast can I get started?", a: "The audit takes 2 business days. The build takes 30 days from kickoff, and the first messages to your old leads usually go out in the first two weeks, so replies can start before the build is finished." },
    { q: "How do I pay?", a: "The build is a one-time fee: 50% at kickoff and 50% when it is live. The monthly fee starts at go-live, and not until the guarantee is met. Cancel the monthly plan anytime." },
    { q: "Will it sound like us?", a: "Yes, that's the point. We train it on your business, your tone, and the way your office actually writes to customers, and you approve how it sounds before anything goes out." },
    { q: "Is this software we log into?", a: "No. On the managed plans we run it. If you would rather run it yourself, Setup Only is a one-time build we hand over to you, with a 14-day workmanship guarantee instead of the 10-Opportunity Guarantee." }
  ], []);

  const process = useMemo(() => [
    { icon: Search, when: "Before you pay", title: "Free audit", desc: "Within 2 business days: what is leaking in dollars, a sample in your voice, and a short video from Matt" },
    { icon: MessageSquare, when: "Week 1", title: "Kickoff", desc: "50% to start. We pull your old leads and quotes, learn your voice, and wire your lead source" },
    { icon: RotateCcw, when: "Weeks 2–3", title: "First campaign", desc: "Old leads get their first messages and replies get booked. New-lead replies and quote follow-up switch on" },
    { icon: Rocket, when: "Day 30", title: "Live", desc: "Remaining 50%. You see every opportunity it found, and we keep running it every month" }
  ], []);


  const selectedPlan = salesAgent.pricing[selectedTier];

  return (
    <div className="min-h-screen bg-white text-zinc-900 overflow-x-hidden">
      <style>{`
        /* padding/margin: the gradient only paints inside the box, and the tight headline
           line-height left descenders (g, j, p) outside it, cut off. */
        .text-gradient { background: linear-gradient(135deg, #18181b 0%, #059669 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; padding-bottom: 0.18em; margin-bottom: -0.18em; }
        html { scroll-behavior: smooth; }
      `}</style>

      <SiteNav />

      {/* Not full-height on purpose: the top of the next section showing below the fold
          invites the scroll that the old bouncing arrow used to ask for. */}
      {/* Phones get less top padding and no location line (the logo just above already
          says Chicago), so both buttons sit above the fold on a 568px-tall iPhone SE. */}
      <section className="relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-20 md:pt-40 md:pb-28" aria-labelledby="hero-heading">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-50 via-white to-white" aria-hidden="true" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 xl:grid-cols-12 gap-14 xl:gap-16 items-center">
          <div className="xl:col-span-6 text-center xl:text-left">
            <FadeInSection>
              <div className="hidden sm:inline-flex items-center gap-3 text-sm mb-8">
                <span className="relative flex w-2 h-2" aria-hidden="true">
                  <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-500" />
                </span>
                <span className="hidden sm:inline font-medium text-zinc-900">Managed AI employees for service businesses</span>
                <span className="hidden sm:inline w-px h-4 bg-zinc-300" aria-hidden="true" />
                <span className="text-zinc-600">Chicago, IL</span>
              </div>
            </FadeInSection>
            {/* Sized down from the full t-display scale: on wide screens it shares the row with the
                demo. The layout only splits at xl -- below that the demo is too tall to sit
                beside the copy without pushing the buttons under the fold. */}
            {/* Leads with the outcome the owner wants (jobs on the calendar) and who does the
                work (us), in plain words. The demo beside it shows one old quote coming back. */}
            <FadeInSection delay={100}><h1 id="hero-heading" className="t-display text-[clamp(2.5rem,1.3rem+4vw,4.75rem)] mb-6">Turn old leads into booked jobs. <span className="text-gradient block">We do the follow-up.</span></h1></FadeInSection>
            <FadeInSection delay={200}>
              <p className="t-lede md:text-xl text-zinc-700 max-w-xl mx-auto xl:mx-0 mb-8 md:mb-9">We run an AI follow-up department for your business. It answers new leads in minutes, wakes up the old ones, and books them on your calendar. Live in <span className="whitespace-nowrap">30 days</span>.</p>
            </FadeInSection>
            <FadeInSection delay={300}>
              <div className="flex flex-col sm:flex-row gap-3 justify-center xl:justify-start">
                <Link to={AUDIT_PATH} className="group bg-zinc-900 text-white px-7 py-4 rounded-full font-medium text-lg hover:bg-zinc-700 transition flex items-center justify-center gap-2">Get my free Revenue Leak Audit <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" /></Link>
                <a href={EXTERNAL_URLS.appointments} {...SECURE_LINK_PROPS} className="group text-emerald-700 border border-emerald-600/30 bg-white/70 px-7 py-4 rounded-full font-medium text-lg transition hover:border-emerald-600/60 hover:bg-white flex items-center justify-center gap-2">Book a 15-minute call with Matt</a>
              </div>
            </FadeInSection>
          </div>

          <FadeInSection delay={250} className="xl:col-span-6 w-full max-w-xl mx-auto xl:max-w-none min-w-0">
            <HeroDemo scenario={SUMMIT_ROOFING_REACTIVATION} />
          </FadeInSection>
        </div>
      </section>

      <Section id="example" labelledBy="example-heading">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <FadeInSection className="lg:col-span-5">
            <div>
              <span className="t-eyebrow mb-4">And every new lead</span>
              <h2 id="example-heading" className="t-h2 mb-6">New leads get a reply in minutes, in your voice, while you&apos;re still on the job.</h2>
              <p className="t-lede mb-8">The same AI employee that wakes up old leads answers new ones as they come in. Qualify. Offer a time. You take the meeting.</p>
              <Link to={AUDIT_PATH} className="group inline-flex items-center gap-2 py-2.5 -my-2.5 text-emerald-700 hover:text-emerald-800 transition font-medium">
                Get a sample written for your business, free <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </Link>
            </div>
          </FadeInSection>

          <FadeInSection delay={100} className="lg:col-span-7">
            <div>
              <div className="flex items-center gap-2 t-label mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" aria-hidden="true" />
                <span>Example follow-up &middot; 4 minutes after the form came in</span>
              </div>
              <EmailPreview
                from="Sarah at Summit Roofing"
                to="the homeowner who just requested a quote"
                subject="Quick question about your roof estimate"
                timestamp="Tue 8:34 PM"
                footnote="Example only. We write these in the client's voice after kickoff. This is not the live booking agent — that is what the 15-minute call scopes."
              >
                <p>Hi Mark &mdash;</p>
                <p>Sorry to hear about the roof leak on Oakley. I can have someone look at it Thursday morning or Friday after 2.</p>
                <p>If water is coming in right now, reply and we&apos;ll put you first.</p>
                <p>Sarah<br />Summit Roofing</p>
              </EmailPreview>
            </div>
          </FadeInSection>
        </div>
      </Section>

      <Section id="how-it-works" labelledBy="how-it-works-heading">
        <SectionHeader
          eyebrow="How it works"
          headingId="how-it-works-heading"
          title="Three follow-up jobs. One AI employee."
          lede="We build it and run it, so no lead goes cold and you get your evenings back. Everything it writes is trained on how your office actually talks to customers, so it reads like you sent it."
        />
        <ol className="grid md:grid-cols-3 gap-x-12 gap-y-14">
          {[
            { icon: Zap, phase: 'Answer', title: 'Answer new leads in minutes', desc: 'It watches the places your leads come from (website forms, ad leads, inbound email, missed calls) and replies within a few minutes, day or night, then books the ones worth your time.' },
            { icon: FileText, phase: 'Chase', title: 'Chase every open quote', desc: 'Quotes that went quiet get a series of friendly check-ins over the following weeks, until the customer says yes, no, or opts out. No more quotes that just disappear.' },
            { icon: RotateCcw, phase: 'Wake up', title: 'Wake up old leads', desc: 'Old leads and past customers sitting in your CRM or inbox get a message that sounds like you. The ones ready to buy land on your calendar with the whole conversation attached.' },
          ].map((item, idx) => (
            <li key={idx}>
              <FadeInSection delay={idx * 120} className="h-full">
                <AccentRule>
                  <div className="flex items-center justify-between mb-10">
                    <span className="t-eyebrow">{item.phase}</span>
                    <span className="text-sm font-medium text-zinc-400 tabular-nums" aria-hidden="true">{String(idx + 1).padStart(2, '0')}</span>
                  </div>
                  <item.icon className="w-6 h-6 text-emerald-600 mb-5" strokeWidth={1.75} aria-hidden="true" />
                  <h3 className="t-h3 mb-3">{item.title}</h3>
                  <p className="text-zinc-600 leading-relaxed">{item.desc}</p>
                </AccentRule>
              </FadeInSection>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="testimonials" labelledBy="testimonials-heading">
        <SectionHeader
          eyebrow="Proven Results"
          headingId="testimonials-heading"
          title="Built for Chicago service businesses"
          lede="We work with owner-led businesses that live on quotes and appointments: HVAC, property management, insurance, and practices."
        />

        <FadeInSection delay={100}>
          {/* Logos and numbers share one ruled band: a single frame for the proof,
              rather than a row of logos and three separate stat cards. */}
          <div className="border-y border-zinc-200 divide-y divide-zinc-200">
            <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-8 py-10 md:py-12">
              {[
                { src: '/logos/luigi-trucking.svg', alt: 'Luigi Trucking Insurance Agency' },
                { src: '/logos/crown-counseling.svg', alt: 'Crown Counseling' },
                { src: '/logos/prg-management.svg', alt: 'PRG Management' },
              ].map((logo, idx) => (
                <img key={idx} src={logo.src} alt={logo.alt} className="h-9 md:h-11 w-auto object-contain invert opacity-50 hover:opacity-80 transition-opacity duration-300" />
              ))}
            </div>
            <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-zinc-200">
              {[
                { stat: '35%', label: 'increase in closed deals', detail: 'Luigi Trucking Insurance' },
                { stat: '~5 min', label: 'first reply to every new lead', detail: 'How every AI employee we build is configured' },
                { stat: '30 days', label: 'from kickoff to fully live', detail: 'The Bottleneck Build' },
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center text-center py-10 md:py-14 px-6">
                  <div className="t-stat text-emerald-600 mb-4">{item.stat}</div>
                  <div className="font-medium text-zinc-900 mb-1">{item.label}</div>
                  <div className="text-zinc-500 text-sm">{item.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </FadeInSection>

        <FadeInSection delay={200}>
          <figure className="max-w-4xl mx-auto mt-20 md:mt-28">
            <div className="flex gap-1 mb-8" role="img" aria-label="5 star rating">{[...Array(5)].map((_, i) => (<Star key={i} className="w-5 h-5 fill-emerald-500 text-emerald-500" aria-hidden="true" />))}</div>
            <blockquote className="text-2xl md:text-[2rem] font-medium tracking-[-0.025em] leading-[1.35] text-zinc-900">&ldquo;{testimonial.quote}&rdquo;</blockquote>
            <figcaption className="flex items-center gap-4 mt-10">
              <div className="w-12 h-12 bg-emerald-50 border border-emerald-600/20 rounded-full flex items-center justify-center font-semibold text-lg text-emerald-700" aria-hidden="true">{testimonial.author.charAt(0)}</div>
              <div>
                <div className="font-semibold">{testimonial.author}</div>
                <div className="text-zinc-500 text-sm">{testimonial.title}</div>
              </div>
            </figcaption>
          </figure>
        </FadeInSection>

        <FadeInSection delay={250}>
          <figure className="max-w-4xl mx-auto mt-16 md:mt-20 pt-12 md:pt-16 border-t border-zinc-200">
            <div className="flex gap-1 mb-6" role="img" aria-label="5 star rating">{[...Array(5)].map((_, i) => (<Star key={i} className="w-4 h-4 fill-emerald-500 text-emerald-500" aria-hidden="true" />))}</div>
            <blockquote className="text-xl md:text-2xl font-medium tracking-[-0.02em] leading-[1.4] text-zinc-900">&ldquo;{crownTestimonial.quote}.&rdquo;</blockquote>
            <figcaption className="flex items-center gap-4 mt-8">
              <img src={crownTestimonial.logo} alt={crownTestimonial.logoAlt} className="h-8 w-auto invert opacity-70" />
              <span className="w-px h-6 bg-zinc-200" aria-hidden="true" />
              <div className="text-zinc-500 text-sm">{crownTestimonial.title}</div>
            </figcaption>
          </figure>
        </FadeInSection>
      </Section>

      <Section id="about" labelledBy="about-heading">
        <FadeInSection>
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
            {/* Portrait on wide screens; on phones a round avatar beside the name, so the
                photo does not push the story a full screen down. */}
            <div className="lg:col-span-4 flex lg:flex-col items-center lg:items-start gap-5">
              <div className="hidden lg:block w-full max-w-[320px] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 shadow-[0_24px_48px_-24px_rgba(24,24,27,0.25)]">
                <HeadshotPortrait className="w-full h-auto aspect-[4/5]" />
              </div>
              <HeadshotAvatar size={80} alt="Matt Swanson" className="lg:hidden border border-zinc-200" />
              <div>
                <div className="font-semibold text-lg">Matt Swanson</div>
                <div className="text-zinc-500">Chicago, IL</div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <span className="t-eyebrow mb-4">About</span>
              <h2 id="about-heading" className="t-h2 mb-8">You&apos;re talking to a person in Chicago, not a platform.</h2>
              <div className="space-y-5 t-lede text-zinc-700 max-w-2xl">
                <p>Chicago AI Group is run by Matt Swanson. I came to AI from sales, not software: I helped sell and manage over $100 million in sales at Tesla as a Sales Manager and Advisor, and sold over $7 million with the Chicago Cubs Premier Sales team. At Tesla, I led my team to the region&apos;s best customer response time. I know what a slow follow-up costs, because I&apos;ve spent my career on the other side of it.</p>
                <p>Now I work with owner-led service businesses (HVAC, property management, insurance, practices) that lose new leads overnight and have hundreds of old ones sitting untouched in a CRM or inbox. I build an AI follow-up department, train it on how you actually talk to customers, and keep it running. You take the meetings.</p>
                <p>This started because generic AI tools dump another dashboard on a busy owner. The useful version is the one someone sets up and watches.</p>
              </div>

              {/* Track record, set like the Results stats: big figure, one plain line under it. */}
              <dl className="mt-10 grid sm:grid-cols-3 border-y border-zinc-200 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 max-w-3xl">
                {[
                  { stat: '$100M+', label: 'in sales sold and managed at Tesla' },
                  { stat: '#1', label: 'rated Tesla showroom in North America. I managed it, with top customer-experience scores' },
                  { stat: '$7M+', label: 'sold with the Chicago Cubs Premier Sales team, finishing #1 on the team in % to goal' },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col-reverse justify-end py-6 sm:px-6 sm:first:pl-0 sm:last:pr-0">
                    <dt className="text-sm text-zinc-600 leading-snug">{item.label}</dt>
                    <dd className="text-3xl font-semibold tracking-[-0.035em] tabular-nums text-emerald-600 mb-2">{item.stat}</dd>
                  </div>
                ))}
              </dl>

              <p className="text-emerald-700 font-semibold mt-8">The call is with me.</p>
              <div className="mt-8 flex flex-col sm:flex-row gap-5 sm:items-center">
                <a href={EXTERNAL_URLS.appointments} {...SECURE_LINK_PROPS} className="bg-zinc-900 text-white px-8 py-4 rounded-full font-medium hover:bg-zinc-700 transition inline-flex items-center justify-center gap-2">Book a 15-minute call <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
                <Link to="/contact" className="inline-block py-3 -my-3 text-zinc-600 hover:text-zinc-900 transition text-sm underline underline-offset-4 text-center sm:text-left">Or send a note</Link>
              </div>
            </div>
          </div>
        </FadeInSection>
      </Section>

      <Section id="scope" labelledBy="scope-heading">
        <SectionHeader
          eyebrow="Scope"
          headingId="scope-heading"
          title={<>What the 30-day build turns on &mdash; and what we need from you</>}
          lede="The build fee is the build. The monthly fee is us running it."
        />

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-16">
          <FadeInSection>
            <AccentRule>
              <h3 className="t-h3 mb-1">Live by day 30</h3>
              <p className="text-sm text-zinc-500 mb-8">Every build, on every plan.</p>
              <ol className="space-y-6">
                {[
                  { t: 'Old-lead reactivation', d: 'We pull old leads, unsigned quotes, and past customers out of your CRM, job software, or inbox, clean the list, and run the first campaign in your voice.' },
                  { t: 'New-lead response', d: 'One lead source you already have (a website form, an ad lead inbox, or a shared email address) gets a reply typically within 5 minutes.' },
                  { t: 'Quote follow-up', d: 'Every open quote gets friendly check-ins until the customer says yes, no, or opts out.' },
                  { t: 'Qualify and book', d: 'A short rule set we write with you: service type, area, timing, fit. Good fits get a time on the calendar you already use; bad fits get a polite close.' },
                ].map((item, i) => (
                  <li key={i} className="flex gap-5">
                    <span className="text-sm font-semibold text-emerald-700 tabular-nums w-6 flex-shrink-0 pt-0.5" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <div className="font-semibold mb-1">{item.t}</div>
                      <p className="text-zinc-600 leading-relaxed">{item.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </AccentRule>
          </FadeInSection>

          <FadeInSection delay={100}>
            <AccentRule>
              <h3 className="t-h3 mb-1">What we need from you</h3>
              <p className="text-sm text-zinc-500 mb-8">Miss these and the build slips.</p>
              <ul className="space-y-5">
                {[
                  'A kickoff call, and one example of a good lead next to one you do not want.',
                  'An export of your old leads and quotes, from your CRM, job software, or a spreadsheet. If they live in an inbox, we help dig them out.',
                  'Access to the lead source and the calendar we agree to use.',
                  'How you actually sound — a few sent emails, call notes, or twenty minutes on the phone. We do not guess your voice.',
                  'Someone who will take the meetings the agent books.',
                ].map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-zinc-700 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-zinc-500 leading-relaxed mt-8 pt-6 border-t border-zinc-200">We only contact people who reached out to you before or gave permission.</p>
            </AccentRule>
          </FadeInSection>
        </div>

        <FadeInSection delay={150}>
          <div className="mt-20 md:mt-28 grid lg:grid-cols-12 gap-x-16 gap-y-6">
            <h3 className="t-h3 lg:col-span-4">Not included unless we scope it</h3>
            <ul className="lg:col-span-8 border-t border-zinc-200 divide-y divide-zinc-200">
              {[
                'Extra lead sources beyond the first — more forms, missed-call and voicemail follow-up, SMS as a second channel',
                'Ongoing reactivation after the first campaign, CRM sync, and lead scoring (Department plan)',
                'A second brand, location, or voice, and copy tests (Fleet plan)',
                'Generating new leads, running ads, or rebuilding your website',
                'Texting anyone who never gave permission',
                'The AI taking payment or closing the job',
              ].map((item, i) => (
                <li key={i} className="flex gap-4 py-4 text-zinc-600 leading-relaxed">
                  <span className="text-zinc-400 flex-shrink-0" aria-hidden="true">&minus;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </FadeInSection>

        <FadeInSection delay={200}>
          <div className="mt-16 md:mt-20 grid lg:grid-cols-12 gap-x-16 gap-y-6">
            <div className="lg:col-span-4">
              <h3 className="t-h3 mb-1">How the plans differ</h3>
              <p className="text-sm text-zinc-500">Same build. More jobs for the AI.</p>
            </div>
            <dl className="lg:col-span-8 border-t border-zinc-200 divide-y divide-zinc-200">
              {[
                { tier: PLANS.Starter.name, d: 'One lead source answered in minutes, every open quote chased, qualify and book, email follow-up. We monitor it.' },
                { tier: PLANS.Pro.name, d: 'Everything above, plus ongoing reactivation of old leads and past customers, SMS where you have permission, lead scoring, and CRM sync.' },
                { tier: PLANS.Enterprise.name, d: 'Everything above, plus more sources and locations, copy tests, priority check-ins, and optional revenue-share pricing on reactivation.' },
              ].map((row, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:gap-8 py-5">
                  <dt className="font-semibold text-emerald-700 sm:w-56 flex-shrink-0 mb-1 sm:mb-0">{row.tier}</dt>
                  <dd className="text-zinc-700 leading-relaxed">{row.d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </FadeInSection>
      </Section>

      {/* Pricing and the guarantee are the two framed blocks on the page, on purpose:
          everything else is open layout, so these are what the eye lands on. */}
      <Section id="services" labelledBy="services-heading" bottom="pb-10 md:pb-14">
        <SectionHeader
          eyebrow="Pricing"
          headingId="services-heading"
          title="Start free. Live in 30 days. We run it every month."
          lede="Four steps, priced in the open. Most owners start with the free audit and decide from there."
        />
        <FadeInSection delay={100}>
          <FoundingBanner className="mb-6" />
        </FadeInSection>
        <PricingLadder className="mb-6" />
        <FadeInSection delay={150}>
          <div className="rounded-3xl border border-zinc-200 bg-white shadow-[0_1px_2px_rgba(24,24,27,0.04),0_32px_64px_-32px_rgba(24,24,27,0.18)] overflow-hidden">
            <div className="p-6 sm:p-8 md:p-12">
              <div className="flex flex-col md:flex-row md:items-center gap-6 mb-10">
                <div className="w-14 h-14 bg-gradient-to-br from-zinc-900 to-zinc-700 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Users className="w-7 h-7 text-white" aria-hidden="true" />
                </div>
                <div><h3 className="text-3xl font-semibold tracking-[-0.03em] mb-1">{salesAgent.name}</h3><p className="text-zinc-600 text-lg">{salesAgent.tagline}</p></div>
              </div>
              <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
                <div>
                  {/* Named region rather than a bare list: the heading carries the plan
                      name, so the region's accessible name changes with the selection and
                      the radios below point at it via aria-controls. */}
                  <h4 id="plan-includes-heading" className="t-label mb-4 flex items-center gap-2"><Sparkles className="w-4 h-4" aria-hidden="true" /> What the {selectedPlan.name} Includes</h4>
                  <div id="plan-includes" role="region" aria-labelledby="plan-includes-heading">
                    <p className="text-sm text-zinc-600 leading-relaxed mb-5">
                      <span className="text-zinc-500">Best for: </span>{selectedPlan.forWho}
                    </p>
                    <ul className="border-t border-zinc-200 divide-y divide-zinc-200">
                      {selectedPlan.includes.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-4 py-4">
                          <div className="w-7 h-7 bg-emerald-50 border border-emerald-600/15 rounded-full flex items-center justify-center flex-shrink-0"><Check className="w-3.5 h-3.5 text-emerald-700" strokeWidth={2.5} aria-hidden="true" /></div>
                          <span className="text-zinc-800">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div>
                  <h4 className="t-label mb-4">Choose Your Plan</h4>
                  <div className="space-y-3" role="radiogroup" aria-label="Pricing plans">
                    {salesAgent.pricing.map((plan, idx) => {
                      const isSelected = selectedTier === idx;
                      return (
                        <button
                          key={idx}
                          ref={el => { planRefs.current[idx] = el; }}
                          onClick={() => setSelectedTier(idx)}
                          onKeyDown={e => onPlanKeyDown(e, salesAgent.pricing.length)}
                          className={`w-full rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0 border transition-all duration-300 cursor-pointer ${isSelected ? 'bg-zinc-900 border-zinc-900 text-white shadow-lg shadow-zinc-900/10' : 'bg-white border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50'}`}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          aria-controls="plan-includes"
                          tabIndex={isSelected ? 0 : -1}
                        >
                          <div className="text-left">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-lg tracking-[-0.01em]">{plan.name}</span>
                              {plan.popular && <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${isSelected ? 'bg-white text-zinc-900' : 'bg-emerald-50 text-emerald-700 border border-emerald-600/20'}`}>Popular</span>}
                            </div>
                            <div className={`text-sm ${isSelected ? 'text-zinc-400' : 'text-zinc-600'}`}>{plan.details}</div>
                          </div>
                          <div className="text-left sm:text-right flex-shrink-0 sm:pl-4">
                            <div className="text-2xl font-semibold tracking-[-0.03em] tabular-nums">{plan.monthly}<span className={`text-sm font-normal ${isSelected ? 'text-zinc-400' : 'text-zinc-600'}`}>/mo</span></div>
                            <div className={`text-sm font-medium tabular-nums ${isSelected ? 'text-zinc-300' : 'text-zinc-700'}`}>+ <SetupPrice plan={plan} suffix="build" founding={false} strikeClass={isSelected ? 'text-zinc-500' : 'text-zinc-400'} /></div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-5 text-sm text-zinc-500 text-center leading-relaxed">The build is a one-time fee, 50% at kickoff and 50% at go-live. It covers your integrations, training it on your voice, and the first reactivation campaign. Monthly billing starts when you go live.</p>
                  <button onClick={() => scrollTo('guarantee')} className="mt-3 w-full flex items-center justify-center gap-2 text-sm text-emerald-700 hover:text-emerald-800 transition py-2" type="button">
                    <Shield className="w-4 h-4 flex-shrink-0" aria-hidden="true" /> Backed by the {GUARANTEE_OPPORTUNITIES}-Opportunity Guarantee: no monthly fee until the build delivers.
                  </button>
                </div>
              </div>
              <div className="mt-10 pt-8 border-t border-zinc-200 flex flex-col sm:flex-row gap-4 items-center">
                <button onClick={() => scrollTo('cta')} className="w-full sm:w-auto bg-zinc-900 text-white px-8 py-4 rounded-full font-medium hover:bg-zinc-700 transition flex items-center justify-center gap-2" type="button">Book a call about this plan <ChevronRight className="w-4 h-4" aria-hidden="true" /></button>
                <Link to={AUDIT_PATH} className="w-full sm:w-auto text-emerald-700 px-8 py-4 rounded-full font-medium transition flex items-center justify-center gap-2 border border-emerald-600/30 hover:border-emerald-600/60 hover:bg-emerald-500/5">Get my free audit <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
                <span className="text-zinc-500 text-sm text-center sm:text-left">{selectedPlan.monthly}/mo + <SetupPrice plan={selectedPlan} suffix="one-time build" />. Cancel the monthly anytime.<br />The audit is free either way.</span>
              </div>
            </div>
          </div>
        </FadeInSection>
        <FadeInSection delay={100}>
          <SetupOnlyCard onBook={() => scrollTo('cta')} className="mt-6" />
        </FadeInSection>
      </Section>

      <Section id="guarantee" labelledBy="guarantee-heading" rule={false}>
        <FadeInSection>
          <OpportunityGuarantee headingId="guarantee-heading" />
        </FadeInSection>
      </Section>

      <Section id="process" labelledBy="process-heading">
        <SectionHeader
          eyebrow="Getting Started"
          headingId="process-heading"
          title="Live in 30 Days"
          lede="We handle the build, the integrations we agree on, and the testing. From you we need a kickoff call, an export of your old leads and quotes, calendar access, and any follow-up copy you already use. Here's what a typical rollout looks like."
        />
        {/* A timeline rather than four boxes: one rule runs through the steps —
            horizontally on desktop, down the left edge on phones. */}
        <ol className="relative grid md:grid-cols-4 gap-x-10 gap-y-12">
          <span className="hidden md:block absolute top-[5px] left-0 right-0 h-px bg-zinc-200" aria-hidden="true" />
          <span className="md:hidden absolute top-2 bottom-2 left-[5px] w-px bg-zinc-200" aria-hidden="true" />
          {process.map((step, idx) => (
            <li key={idx} className="relative pl-10 md:pl-0">
              {/* The dot sits outside FadeInSection on purpose: that wrapper animates
                  transform, which would make it the dot's containing block and pull the
                  dot off the phone timeline rule. */}
              <span className="absolute left-0 top-1 md:static md:block w-[11px] h-[11px] rounded-full bg-white border-2 border-emerald-600 md:mb-10" aria-hidden="true" />
              <FadeInSection delay={idx * 120}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-sm font-medium text-zinc-400 tabular-nums">Step {idx + 1}</span>
                  <span className="w-1 h-1 rounded-full bg-zinc-300" aria-hidden="true" />
                  <span className="t-eyebrow">{step.when}</span>
                </div>
                <h3 className="t-h3 mb-2">{step.title}</h3>
                <p className="text-zinc-600 leading-relaxed">{step.desc}</p>
              </FadeInSection>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="faq" labelledBy="faq-heading">
        <div className="grid lg:grid-cols-12 gap-x-16 gap-y-10">
          <FadeInSection className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <span className="t-eyebrow mb-4">FAQ</span>
              <h2 id="faq-heading" className="t-h2 mb-5">Got Questions?</h2>
              <p className="text-zinc-600 leading-relaxed">Not covered here? <Link to="/contact" className="text-emerald-700 hover:text-emerald-800 underline underline-offset-4">Send us a note</Link> and we&apos;ll answer it directly.</p>
            </div>
          </FadeInSection>
          <div className="lg:col-span-8 border-y border-zinc-200 divide-y divide-zinc-200">
            {faqs.map((faq, idx) => (
              <FadeInSection key={idx} delay={idx * 60}>
                <div>
                  <button onClick={() => setActiveFaq(activeFaq === idx ? null : idx)} className="group w-full py-6 flex items-start justify-between gap-6 text-left" type="button" aria-expanded={activeFaq === idx}>
                    <span className="font-medium text-lg tracking-[-0.01em] text-zinc-900 group-hover:text-emerald-700 transition-colors">{faq.q}</span>
                    <span className={`mt-0.5 w-7 h-7 rounded-full border flex items-center justify-center flex-shrink-0 transition-all duration-300 ${activeFaq === idx ? 'bg-zinc-900 border-zinc-900 text-white rotate-45' : 'border-zinc-300 text-zinc-600 group-hover:border-zinc-400'}`} aria-hidden="true">
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${activeFaq === idx ? 'max-h-[32rem] pb-7' : 'max-h-0'}`} aria-hidden={activeFaq !== idx}><p className="pr-12 text-zinc-600 leading-relaxed">{faq.a}</p></div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </Section>

      <section id="cta" className="relative overflow-hidden border-t border-zinc-200 scroll-mt-16" aria-labelledby="cta-heading">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-emerald-50/50 to-emerald-50" aria-hidden="true" />
        <div className="relative max-w-4xl mx-auto px-6 py-24 md:py-36 text-center">
          <FadeInSection>
            <h2 id="cta-heading" className="t-h1 mb-6">See what&apos;s leaking first</h2>
            <p className="t-lede md:text-xl max-w-2xl mx-auto mb-10">Tell us how leads reach you and roughly how many old leads and quotes are sitting in your CRM. Within 2 business days you get a dollar estimate, a sample follow-up in your voice, and a short video from Matt. Free.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to={AUDIT_PATH} className="group bg-zinc-900 text-white px-10 py-5 rounded-full font-medium text-lg hover:bg-zinc-700 transition inline-flex items-center justify-center gap-3">Get my free Revenue Leak Audit <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" /></Link>
              <a href={EXTERNAL_URLS.appointments} {...SECURE_LINK_PROPS} className="text-emerald-700 border border-emerald-600/30 bg-white/70 px-8 py-5 rounded-full font-medium text-lg transition hover:border-emerald-600/60 hover:bg-white inline-flex items-center justify-center gap-2">Book a 15-minute call with Matt</a>
            </div>
            <p className="text-zinc-500 text-sm mt-6 flex items-center justify-center gap-2.5">
              <HeadshotAvatar size={28} className="border border-white shadow-sm" />
              <span>Free • Done by Matt, not a bot • Zero obligation</span>
            </p>
          </FadeInSection>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

// vercel.json rewrites only the real routes to index.html. Any other path falls through
// to dist/404.html (a copy of index.html made by the build script), which Vercel serves
// with a real HTTP 404 status; the app then boots there and the router lands here.
function NotFound() {
  usePageMeta(PAGE_META.notFound);

  return (
    <div className="min-h-screen bg-white text-zinc-900 flex flex-col overflow-x-hidden">
      <SiteNav solid />
      <div className="flex-1 flex items-center justify-center px-6 pt-36 pb-24">
        <div className="text-center max-w-md">
          <div className="t-eyebrow mb-4">404</div>
          <h1 className="t-h1 mb-5">We couldn't find that page</h1>
          <p className="text-zinc-600 leading-relaxed mb-10">The link may be out of date, or the address may have a typo.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/" className="bg-zinc-900 text-white px-8 py-4 rounded-full font-medium hover:bg-zinc-700 transition inline-flex items-center justify-center gap-2">Back to Home</Link>
            <Link to="/contact" className="text-emerald-700 border border-emerald-600/30 bg-emerald-500/5 px-8 py-4 rounded-full font-medium transition hover:border-emerald-600/60 hover:bg-emerald-500/10 inline-flex items-center justify-center gap-2">Contact Us <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<MainSite />} />
        <Route path="/roofing" element={<Roofing />} />
        <Route path="/hvac" element={<Hvac />} />
        <Route path="/plumbing" element={<Plumbing />} />
        <Route path="/medspa" element={<MedSpa />} />
        <Route path="/property-management" element={<PropertyManagement />} />
        <Route path="/free-audit" element={<FreeAudit />} />
        <Route path="/try-it-free" element={<Navigate to="/free-audit" replace />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
