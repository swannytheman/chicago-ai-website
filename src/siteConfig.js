// Shared across the marketing pages so the nav, footer and individual pages cannot
// drift apart.

export const EXTERNAL_URLS = {
  appointments: 'https://calendly.com/matt-chicagoaigroup/30min',
};

// Where we can be reached by email. This address is also offered as a fallback on the
// Try It Free form when its webhook fails.
export const CONTACT_EMAIL = 'matt@chicagoaigroup.com';

export const SECURE_LINK_PROPS = {
  target: '_blank',
  rel: 'noopener noreferrer',
};

// Section links live on the home page. From any other route the nav routes back to
// "/" with the id as a hash and the home page scrolls to it on arrival.
export const NAV_ITEMS = [
  { label: 'How It Works', id: 'how-it-works' },
  { label: 'Results', id: 'testimonials' },
  { label: 'About', id: 'about' },
  { label: 'Pricing', id: 'services' },
  { label: 'FAQ', id: 'faq' },
];

// The trade landing pages, in the order the "Industries" menu and the footer list them.
// To add one: build the page (copy Hvac.jsx), add its <Route> in App.jsx, its
// PAGE_META entry in seo.js, its path in vercel.json and public/sitemap.xml, then add a
// line here. `nav: false` keeps a page live at its URL (ads and old links still work)
// but leaves it out of the nav and footer, so the site leads with the focus verticals.
export const USE_CASES = [
  { path: '/hvac', label: 'HVAC', blurb: 'Old estimates, new requests, lapsed maintenance', nav: true },
  { path: '/property-management', label: 'Property Management', blurb: 'Owner leads and proposals that went quiet', nav: true },
  { path: '/roofing', label: 'Roofing', blurb: 'Quote requests, booked as inspections', nav: false },
  { path: '/plumbing', label: 'Plumbing', blurb: 'Repairs and estimates, booked as visits', nav: false },
  { path: '/medspa', label: 'Med Spa', blurb: 'Treatment inquiries, booked as consults', nav: false },
];
export const NAV_USE_CASES = USE_CASES.filter(u => u.nav);

// The free Revenue Leak Audit: the main call to action across the site. /try-it-free
// (the old sample-sequence page) redirects here.
export const AUDIT_PATH = '/free-audit';

// The paid entry option: a 2-week Revenue Leak Sprint that runs a real reactivation
// campaign, its fee credited toward the 30-day build if the client signs.
export const SPRINT = { price: '$1,950', days: 14 };

// The outcome guarantee: if the 30-day build does not recover or book at least this
// many opportunities from the client's existing leads, we keep working at no charge
// (monthly billing does not start) until it does.
export const GUARANTEE_OPPORTUNITIES = 10;

export function sectionId(id) {
  return id.toLowerCase().replace(/[^a-z0-9-]/g, '');
}

// Founding client pricing: 25% off the one-time setup fee on the managed plans for our
// first 3 clients. Flip to false once 3 founding clients have signed; every page then
// drops the banner and the struck-through prices and shows the regular setup fee.
export const FOUNDING_ACTIVE = true;

// The public plan prices. The keys (Starter, Pro, Enterprise) are internal; visitors
// see `name`. The setup fee is the 30-Day Bottleneck Build, billed 50% at kickoff and
// 50% at go-live. The homepage plan picker and every industry page's pricing
// cards read from here, so no two pages can quote different numbers. foundingSetup is
// exactly 75% of setup; monthly prices never change with the founding offer.
export const PLANS = {
  Starter: { name: 'AI Follow-Up Employee', monthly: '$499', setup: '$2,500', foundingSetup: '$1,875' },
  Pro: { name: 'Follow-Up + Reactivation Department', monthly: '$999', setup: '$3,500', foundingSetup: '$2,625' },
  Enterprise: { name: 'Multi-Location Fleet', monthly: '$1,800', setup: '$5,900', foundingSetup: '$4,425' },
};

// Setup Only: we build it and hand it over. One-time fee, no monthly, no ongoing
// management, a 14-day workmanship guarantee instead of the opportunity guarantee,
// and never founding pricing.
export const SETUP_ONLY = { setup: '$1,250', monthly: null };
