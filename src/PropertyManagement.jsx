import VerticalLanding from './VerticalLanding.jsx';
import { PAGE_META } from './seo.js';
import { NORTHSIDE_PM_REACTIVATION } from './demoScenarios.js';

// /property-management: the one URL sales and outreach use for independent property
// management companies. A focus vertical. The valuable lead here is the property owner
// (a new building under management is years of fees), so the page leads with owner
// proposals that went quiet, then new owner and rental inquiries answered in minutes.
const PROPERTY_MANAGEMENT = {
  slug: 'property-management',
  meta: PAGE_META.propertyManagement,
  trade: 'property management',
  audience: 'For independent property management companies',
  headline: {
    lead: 'Turn old owner leads into signed doors.',
    punch: 'We do the follow-up.',
  },
  subhead: <>We run an AI follow-up department for your management company. It answers new owner inquiries in minutes, follows up on proposals that went quiet, and wakes up owners who said &ldquo;not yet.&rdquo; Live in <span className="whitespace-nowrap">30 days</span>.</>,
  example: {
    title: 'August proposal. December check-in. Owner call booked.',
    body: "An owner of a 4-flat asks for a management proposal in August, then decides to self-manage. Nobody follows up; your team is busy with tenants. Four months and one broken boiler later, they get a check-in that sounds like your office. That afternoon the owner call is on your calendar.",
    scenario: NORTHSIDE_PM_REACTIVATION,
  },
  steps: {
    title: 'Wake up old owner leads. Answer new ones. Book the call.',
    lede: 'We build it and run it. You take the owner call. Everything it writes is trained on how your office actually talks to owners, so it reads like you sent it.',
    reactivation: true,
    items: [
      {
        title: 'Wake up old owner leads',
        desc: 'We pull owners who asked for a proposal and never signed, along with past inquiries, out of AppFolio, Buildium, Rent Manager, your CRM, or your inbox, and follow up in your voice. Owners who tried self-managing often come back after the first hard season.',
      },
      {
        title: 'Answer new inquiries',
        desc: 'New owner inquiries from your website, Google, or referral partners get a reply in about five minutes, day or night, even while your team is handling tenants and maintenance.',
      },
      {
        title: 'Book the owner call',
        desc: 'Owners ready to talk get a time on the calendar you already use, with the whole conversation attached, so you walk in knowing the property and what went wrong.',
      },
    ],
  },
  fit: {
    title: 'For management companies with owner leads that went quiet.',
    good: [
      'Independent residential property managers growing their doors, with owner proposals and inquiries that never turned into a signed agreement.',
      'Owners and leasing teams too busy with tenants and maintenance to follow up on every owner lead.',
      'Someone at your company who will take the owner calls it books.',
    ],
    notFit: [
      'Companies that need ads run for them.',
      'Companies that need a new website.',
      'Brand-new companies with no past owner leads or proposals to follow up on.',
    ],
  },
  guaranteeBooked: 'an owner call or property walkthrough',
  pricing: {
    bookItem: 'Owner calls booked on your calendar',
    payback: 'One new building under management can cover a year of the Follow-Up Employee plan.',
  },
  close: {
    requests: 'owner inquiries',
    company: 'management company',
  },
};

export default function PropertyManagement() {
  return <VerticalLanding content={PROPERTY_MANAGEMENT} />;
}
