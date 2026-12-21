// Illustrative leads for the HeroDemo card, one per scenario, start to finish.
// The homepage and /roofing use Summit Roofing; each vertical landing page can pass
// its own. All companies and people here are made up.
//
// leadReplyTime is when the lead answers and the visit lands on the calendar. Unless a
// scenario sets requestTime and replyTime, the request is 8:30 PM and the reply 8:34 PM.
export const SUMMIT_ROOFING = {
  company: 'Summit Roofing',
  requestTitle: 'New quote request',
  leadName: 'Mark R.',
  request: 'Our roof is leaking near the back of the house on Oakley. Can someone take a look this week?',
  sender: 'Sarah at Summit Roofing',
  subject: 'Quick question about your roof estimate',
  reply: "Hi Mark — sorry to hear about the roof leak on Oakley. I can have someone look at it Thursday morning or Friday after 2. If water is coming in right now, reply and we'll put you first.",
  leadReply: 'Thursday morning works. Thanks for the quick reply.',
  leadReplyTime: '8:52 PM',
  bookedTitle: 'Meeting booked',
  booked: 'Thu 9:00 AM · Roof inspection with Mark R.',
};

// Homepage: the reactivation story. A roof replacement quote that went quiet in
// September, brought back by one follow-up in December. Same made-up company and
// homeowner as SUMMIT_ROOFING, so the two examples on the homepage read as one client.
export const SUMMIT_ROOFING_REACTIVATION = {
  company: 'Summit Roofing',
  header: 'Old quotes · Follow-up campaign',
  ariaLabel: 'Example: how a follow-up turns an old, unsigned quote into a booked appointment',
  requestTime: 'Sep 12',
  requestTitle: 'Quote sent, no answer',
  requestSource: 'Roof replacement, $14,200',
  leadName: 'Mark R.',
  request: "Thanks for the estimate. We need to think it over and we'll get back to you.",
  replyTime: 'Dec 9',
  replyTitle: 'Follow-up sent',
  replyBadge: '3 months later',
  sender: 'Sarah at Summit Roofing',
  subject: 'Your roof replacement quote',
  reply: "Hi Mark — checking back on the roof replacement quote from September. No pressure. If it's still on your list, I can have someone stop by to answer questions and go over your options. Want me to set that up?",
  leadReply: "Yes, we're ready to move forward. Can someone come by this week?",
  leadReplyTime: 'Dec 9',
  bookedTitle: 'Appointment booked',
  booked: 'Thu 9:00 AM · Final walkthrough and contract, Mark R.',
};

// /hvac: a furnace that quits on a freezing evening (the winter version; swap back to
// an AC call for summer). The system is old enough that the visit
// doubles as a replacement estimate, which is where the job value is.
export const LAKESIDE_HVAC = {
  company: 'Lakeside Heating & Cooling',
  requestTitle: 'New service request',
  leadName: 'Dana K.',
  request: "Our heat just went out and it's already down to 61° inside. The furnace is about 15 years old, so we might be ready to replace it. Can someone come out?",
  sender: 'Chris at Lakeside Heating & Cooling',
  subject: 'Getting someone out to look at your heat',
  reply: "Hi Dana — sorry the heat went out on you tonight. I can have a technician out tomorrow between 8 and 10 or after 1 to diagnose it and walk you through repair or replacement. If the house is getting too cold, reply and we'll put you first.",
  leadReply: '8 to 10 tomorrow works. Thank you!',
  leadReplyTime: '8:41 PM',
  bookedTitle: 'Visit booked',
  booked: 'Wed 8–10 AM · Furnace diagnostic and replacement estimate, Dana K.',
};

