import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Mail, SlidersHorizontal, ArrowLeft, Globe, Lock } from 'lucide-react';
import { SEO } from '../components/SEO';
import { CONSULTANT_INFO } from '../data';
import { getPrivacyPolicySchema } from '../utils/seoSchemas';

interface PrivacyPolicyPageProps {
  onOpenCookiePreferences: () => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({
  onOpenCookiePreferences,
}) => {
  return (
    <div className="bg-[#080808] text-[#F5F2ED] min-h-screen">
      <SEO
        title="Privacy Policy | Aniket Dubey"
        description="Privacy Policy for aniketdubey.com covering personal data collection, cookie preferences, Consent Mode v2, security safeguards, retention, and regulatory disclosures for India, United States, and Canada."
        keywords="Privacy Policy, Aniket Dubey, Data Protection, DPDP Act 2023, CCPA, CPRA, PIPEDA, Cookie Preferences, Consent Mode"
        canonicalPath="/privacy-policy"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy' },
        ]}
        jsonLd={getPrivacyPolicySchema()}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-20">
        {/* Back link */}
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#A6A6A6] hover:text-[#D15301] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Header */}
        <header className="pb-8 border-b border-[#292929] space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#D15301]/10 border border-[#D15301]/30 text-[#D15301] text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Privacy &amp; Data Protection</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F5F2ED] tracking-tight">
            Privacy Policy
          </h1>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#A6A6A6]">
            <span>
              <strong className="text-[#F5F2ED]">Effective Date:</strong> December 13, 2026
            </span>
            <span>
              <strong className="text-[#F5F2ED]">Last Updated:</strong> December 13, 2026
            </span>
            <span>
              <strong className="text-[#F5F2ED]">Website:</strong> https://www.aniketdubey.com
            </span>
          </div>

