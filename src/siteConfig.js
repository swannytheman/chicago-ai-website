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

export function sectionId(id) {
  return id.toLowerCase().replace(/[^a-z0-9-]/g, '');
}

// The outcome guarantee: if the 30-day build does not recover or book at least this
// many opportunities from the client's existing leads, we keep working at no charge
// (for up to GUARANTEE_EXTRA_DAYS more, and the monthly fee does not start) until it does.
export const GUARANTEE_OPPORTUNITIES = 10;
export const GUARANTEE_EXTRA_DAYS = 60;

// The public prices. The homepage, every industry page and /free-audit read from here,
// so no two pages can quote different numbers. `firstThree` is setup plus the first
// three monthly payments, shown so an owner can see the real first-quarter cost:
// keep it equal to setup + 3 x monthly if either changes.
export const PLANS = {
  followUp: {
    name: 'Follow-Up',
    setup: '$2,500',
    monthly: '$1,000',
    firstThree: '$5,500',
    scope: 'One location',
    includes: [
      'Follow-up with old leads, past customers, and open quotes or proposals',
      'Replies to new inquiries from up to 2 sources',
      'Email, plus texts for people who opted in',
      'Appointments booked on your calendar, with updates in the customer software you already use',
      'A monthly report',
    ],
  },
  multi: {
    name: 'Multiple Locations',
    setup: '$3,500',
    monthly: '$1,800',
    firstThree: '$8,900',
    scope: '2 or 3 locations or brands',
    includes: [
      'Everything in Follow-Up, for up to 3 locations',
      'Separate messages for each location',
      'Replies to new inquiries from up to 4 sources',
    ],
  },
};
