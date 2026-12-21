import VerticalLanding from './VerticalLanding.jsx';
import { PAGE_META } from './seo.js';
import { LAKESIDE_HVAC_REACTIVATION } from './demoScenarios.js';

// /hvac: the one URL sales and ads use for residential heating and cooling companies.
// Layout, prices and the guarantee live in VerticalLanding; this is only the
// HVAC-specific copy. A focus vertical: it leads with old replacement estimates and
// lapsed maintenance customers, then new requests answered in minutes.
const HVAC = {
  slug: 'hvac',
  meta: PAGE_META.hvac,
  trade: 'HVAC',
  audience: 'For residential heating and cooling companies',
  headline: {
    lead: 'Turn old estimates into booked installs.',
    punch: 'We do the follow-up.',
  },
  subhead: <>We run an AI follow-up department for your HVAC company. It answers new service requests in minutes, chases open replacement quotes, and wakes up lapsed maintenance customers. Live in <span className="whitespace-nowrap">30 days</span>.</>,
  example: {
    title: 'October estimate. December check-in. Install booked.',
    body: "A homeowner gets a furnace replacement estimate in October and decides to squeeze one more winter out of the old one. Nobody at your company follows up; the techs are busy. Two months later, once the cold sets in, they get a check-in that sounds like your office. By lunch the install is on your calendar.",
    scenario: LAKESIDE_HVAC_REACTIVATION,
  },
  steps: {
    title: 'Wake up old estimates. Answer new requests. Book the visit.',
    lede: 'We build it and run it. Your team takes the visit. Everything it writes is trained on how your office actually talks to customers, so it reads like you sent it.',
    reactivation: true,
    items: [
      {
        title: 'Wake up old estimates',
        desc: 'We pull unsigned replacement estimates, lapsed maintenance-plan customers, and old leads out of ServiceTitan, Housecall Pro, Jobber, or your inbox, and follow up in your voice. Cold snaps and heat waves are when these come back.',
      },
      {
        title: 'Answer new requests',
        desc: 'New service and estimate requests from your website, Google, Local Services Ads, or Angi get a reply in about five minutes, day or night, even while your techs are out on calls.',
      },
      {
        title: 'Book the visit',
        desc: 'Homeowners ready to move get a time on the calendar you already use, with the whole conversation attached, so the tech who shows up knows the system and the history.',
      },
    ],
  },
  fit: {
    title: 'For HVAC companies with estimates that went quiet.',
    good: [
      'Residential HVAC companies with a backlog of unsigned replacement estimates, lapsed maintenance plans, or old leads in their CRM or job software.',
      'Owners losing jobs when requests sit unanswered: after hours, while techs are on calls, or in the rush of a heat wave or cold snap.',
      'Someone at your company who will show up to the visits it books.',
    ],
    notFit: [
      'Companies that need ads run for them.',
      'Companies that need a new website.',
      'Brand-new companies with no past estimates or customers to follow up with.',
    ],
  },
  guaranteeBooked: 'an estimate, service visit, or install',
  pricing: {
    bookItem: 'Visits booked on your calendar',
    payback: 'One closed system replacement can cover a year of the Follow-Up Employee plan.',
  },
  close: {
    requests: 'service and estimate requests',
    company: 'HVAC company',
  },
};

export default function Hvac() {
  return <VerticalLanding content={HVAC} />;
}
