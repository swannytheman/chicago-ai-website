import { Link } from 'react-router-dom';
import { LegalPage, Section, Bullets } from './LegalPage.jsx';
import { PAGE_META } from './seo.js';
import { CONTACT_EMAIL } from './siteConfig.js';

const mailto = `mailto:${CONTACT_EMAIL}`;

export default function Terms() {
  return (
    <LegalPage
      meta={PAGE_META.terms}
      title="Terms of Use"
      intro="These terms cover your use of this website. They are short on purpose. Paid work is a separate agreement and is not governed by this page."
    >
      <Section n={1} title="About these terms">
        <p>
          This website is operated by The Chicago AI Group. By using it you agree to what is on this page. If you do
          not, please stop using the site.
        </p>
      </Section>

      <Section n={2} title="What this site is">
        <p>
          It is an informational site for our AI sales-agent service, and a way for interested businesses to get in
          touch. Everything on it — the descriptions, the plan pricing, the timelines — is here to tell you what we do
          and help you decide whether to talk to us.
        </p>
      </Section>

      <Section n={3} title="No account, and nothing here is the paid product">
        <p>
          Browsing the site does not create an account. Neither does requesting the free email demo or booking a
          call: they are ways to see how we work and to talk to us, not the service itself.
        </p>
        <p>
          <strong>Paid work begins only after a separate written agreement or invoice</strong> between us. That agreement,
          not this page, sets out what we deliver, what it costs, and any commitments we make about the work.
        </p>
      </Section>

      <Section n={4} title="Using the site responsibly">
        <p>Please do not:</p>
        <Bullets items={[
          'Submit our forms repeatedly or automatically, or use them to send anyone unsolicited email.',
          "Enter someone else's personal details, or an email address you are not entitled to use.",
          'Try to break, overload, probe or gain unauthorised access to the site or the services behind it.',
          'Scrape or copy the site to reproduce it elsewhere.',
        ]} />
        <p>We may block access if the site is being misused.</p>
      </Section>

      <Section n={5} title="Our content">
        <p>
          The text, design, graphics and logo on this site belong to The Chicago AI Group, except where they belong to
          someone else — client names and logos are the property of those companies and appear with permission. You may
          read and share the pages. You may not republish them as your own or use our name or branding to suggest a
          relationship that does not exist.
        </p>
      </Section>

      <Section n={6} title="The site is provided as it is">
        <p>
          We work to keep this site accurate and available, but we provide it <strong>as is</strong>, without warranties of
          any kind. We do not promise it will always be up, error-free, or that any figure or example on it will match
          your own results.
        </p>
        <p>
          Any commitment about outcomes applies only to paid work and only as written into the agreement we sign with
          you. The guarantee described with our pricing works that way too, and it covers the Follow-Up and Multiple
          Locations plans: if the 30-day build does not recover or book at least 10 opportunities from your existing
          leads, we keep working at no charge until it does. We&apos;ll keep working for up to 60 extra days. An
          opportunity means a past lead or customer replies wanting to move forward, or books an appointment. Your
          monthly fee starts once we reach 10. Your team still closes the jobs. Setup guarantee: If any part of the setup does
          not work as described in the written scope provided at kickoff, and the client reports it within 14 days of
          go-live, we will fix it at no charge within 5 business days of the report. If we cannot fix it in that time,
          we will refund the setup fee in full, and the service and any monthly billing will end. Refunds cover the
          setup fee only, not monthly fees already paid. These terms are confirmed in your client agreement.
        </p>
      </Section>

      <Section n={7} title="Limitation of liability">
        <p>
          To the extent the law allows, The Chicago AI Group is not liable for indirect, incidental, or consequential
          losses arising from your use of this website, or from your inability to use it.
        </p>
        <p>
          This section is about the website. It does not limit anything we owe you under a signed agreement for paid
          work, which has its own terms.
        </p>
      </Section>

      <Section n={8} title="Links to other services">
        <p>
          Some links take you off this site, most notably to Calendly for scheduling. We do not control those services
          and are not responsible for them. Their own terms and privacy policies apply once you are there.
        </p>
      </Section>

      <Section n={9} title="Changes">
        <p>
          We may update these terms. The date at the top of this page will change when we do, and the current version
          is the one that applies.
        </p>
      </Section>

      <Section n={10} title="Governing law">
        <p>
          These terms are governed by the laws of the State of Illinois, USA, without regard to its conflict-of-law
          rules.
        </p>
      </Section>

      <Section n={11} title="How to reach us">
        <p>
          Questions about these terms: email{' '}
          <a href={mailto} className="text-emerald-700 hover:text-emerald-800 underline">{CONTACT_EMAIL}</a> or use the{' '}
          <Link to="/contact" className="text-emerald-700 hover:text-emerald-800 underline">Contact page</Link>.
        </p>
        <p className="text-zinc-600">See also our <Link to="/privacy" className="text-emerald-700 hover:text-emerald-800 underline">Privacy Policy</Link>.</p>
      </Section>
    </LegalPage>
  );
}