          <p className="text-sm text-[#A6A6A6] leading-relaxed">
            This Privacy Policy explains how <strong className="text-[#F5F2ED]">{CONSULTANT_INFO.name}</strong> collects,
            uses, stores, discloses, and safeguards personal information when you visit{' '}
            <span className="text-[#F5F2ED]">aniketdubey.com</span>, submit a business enquiry, or use
            interactive tools on the website across <strong className="text-[#F5F2ED]">India, the United States, and Canada</strong>.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenCookiePreferences}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#121212] hover:bg-[#1a1a1a] border border-[#292929] hover:border-[#D15301]/50 text-xs font-semibold text-[#F5F2ED] transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#D15301]" />
              <span>Manage Cookie Preferences</span>
            </button>
            <a
              href={`mailto:${CONSULTANT_INFO.email}?subject=${encodeURIComponent('Privacy Request — aniketdubey.com')}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D15301]/10 hover:bg-[#D15301]/20 border border-[#D15301]/30 text-xs font-semibold text-[#D15301] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Privacy Contact: {CONSULTANT_INFO.email}</span>
            </a>
          </div>
        </header>

        {/* Policy Sections */}
        <div className="mt-10 space-y-10 text-sm text-[#A6A6A6] leading-relaxed">
          {/* 1 */}
          <section className="space-y-3" id="operator-identity">
            <h2 className="text-lg sm:text-xl font-bold text-[#F5F2ED]">
              1. Website Operator Identity &amp; Contact Details
            </h2>
            <p>
              This website is operated by <strong className="text-[#F5F2ED]">Aniket Dubey</strong>, an independent
              business advisory partner and IT contractor operating under the brand name{' '}
              <span className="text-[#F5F2ED]">Aniket Dubey / Dubey Conglomerate</span>.
            </p>
            <div className="p-4 rounded-xl bg-[#121212] border border-[#292929] text-xs space-y-1.5">
              <p>
                <strong className="text-[#F5F2ED]">Operator / Data Fiduciary / Controller:</strong> Aniket Dubey
              </p>
              <p>
                <strong className="text-[#F5F2ED]">Business Address:</strong> {CONSULTANT_INFO.address}
              </p>
              <p>
                <strong className="text-[#F5F2ED]">Privacy &amp; Grievance Email:</strong>{' '}
                <a href={`mailto:${CONSULTANT_INFO.email}`} className="text-[#D15301] hover:underline">
                  {CONSULTANT_INFO.email}
                </a>
              </p>
              <p>
                <strong className="text-[#F5F2ED]">Phone:</strong>{' '}
                <a href={`tel:${CONSULTANT_INFO.phone}`} className="text-[#F5F2ED] hover:text-[#D15301]">
                  {CONSULTANT_INFO.formattedPhone}
                </a>
              </p>
            </div>
          </section>

          {/* 2 */}
          <section className="space-y-3" id="scope">
            <h2 className="text-lg sm:text-xl font-bold text-[#F5F2ED]">
              2. Scope of This Privacy Policy
            </h2>
            <p>
              This policy covers personal information processed through <strong className="text-[#F5F2ED]">https://www.aniketdubey.com</strong>{' '}
              and <strong className="text-[#F5F2ED]">https://aniketdubey.com</strong>, including consultation enquiries,
              direct email or telephone enquiries referenced on the site, the optional AI Strategy Assistant,
              and optional Google Analytics measurement. It does not apply to separate websites operated by third
              parties that you visit via outbound links (such as Zoom Scheduler, Google Maps, LinkedIn, or Instagram).
            </p>
          </section>

          {/* 3 */}
          <section className="space-y-3" id="data-collected">
            <h2 className="text-lg sm:text-xl font-bold text-[#F5F2ED]">
              3. Categories of Personal Information Collected
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-[#F5F2ED]">Consultation &amp; Contact Form Information:</strong> Full name,
                business or company name (optional), business email address, contact phone number (optional),
                requested service area, and the business overview or message you enter.
              </li>
              <li>
                <strong className="text-[#F5F2ED]">AI Strategy Assistant Prompts:</strong> Questions you type into
                the optional floating chat widget (up to 2,000 characters per message). Please avoid entering
                confidential trade secrets, government IDs, payment details, or sensitive personal data into the chat.
              </li>
              <li>
                <strong className="text-[#F5F2ED]">Direct Communications:</strong> Information contained in emails you
                send to <a href={`mailto:${CONSULTANT_INFO.email}`} className="text-[#D15301] hover:underline">{CONSULTANT_INFO.email}</a>,
                phone calls, or consultation bookings made via Zoom Scheduler.
              </li>
            </ul>
          </section>

          {/* 4 */}
          <section className="space-y-3" id="automatic-collection">
            <h2 className="text-lg sm:text-xl font-bold text-[#F5F2ED]">
              4. Information Collected Automatically
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-[#F5F2ED]">Infrastructure &amp; Security Metadata:</strong> When you load pages
                or submit forms, Vercel hosting and API security handlers process standard connection metadata (IP
                address, browser user-agent, requested path, timestamp) to route traffic securely over HTTPS and
                prevent automated abuse. For rate-limiting and anti-spam duplicate checks, IP addresses and brief
                submission fingerprints are hashed with SHA-256 and held temporarily for up to 60 seconds.
              </li>
              <li>
                <strong className="text-[#F5F2ED]">Consent Preference Record:</strong> Your choice regarding analytics
                cookies is saved locally in your browser under <code className="text-[#F5F2ED]">aniketdubey_cookie_consent_v1</code>.
              </li>
              <li>
                <strong className="text-[#F5F2ED]">Optional Analytics Data:</strong> Only if you grant consent to
                Analytics cookies, Google Analytics (loaded via Google Tag Manager <code className="text-[#F5F2ED]">GTM-5JDLXWXJ</code>)
                collects aggregate usage signals such as pages visited, referral source, device/browser type, and
                approximate geographic region.
              </li>
            </ul>
          </section>

          {/* 5 */}
          <section className="space-y-3" id="collection-methods">
            <h2 className="text-lg sm:text-xl font-bold text-[#F5F2ED]">
              5. How Information Is Collected
            </h2>
            <p>
              Personal information is collected (a) directly from you when you fill out the contact form, write to
              us, or type into the AI Strategy Assistant; (b) automatically through secure web server and anti-abuse
              mechanisms; and (c) via analytics technologies only after you actively consent through the Cookie
              Consent banner or Preference Manager.
            </p>
          </section>

          {/* 6 */}
          <section className="space-y-3" id="purposes">
            <h2 className="text-lg sm:text-xl font-bold text-[#F5F2ED]">
              6. Purposes of Processing &amp; Legal Grounds
            </h2>
            <p>Personal information is processed strictly for specific, legitimate business purposes:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Reviewing, evaluating, and responding to consultation or business advisory enquiries.</li>
              <li>Preparing proposals, scheduling introductory discussions, and managing client correspondence.</li>
              <li>Providing automated general advisory responses in the AI Strategy Assistant upon request.</li>
              <li>Protecting the website and enquiry forms against spam, automated bots, and unauthorized access.</li>
              <li>Measuring aggregate site performance and traffic (solely where optional Analytics consent is granted).</li>
              <li>Complying with applicable statutory, tax, regulatory, or legal recordkeeping duties.</li>
            </ul>
            <p>
              Depending on your jurisdiction, processing relies on your explicit or affirmative consent (for example,
              optional analytics and voluntary enquiry submission), taking requested pre-contractual steps to respond
              to B2B/advisory requests, legitimate security and service-delivery interests, or compliance with legal obligations.
            </p>
          </section>

          {/* 7 */}
          <section className="space-y-3" id="cookies-consent">
            <h2 className="text-lg sm:text-xl font-bold text-[#F5F2ED]">
              7. Cookies, Tracking Technologies &amp; Consent Management
            </h2>
            <p>
              This website uses <strong className="text-[#F5F2ED]">Basic Google Consent Mode v2</strong> defaults. By
              default, all optional storage categories (<code className="text-[#F5F2ED]">analytics_storage</code>,{' '}
              <code className="text-[#F5F2ED]">functionality_storage</code>,{' '}
              <code className="text-[#F5F2ED]">personalization_storage</code>, and advertising parameters) are set to{' '}
              <code className="text-[#F5F2ED]">denied</code>, and Google Tag Manager (<code className="text-[#F5F2ED]">GTM-5JDLXWXJ</code>)
              does not load until you affirmatively click <strong className="text-[#F5F2ED]">Accept All</strong> or enable{' '}
              <strong className="text-[#F5F2ED]">Analytics Cookies</strong> in Manage Preferences.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs border border-[#292929]">
                <thead>
                  <tr className="bg-[#121212] text-[#F5F2ED]">
                    <th className="p-3 border border-[#292929]">Category</th>
                    <th className="p-3 border border-[#292929]">Technology / Storage</th>
                    <th className="p-3 border border-[#292929]">Default State</th>
                    <th className="p-3 border border-[#292929]">Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-3 border border-[#292929] font-semibold text-[#F5F2ED]">Strictly Necessary</td>
                    <td className="p-3 border border-[#292929]"><code>aniketdubey_cookie_consent_v1</code> (localStorage)</td>
                    <td className="p-3 border border-[#292929] text-emerald-400">Always Active</td>
                    <td className="p-3 border border-[#292929]">Remembers your consent decision without tracking identity.</td>
                  </tr>
                  <tr>
                    <td className="p-3 border border-[#292929] font-semibold text-[#F5F2ED]">Analytics (Optional)</td>
                    <td className="p-3 border border-[#292929]">Google Analytics via GTM (<code>GTM-5JDLXWXJ</code>; cookies such as <code>_ga</code>, <code>_ga_*</code>)</td>
                    <td className="p-3 border border-[#292929]">Off (Denied until consent)</td>
                    <td className="p-3 border border-[#292929]">Aggregate traffic &amp; navigation analytics. Loaded only after opt-in consent.</td>
                  </tr>
                  <tr>
                    <td className="p-3 border border-[#292929] font-semibold text-[#F5F2ED]">Advertising / Marketing</td>
                    <td className="p-3 border border-[#292929]">None deployed</td>
                    <td className="p-3 border border-[#292929]">Permanently Denied</td>
                    <td className="p-3 border border-[#292929]">Website does not run ad retargeting or behavioral advertising tags.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              You can modify or withdraw your analytics consent at any time using the{' '}
              <button
                type="button"
                onClick={onOpenCookiePreferences}
                className="text-[#D15301] hover:underline font-semibold cursor-pointer"
              >
                Cookie Preferences
              </button>{' '}
              control in the footer. Withdrawing consent updates Consent Mode to <code className="text-[#F5F2ED]">denied</code>,
              clears existing analytics cookies, and prevents Google Tag Manager from loading on subsequent page loads.
            </p>
          </section>

          {/* 8 */}
          <section className="space-y-3" id="third-party-services">
            <h2 className="text-lg sm:text-xl font-bold text-[#F5F2ED]">
              8. Third-Party Services, Infrastructure &amp; Processors
            </h2>
            <p>
              We rely on select third-party service providers solely to host, secure, deliver email communications,
              and operate requested features:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-[#F5F2ED]">Vercel &amp; Vercel Blob:</strong> Hosts the application, executes
                serverless API routes, and serves static media assets (images, brand logo, hero video).
              </li>
              <li>
                <strong className="text-[#F5F2ED]">Google Workspace / Gmail:</strong> Receives and stores enquiry
                emails sent to <code className="text-[#F5F2ED]">email@aniketdubey.com</code> and powers outbound replies.
                Depending on server configuration, enquiry mail dispatch may also route securely through TLS-authenticated
                email relay APIs (such as Resend or Brevo) solely for transmission.
              </li>
              <li>
                <strong className="text-[#F5F2ED]">Google Analytics &amp; Google Tag Manager:</strong> Activated strictly
                upon visitor analytics consent for aggregate website metrics. No enquiry PII is transmitted to analytics.
              </li>
              <li>
                <strong className="text-[#F5F2ED]">Google Gemini API (Server-Side AI Assistant):</strong> Processes chat
                questions submitted via the floating AI Strategy Assistant (<code className="text-[#F5F2ED]">/api/chat</code>).
                Conversations are not persisted in a site database by Aniket Dubey.
              </li>
              <li>
                <strong className="text-[#F5F2ED]">Google Fonts:</strong> Serves display and body web font stylesheets
                when your browser loads the site.
              </li>
              <li>
                <strong className="text-[#F5F2ED]">Upstash Redis (When Enabled):</strong> Temporarily stores SHA-256
                hashed rate-limit and anti-spam deduplication keys for up to 60 seconds.
              </li>
              <li>
                <strong className="text-[#F5F2ED]">Google Search Console:</strong> Used by the operator to monitor
                aggregate organic search indexing and technical crawl health without collecting individual visitor form data.
              </li>
              <li>
                <strong className="text-[#F5F2ED]">External Third-Party Links:</strong> Clicking links to Zoom Scheduler,
                Google Maps, LinkedIn, or Instagram takes you to third-party services governed by their independent privacy policies.
              </li>
            </ul>
            <p className="text-[#F5F2ED] font-medium">
              Personal information is never sold, rented, or disclosed to data brokers or third parties for behavioral advertising.
            </p>
          </section>

          {/* 9 */}
          <section className="space-y-3" id="international-transfers">
            <h2 className="text-lg sm:text-xl font-bold text-[#F5F2ED] flex items-center gap-2">
              <Globe className="w-5 h-5 text-[#D15301]" />
              <span>9. Cross-Border &amp; International Data Transfers</span>
            </h2>
            <p>
              Because Aniket Dubey operates from Durgapur, India and serves prospective clients across <strong className="text-[#F5F2ED]">India,
              the United States, and Canada</strong>—and because hosting, email, and AI infrastructure providers (including
              Vercel and Google) operate data centers primarily in the United States and globally—personal information
              you submit may be processed or stored outside your country or province of residence. In those jurisdictions,
              information may be subject to lawful access requests by courts, law enforcement, or regulatory authorities
              under local law. We rely on encrypted TLS transport and established cloud providers&apos; standard security
              commitments for cross-border operations.
            </p>
          </section>

          {/* 10 */}
          <section className="space-y-3" id="retention">
            <h2 className="text-lg sm:text-xl font-bold text-[#F5F2ED]">
              10. Data Retention &amp; Deletion Practices
            </h2>
            <p>
              Personal information is retained only for as long as reasonably necessary for the purpose collected or
              as required by law:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-[#F5F2ED]">Consultation Enquiries &amp; Emails:</strong> Retained in Google
                Workspace / Gmail for up to <strong className="text-[#F5F2ED]">24 months</strong> from the last
                meaningful communication, unless an active advisory engagement requires longer retention for project
                records, invoicing, or statutory/tax compliance, or until you request earlier manual deletion.
              </li>
              <li>
                <strong className="text-[#F5F2ED]">Anti-Spam &amp; Rate-Limit Hashes:</strong> Automatically expire
                after <strong className="text-[#F5F2ED]">60 seconds</strong>.
              </li>
              <li>
                <strong className="text-[#F5F2ED]">AI Strategy Assistant Session Messages:</strong> Held solely in active
                browser memory for the current view and cleared upon page reload or tab closure.
              </li>
              <li>
                <strong className="text-[#F5F2ED]">Consented Google Analytics Data:</strong> Retained according to the
                event-data retention window configured in Google Analytics Admin settings.
              </li>
            </ul>
            <p>
              Deletion requests are handled through <strong className="text-[#F5F2ED]">manual operator review and deletion</strong>{' '}
              from Google Workspace / email records upon verified request; there is no automated self-service deletion portal.
            </p>
          </section>

          {/* 11 */}
          <section className="space-y-3" id="security">
            <h2 className="text-lg sm:text-xl font-bold text-[#F5F2ED] flex items-center gap-2">
              <Lock className="w-5 h-5 text-[#D15301]" />
              <span>11. Security Safeguards</span>
            </h2>
            <p>
              Reasonable administrative, technical, and organizational safeguards are implemented to protect personal
              information from unauthorized access, disclosure, alteration, or misuse, including:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>HTTPS/TLS transport encryption with HTTP Strict Transport Security (HSTS).</li>
              <li>Strict Content Security Policy (CSP), <code className="text-[#F5F2ED]">X-Frame-Options: DENY</code>, and <code className="text-[#F5F2ED]">nosniff</code> headers.</li>
              <li>Origin-restricted API access, JSON payload size caps, strict input validation, and HTML template escaping.</li>
              <li>Server-side credential isolation (email SMTP credentials and API keys are never exposed in client code).</li>
              <li>Honeypot filtering, submission timing checks, and hashed rate-limiting against automated abuse.</li>
            </ul>
            <p>
              While safeguards are actively maintained, no method of internet transmission or electronic storage can be
              guaranteed 100% secure.
            </p>
          </section>

          {/* 12 */}
          <section className="space-y-3" id="children">
            <h2 className="text-lg sm:text-xl font-bold text-[#F5F2ED]">
              12. Children&apos;s Privacy
            </h2>
            <p>
              This website and its advisory services are intended for founders, entrepreneurs, executives, and adult
              business professionals (18 years of age or older). We do not knowingly solicit or collect personal
              information from children or minors under 18 (or under applicable digital consent thresholds such as 13
              in the United States or provincial age rules in Canada). If you believe a minor has submitted personal
              information through this website, please email{' '}
              <a href={`mailto:${CONSULTANT_INFO.email}`} className="text-[#D15301] hover:underline">{CONSULTANT_INFO.email}</a>{' '}
              so it can be promptly deleted.
            </p>
          </section>

          {/* 13 */}
          <section className="space-y-6" id="jurisdiction-disclosures">
            <h2 className="text-lg sm:text-xl font-bold text-[#F5F2ED]">
              13. Jurisdiction-Specific Privacy Rights &amp; Regulatory Disclosures
            </h2>

            {/* INDIA */}
            <div className="p-5 rounded-xl bg-[#121212] border border-[#292929] space-y-2.5">
              <h3 className="text-base font-bold text-[#F5F2ED]">
                A. India (DPDP Act, 2023; DPDP Rules, 2025; Information Technology Act, 2000)
              </h3>
              <p>
                For visitors and clients in India, digital personal data collected via this website is handled in
                alignment with the <strong className="text-[#F5F2ED]">Digital Personal Data Protection Act, 2023 (DPDP Act)</strong>,
                the <strong className="text-[#F5F2ED]">Digital Personal Data Protection Rules, 2025</strong> (observing their
                phased statutory commencement schedule), and applicable baseline security and intermediary/reasonable
                practice principles under the <strong className="text-[#F5F2ED]">Information Technology Act, 2000</strong>.
              </p>
              <p>
                Where applicable, Data Principals in India may exercise rights to: (i) obtain a summary of personal data
                processed and processing activities; (ii) request correction, completion, updating, or erasure of personal
                data; (iii) withdraw consent at any time for consent-based processing (including analytics via Cookie
                Preferences or enquiry withdrawal via email); (iv) access grievance redressal directly through the website
                operator; and (v) nominate another individual where operationalized under law.
              </p>
              <p>
                <strong className="text-[#F5F2ED]">Grievance Officer / Contact:</strong> Aniket Dubey —{' '}
                <a href={`mailto:${CONSULTANT_INFO.email}`} className="text-[#D15301] hover:underline">{CONSULTANT_INFO.email}</a>.
              </p>
            </div>

            {/* UNITED STATES */}
            <div className="p-5 rounded-xl bg-[#121212] border border-[#292929] space-y-2.5">
              <h3 className="text-base font-bold text-[#F5F2ED]">
                B. United States (Federal &amp; State Privacy Frameworks: CCPA/CPRA, VCDPA, CPA, CTDPA)
              </h3>
              <p>
                For visitors from the United States, data handling reflects U.S. federal truth-in-advertising and data
                security expectations (FTC principles) as well as transparency standards associated with state consumer
                privacy laws, including the California Consumer Privacy Act as amended by the CPRA (CCPA/CPRA), Virginia
                Consumer Data Protection Act (VCDPA), Colorado Privacy Act (CPA), and Connecticut Data Privacy Act (CTDPA).
              </p>
              <p>
                <strong className="text-[#F5F2ED]">Statutory Applicability &amp; Practice:</strong> Most U.S. state privacy
                statutes apply only to entities meeting specific revenue or consumer-volume thresholds (for example,
                California&apos;s $26.625 million gross revenue threshold, processing data of 100,000+ residents, or
                deriving 50%+ of revenue from selling/sharing personal data). As an independent consulting practice,
                Aniket Dubey does not sell personal information and does not share personal information for cross-context
                behavioral advertising—therefore a &ldquo;Do Not Sell or Share My Personal Information&rdquo; mechanism is not
                applicable. Nevertheless, U.S. visitors may request confirmation of whether personal information is held,
                request access, correction, or deletion of enquiry records, or request reconsideration/appeal of any
                declined request by contacting{' '}
                <a href={`mailto:${CONSULTANT_INFO.email}`} className="text-[#D15301] hover:underline">{CONSULTANT_INFO.email}</a>,
                without discrimination.
              </p>
            </div>

            {/* CANADA */}
            <div className="p-5 rounded-xl bg-[#121212] border border-[#292929] space-y-2.5">
              <h3 className="text-base font-bold text-[#F5F2ED]">
                C. Canada (PIPEDA, Alberta PIPA, BC PIPA, and Quebec Law 25)
              </h3>
              <p>
                Where personal information is collected from individuals or commercial contacts in Canada in the course
                of commercial advisory activities, practices are designed around the principles of Canada&apos;s{' '}
                <strong className="text-[#F5F2ED]">Personal Information Protection and Electronic Documents Act (PIPEDA)</strong>,
                as well as comparable private-sector principles under <strong className="text-[#F5F2ED]">Alberta PIPA</strong>,{' '}
                <strong className="text-[#F5F2ED]">British Columbia PIPA</strong>, and <strong className="text-[#F5F2ED]">Quebec Law 25</strong>{' '}
                (<em>Act respecting the protection of personal information in the private sector</em>).
              </p>
              <p>
                Specifically: (i) analytics technologies are deactivated by default until affirmative opt-in consent is
                provided; (ii) collection through enquiry forms is limited to data necessary to respond to your request;
                (iii) as disclosed in Section 9, personal information may be transferred and processed outside Canada
                (including in India and the United States); and (iv) individuals in Canada may request access to, or
                correction of, their personal information, withdraw consent, or raise privacy questions directly with
                Aniket Dubey (<a href={`mailto:${CONSULTANT_INFO.email}`} className="text-[#D15301] hover:underline">{CONSULTANT_INFO.email}</a>).
                If a concern remains unresolved, you may also contact the Office of the Privacy Commissioner of Canada
                (OPC) or the applicable provincial privacy commissioner (OIPC Alberta, OIPC BC, or the Commission
                d&apos;accès à l&apos;information du Québec).
              </p>
            </div>
          </section>

          {/* 14 */}
          <section className="space-y-3" id="privacy-requests">
            <h2 className="text-lg sm:text-xl font-bold text-[#F5F2ED]">
              14. How to Exercise Rights, Withdraw Consent, or Submit Privacy Requests
            </h2>
            <p>
              You may submit a request to access, correct, update, or erase personal information held by us, withdraw
              previous consent, or raise a privacy grievance by emailing:
            </p>
            <div className="p-4 rounded-xl bg-[#121212] border border-[#292929] text-xs space-y-2">
              <p>
                <strong className="text-[#F5F2ED]">Email:</strong>{' '}
                <a
                  href={`mailto:${CONSULTANT_INFO.email}?subject=${encodeURIComponent('Privacy Request — [Access / Correction / Deletion]')}`}
                  className="text-[#D15301] hover:underline font-semibold"
                >
                  {CONSULTANT_INFO.email}
                </a>
              </p>
              <p>
                <strong className="text-[#F5F2ED]">Suggested Subject Line:</strong>{' '}
                <span className="text-[#F5F2ED]">Privacy Request — [Access / Correction / Deletion / Grievance]</span>
              </p>
              <p>
                <strong className="text-[#F5F2ED]">Identity Verification:</strong> To protect against unauthorized
                disclosure or deletion, requests should be sent from the email address originally used for the enquiry,
                or include sufficient details (such as full name, approximate submission date, and reference ID) to
                verify identity before manual fulfillment.
              </p>
              <p>
                <strong className="text-[#F5F2ED]">Response Timelines:</strong> Initial acknowledgment is targeted within{' '}
                <strong className="text-[#F5F2ED]">5 business days</strong>, with substantive manual resolution targeted
                within <strong className="text-[#F5F2ED]">30 days</strong> (or any shorter window required by applicable law,
                with written notice if lawful verification or complexity requires extension).
              </p>
            </div>
          </section>

          {/* 15 */}
          <section className="space-y-3" id="breach-notification">
            <h2 className="text-lg sm:text-xl font-bold text-[#F5F2ED]">
              15. Security Incidents &amp; Breach Response
            </h2>
            <p>
              In the event of a suspected unauthorized access or personal data breach affecting information under our
              control, we will promptly contain the incident, investigate its scope, remediate technical vulnerabilities,
              and provide notifications to affected individuals and competent regulatory authorities where required by
              applicable law across India, the United States, or Canada.
            </p>
          </section>

          {/* 16 */}
          <section className="space-y-3" id="policy-updates">
            <h2 className="text-lg sm:text-xl font-bold text-[#F5F2ED]">
              16. Changes to This Privacy Policy
            </h2>
            <p>
              This Privacy Policy may be updated periodically to reflect operational, technical, or regulatory changes.
              When updates are made, the &ldquo;Last Updated&rdquo; date at the top of this page will be revised accordingly.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