// /hvac: the reactivation story. A furnace replacement estimate from October that the
// homeowner sat on, brought back by one check-in once the cold set in.
export const LAKESIDE_HVAC_REACTIVATION = {
  company: 'Lakeside Heating & Cooling',
  header: 'Open estimates · Follow-up campaign',
  ariaLabel: 'Example: how a follow-up turns an old furnace replacement estimate into a booked install',
  requestTime: 'Oct 3',
  requestTitle: 'Estimate sent, no answer',
  requestSource: 'Furnace replacement, $7,800',
  leadName: 'Dana K.',
  request: "Thanks for coming out. We're going to try to get one more winter out of the old one.",
  replyTime: 'Dec 9',
  replyTitle: 'Follow-up sent',
  replyBadge: '2 months later',
  sender: 'Chris at Lakeside Heating & Cooling',
  subject: 'Checking in on your furnace',
  reply: "Hi Dana — checking in now that the cold has set in. How is the old furnace holding up? If it's been struggling, your replacement estimate from October still stands, and I can get an install on the calendar before the next cold snap.",
  leadReply: "It's been making a terrible noise. Let's do it. What do you have next week?",
  leadReplyTime: 'Dec 9',
  bookedTitle: 'Install booked',
  booked: 'Tue 8:00 AM · Furnace replacement, Dana K.',
};

// /property-management: an owner lead. A landlord asked for a management proposal in
// August, decided to self-manage, and is ready to hand it off after a hard first winter.
// The company and people are made up; not to be confused with any real client.
export const NORTHSIDE_PM_REACTIVATION = {
  company: 'Northside Property Management',
  header: 'Owner proposals · Follow-up campaign',
  ariaLabel: 'Example: how a follow-up turns an old management proposal into a booked owner call',
  requestTime: 'Aug 14',
  requestTitle: 'Proposal sent, no answer',
  requestSource: '4-flat, Logan Square',
  leadName: 'Dan P.',
  request: "Thanks for the proposal. We're going to try managing it ourselves for now.",
  replyTime: 'Dec 9',
  replyTitle: 'Follow-up sent',
  replyBadge: '4 months later',
  sender: 'Erin at Northside Property Management',
  subject: 'Checking in on your 4-flat',
  reply: "Hi Dan — checking in on the 4-flat in Logan Square. A lot of owners find the first winter of self-managing is the hard part. If it's been more work than expected, I'm happy to walk through what we'd take off your plate. Want to grab 15 minutes this week?",
  leadReply: 'Honestly, yes. The boiler alone has been a nightmare. Thursday works.',
  leadReplyTime: 'Dec 9',
  bookedTitle: 'Owner call booked',
  booked: 'Thu 2:00 PM · Management consult, Dan P. (4-flat)',
};

// /plumbing: a water heater that gives out on a weeknight. Not a burst pipe -- those
// get a phone call, not a web form -- but a leaking, 12-year-old tank is a real form
// lead, and the visit doubles as a replacement estimate.
export const HALSTED_PLUMBING = {
  company: 'Halsted Plumbing',
  requestTitle: 'New service request',
  leadName: 'Jen M.',
  request: "Our water heater is leaking from the bottom and we have no hot water. It's about 12 years old. Can someone come out tomorrow?",
  sender: 'Mike at Halsted Plumbing',
  subject: 'Getting your hot water back',
  reply: "Hi Jen — sorry about the water heater. I can have a plumber out tomorrow between 8 and 10 or after 1 to check it and walk you through repair or replacement. If the leak is getting worse, shut the cold water valve on top of the tank and reply, and we'll put you first.",
  leadReply: '8 to 10 works. Thanks!',
  leadReplyTime: '8:44 PM',
  bookedTitle: 'Visit booked',
  booked: 'Wed 8–10 AM · Water heater replacement estimate, Jen M.',
};

// /medspa: a first-time Botox inquiry from someone browsing in the evening. The reply
// answers warmly but leaves the clinical side and pricing to the consult, which is
// how a med spa front desk handles it and keeps the agent out of medical advice.
export const WELLS_STREET_AESTHETICS = {
  company: 'Wells Street Aesthetics',
  requestTitle: 'New consult request',
  leadName: 'Priya S.',
  request: "Hi! I've never done Botox and I'm curious about my forehead lines. What does it cost, and do you have anything this week?",
  sender: 'Alexis at Wells Street Aesthetics',
  subject: 'Your first Botox consult',
  reply: "Hi Priya — thanks for reaching out! Lots of our clients start right where you are. The first step is a complimentary consult with one of our nurse injectors, who will talk through your goals and pricing. I have Thursday at 5:30 or Saturday at 11. Would either work?",
  leadReply: 'Saturday at 11 please!',
  leadReplyTime: '8:47 PM',
  bookedTitle: 'Consult booked',
  booked: 'Sat 11:00 AM · New-client Botox consult, Priya S.',
};
