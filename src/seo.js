// Per-route document head.
//
// This is a client-rendered SPA, so these tags are applied by JavaScript. Google
// renders JS and will see them. Social crawlers (Slack, LinkedIn, Facebook, iMessage)
// do NOT run JS -- they read the static index.html, which carries the homepage set as
// a sane default for any pasted URL. Genuinely per-route social previews would need
// prerendering; these tags cover search and the browser tab.

export const SITE_URL = 'https://www.chicagoaigroup.com';
export const SITE_NAME = 'Chicago AI Group';
// ?v= is a cache-bust: scrapers hold the old artwork indefinitely otherwise.
// Bump it whenever public/og-image.png is re-rendered from scripts/og-card.html.
export const OG_IMAGE = `${SITE_URL}/og-image.png?v=6`;
export const OG_IMAGE_ALT = 'Chicago AI Group — Turn old leads into booked jobs. We do the follow-up. Get a free Revenue Leak Audit.';

export const PAGE_META = {
  home: {
    path: '/',
    title: 'Managed AI Employees for Chicago Service Businesses | Chicago AI Group',
    description: 'We run an AI follow-up department for your business. It answers new leads in minutes, wakes up the old ones, and books them on your calendar. Live in 30 days.',
  },
  // The landing page sales and ads use for residential roofers.
  roofing: {
    path: '/roofing',
    title: 'Roofing leads answered in five minutes | Chicago AI Group',
    description: 'We reply to inbound roofing quote requests in about five minutes, in your voice, and book the inspection. You take the meeting. Live in 30 days.',
  },
  // The landing page sales and ads use for residential heating and cooling companies.
  hvac: {
    path: '/hvac',
    title: 'AI follow-up for HVAC companies | Chicago AI Group',
    description: 'Turn old HVAC estimates into booked installs. We answer new service requests in minutes, chase open replacement quotes, and wake up lapsed customers. Live in 30 days.',
  },
  // The landing page sales and ads use for residential plumbing companies.
  plumbing: {
    path: '/plumbing',
    title: 'Plumbing leads answered in five minutes | Chicago AI Group',
    description: 'We reply to inbound plumbing requests in about five minutes, in your voice, and book the visit. Your team shows up. Live in 30 days.',
  },
  // The landing page sales and ads use for med spas and aesthetic practices.
  medspa: {
    path: '/medspa',
    title: 'Med spa leads answered in five minutes | Chicago AI Group',
    description: 'We reply to med spa treatment inquiries in about five minutes, in your voice, and book the consult. Your providers take it from there. Live in 30 days.',
  },
  // The landing page sales and outreach use for independent property managers.
  propertyManagement: {
    path: '/property-management',
    title: 'AI follow-up for property management companies | Chicago AI Group',
    description: 'Turn owner leads and proposals that went quiet into signed management agreements. We follow up in your voice and book the calls. Live in 30 days.',
  },
  audit: {
    path: '/free-audit',
    title: 'Free Revenue Leak Audit | Chicago AI Group',
    description: 'Find out what your old leads and unanswered quotes are worth. Within 2 business days: a dollar estimate, a sample follow-up in your voice, and a short video from Matt.',
  },
  contact: {
    path: '/contact',
    title: 'Contact | Chicago AI Group',
    description: 'Book a 15-minute call with Matt Swanson or send a note.',
  },
  privacy: {
    path: '/privacy',
    title: 'Privacy Policy | Chicago AI Group',
    description: 'What this site collects, why we collect it, and how to have it removed. No cookies and no tracking pixels.',
  },
  terms: {
    path: '/terms',
    title: 'Terms of Use | Chicago AI Group',
    description: 'The terms covering your use of this website. Paid work is governed by a separate written agreement.',
  },
  // No canonical and no og:url: an unknown path should not claim to be a real page.
  notFound: {
    path: null,
    noindex: true,
    title: 'Page not found | Chicago AI Group',
    description: 'That page does not exist. Head back to the homepage or get in touch.',
  },
};
