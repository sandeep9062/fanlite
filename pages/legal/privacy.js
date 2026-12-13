import Head from "next/head";

export default function Privacy() {
  return (
    <>
      <Head>
        <title>Privacy Policy — Creator SaaS</title>
      </Head>
      <main className="min-h-screen px-4 py-16 mx-auto max-w-3xl bg-[#090A0F] text-white">
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#10B981]/[0.015] blur-3xl pointer-events-none" />

        <div className="relative">
          {/* Header */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#10B981]/10 border border-[#10B981]/20">
                <svg
                  className="w-5 h-5 text-[#10B981]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight">
                  Privacy Policy
                </h1>
                <p className="text-sm text-zinc-400">
                  Last updated: June 21, 2026
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              This Privacy Policy describes how Creator SaaS (&ldquo;we,&rdquo;
              &ldquo;our,&rdquo; or &ldquo;us&rdquo;) collects, uses, stores,
              shares, and protects the personal data of users (&ldquo;you&rdquo;
              or &ldquo;your&rdquo;) who access or use our Platform. We are
              committed to protecting your privacy and complying with the
              Digital Personal Data Protection Act, 2023 (DPDP Act) of India and
              the Information Technology (Reasonable Security Practices and
              Procedures and Sensitive Personal Data or Information) Rules,
              2011.
            </p>
          </div>

          {/* 1. Data Controller */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              1. Data Controller
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                Creator SaaS is the data fiduciary for the purposes of the DPDP
                Act. We determine the purposes and means of processing your
                Personal Data. For any data protection inquiries, you may
                contact our Data Protection Officer (DPO) at:
              </p>
              <div className="p-4 rounded-xl bg-[#12131A]/70 border border-white/[0.06]">
                <p className="text-zinc-300">
                  <strong className="text-zinc-100">
                    Data Protection Officer
                  </strong>
                  <br />
                  Email:{" "}
                  <a
                    href="mailto:dpo@creatorsaas.com"
                    className="text-[#10B981] hover:text-[#059669] transition-colors"
                  >
                    dpo@creatorsaas.com
                  </a>
                  <br />
                  Address: Mumbai, Maharashtra, India
                </p>
              </div>
            </div>
          </section>

          {/* 2. Information We Collect */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              2. Information We Collect
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                <strong className="text-zinc-100">
                  2.1 Information You Provide:
                </strong>
              </p>
              <ul className="pl-6 space-y-2 list-disc text-zinc-400">
                <li>
                  <strong>Account Information:</strong> Name, email address,
                  username, password, and profile picture when you register.
                </li>
                <li>
                  <strong>Creator Profile Information:</strong> Bio, social
                  media links, payment details including PAN card, bank account
                  number, IFSC code, and GST number (if applicable).
                </li>
                <li>
                  <strong>Content:</strong> All text, images, videos, and other
                  content you upload or publish on the Platform.
                </li>
                <li>
                  <strong>Communication:</strong> Messages you send to us via
                  email, support tickets, or other channels.
                </li>
              </ul>

              <p className="mt-4">
                <strong className="text-zinc-100">
                  2.2 Information Collected Automatically:
                </strong>
              </p>
              <ul className="pl-6 space-y-2 list-disc text-zinc-400">
                <li>
                  <strong>Device Information:</strong> IP address, browser type,
                  operating system, device identifiers, and language
                  preferences.
                </li>
                <li>
                  <strong>Usage Data:</strong> Pages visited, features used,
                  time spent on the Platform, referring URLs, and clickstream
                  data.
                </li>
                <li>
                  <strong>Cookies and Similar Technologies:</strong> We use
                  cookies, web beacons, and similar tracking technologies as
                  described in our Cookie Notice below.
                </li>
              </ul>

              <p className="mt-4">
                <strong className="text-zinc-100">
                  2.3 Information from Third Parties:
                </strong>
              </p>
              <ul className="pl-6 space-y-2 list-disc text-zinc-400">
                <li>
                  <strong>Payment Processors:</strong> Razorpay provides us with
                  payment confirmation, masked card details, and UPI mandate
                  status. We do not store full payment instrument details.
                </li>
                <li>
                  <strong>Authentication Services:</strong> If you use
                  third-party login services, we receive basic profile
                  information as authorized by you.
                </li>
              </ul>
            </div>
          </section>

          {/* 3. Data Governance and DPDP Compliance */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              3. Data Governance and DPDP Compliance
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                <strong className="text-zinc-100">
                  3.1 Lawful Basis for Processing:
                </strong>{" "}
                We process Personal Data only on the following lawful grounds as
                specified under the DPDP Act:
              </p>
              <ul className="pl-6 space-y-2 list-disc text-zinc-400">
                <li>
                  <strong>Consent:</strong> We obtain your explicit consent
                  before collecting and processing your Personal Data. You may
                  withdraw consent at any time.
                </li>
                <li>
                  <strong>Contractual Necessity:</strong> Processing is
                  necessary to perform our obligations under the Terms of
                  Service, including facilitating subscriptions and payouts.
                </li>
                <li>
                  <strong>Legal Obligation:</strong> Processing is necessary to
                  comply with applicable laws, including tax reporting,
                  anti-money laundering regulations, and lawful government
                  requests.
                </li>
              </ul>

              <p>
                <strong className="text-zinc-100">
                  3.2 Purpose Limitation:
                </strong>{" "}
                We collect Personal Data only for specified, clear, and lawful
                purposes. Your data is not processed in any manner incompatible
                with these purposes.
              </p>

              <p>
                <strong className="text-zinc-100">
                  3.3 Data Minimization:
                </strong>{" "}
                We collect only that Personal Data which is adequate, relevant,
                and necessary for the purposes for which it is processed.
              </p>

              <p>
                <strong className="text-zinc-100">
                  3.4 Storage Limitation:
                </strong>{" "}
                We retain Personal Data only for as long as necessary to fulfill
                the purposes for which it was collected, or as required by
                applicable law. Upon termination of your account, Personal Data
                is deleted within 30 days, subject to legal retention
                requirements (e.g., financial records retained for 8 years as
                per Indian tax laws).
              </p>

              <p>
                <strong className="text-zinc-100">3.5 Data Quality:</strong> We
                take reasonable steps to ensure that Personal Data is accurate,
                complete, and current. You have the right to update or correct
                your Personal Data at any time through your account settings.
              </p>

              <p>
                <strong className="text-zinc-100">3.6 Data Security:</strong> We
                implement appropriate technical and organizational measures to
                ensure the security of Personal Data, including:
              </p>
              <ul className="pl-6 space-y-2 list-disc text-zinc-400">
                <li>Encryption of data at rest using AES-256.</li>
                <li>Encryption of data in transit using TLS 1.3.</li>
                <li>
                  Access controls based on the principle of least privilege.
                </li>
                <li>Regular security audits and vulnerability assessments.</li>
                <li>Employee training on data protection and privacy.</li>
              </ul>
            </div>
          </section>

          {/* 4. Your Rights Under DPDP Act */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              4. Your Rights Under the DPDP Act
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                As a data principal under the DPDP Act, you have the following
                rights:
              </p>
              <ul className="pl-6 space-y-3 list-disc text-zinc-400">
                <li>
                  <strong>Right to Access:</strong> You have the right to obtain
                  confirmation from us as to whether we are processing your
                  Personal Data, and to request a summary of such data.
                </li>
                <li>
                  <strong>Right to Correction:</strong> You have the right to
                  correct any inaccurate or incomplete Personal Data we hold
                  about you.
                </li>
                <li>
                  <strong>Right to Deletion:</strong> You have the right to
                  request the deletion of your Personal Data, subject to certain
                  exceptions (e.g., legal retention requirements).
                </li>
                <li>
                  <strong>Right to Grievance Redressal:</strong> You have the
                  right to lodge a complaint with our Grievance Officer (see
                  Section 6 below).
                </li>
                <li>
                  <strong>Right to Nominate:</strong> You have the right to
                  nominate a person to exercise your rights in the event of your
                  death or incapacity.
                </li>
                <li>
                  <strong>Right to Withdraw Consent:</strong> You may withdraw
                  your consent at any time. Withdrawal of consent does not
                  affect the lawfulness of processing carried out prior to such
                  withdrawal.
                </li>
              </ul>
              <p className="mt-2">
                To exercise any of these rights, please contact us at{" "}
                <a
                  href="mailto:dpo@creatorsaas.com"
                  className="text-[#10B981] hover:text-[#059669] transition-colors"
                >
                  dpo@creatorsaas.com
                </a>
                . We will respond to your request within 30 days as required by
                the DPDP Act.
              </p>
            </div>
          </section>

          {/* 5. Cookies and Tracking */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              5. Cookies and Similar Technologies
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                We use cookies and similar technologies to enhance your
                experience on the Platform. Specifically:
              </p>
              <ul className="pl-6 space-y-2 list-disc text-zinc-400">
                <li>
                  <strong>Essential Cookies:</strong> Required for the Platform
                  to function properly. These include session cookies and CSRF
                  tokens.
                </li>
                <li>
                  <strong>Functional Cookies:</strong> Remember your preferences
                  and settings, such as language and theme.
                </li>
                <li>
                  <strong>Analytics Cookies:</strong> Help us understand how you
                  interact with the Platform to improve our services.
                </li>
              </ul>
              <p>
                You can manage cookie preferences through your browser settings.
                Disabling certain cookies may affect the functionality of the
                Platform.
              </p>
            </div>
          </section>

          {/* 6. Grievance Officer */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              6. Grievance Officer
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                As required under the Information Technology Act, 2000 and the
                DPDP Act, 2023, we have appointed a Grievance Officer to address
                any complaints or concerns regarding the processing of Personal
                Data.
              </p>
              <div className="p-4 rounded-xl bg-[#12131A]/70 border border-white/[0.06]">
                <p className="text-zinc-300">
                  <strong className="text-zinc-100">Grievance Officer</strong>
                  <br />
                  Email:{" "}
                  <a
                    href="mailto:grievance@creatorsaas.com"
                    className="text-[#10B981] hover:text-[#059669] transition-colors"
                  >
                    grievance@creatorsaas.com
                  </a>
                  <br />
                  Response Time: Within 24 hours of receipt
                  <br />
                  Resolution Time: Within 30 days as per DPDP Act
                </p>
              </div>
              <p className="mt-2">
                If you are not satisfied with our response, you may lodge a
                complaint with the Data Protection Board of India as established
                under the DPDP Act.
              </p>
            </div>
          </section>

          {/* 7. Data Sharing */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              7. Data Sharing and Third-Party Processors
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                We do not sell your Personal Data. We may share your data with
                the following categories of third parties:
              </p>
              <ul className="pl-6 space-y-2 list-disc text-zinc-400">
                <li>
                  <strong>Payment Processors:</strong> Razorpay Software Private
                  Ltd for payment processing and subscription management.
                </li>
                <li>
                  <strong>Cloud Infrastructure:</strong> AWS (Amazon Web
                  Services) for hosting and content delivery.
                </li>
                <li>
                  <strong>Analytics Providers:</strong> For aggregated,
                  anonymized usage analysis.
                </li>
                <li>
                  <strong>Legal Authorities:</strong> When required by law or in
                  response to valid legal process.
                </li>
              </ul>
              <p>
                All third-party processors are contractually bound to process
                data only on our instructions and to implement appropriate
                security measures.
              </p>
            </div>
          </section>

          {/* 8. International Transfers */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              8. Cross-Border Data Transfers
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                As permitted under the DPDP Act, we may transfer Personal Data
                to countries or territories that have been notified by the
                Central Government as providing an adequate level of data
                protection. For transfers to entities in other jurisdictions, we
                ensure appropriate safeguards are in place, including standard
                contractual clauses.
              </p>
            </div>
          </section>

          {/* 9. Data Retention */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              9. Data Retention Policy
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>We retain Personal Data for the following periods:</p>
              <ul className="pl-6 space-y-2 list-disc text-zinc-400">
                <li>
                  <strong>Account Data:</strong> Retained for the duration of
                  your account plus 30 days after deletion.
                </li>
                <li>
                  <strong>Financial Data:</strong> Retained for 8 years to
                  comply with Indian tax and accounting regulations.
                </li>
                <li>
                  <strong>Usage Analytics:</strong> Retained in aggregated form
                  indefinitely; personally identifiable usage data retained for
                  24 months.
                </li>
                <li>
                  <strong>Communication Records:</strong> Retained for 3 years
                  from the date of last communication.
                </li>
              </ul>
            </div>
          </section>

          {/* 10. Children's Privacy */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              10. Children's Privacy
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                The Platform is not intended for children under the age of 13.
                We do not knowingly collect Personal Data from children under
                13. If we become aware that a child under 13 has provided us
                with Personal Data, we will take steps to delete such
                information promptly. Users between 13 and 18 years of age may
                use the Platform only with parental consent.
              </p>
            </div>
          </section>

          {/* 11. Changes */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              11. Changes to This Privacy Policy
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                We may update this Privacy Policy from time to time. Material
                changes will be communicated via email or through a prominent
                notice on the Platform. Your continued use of the Platform after
                the effective date of the updated Privacy Policy constitutes
                your acceptance of the changes.
              </p>
            </div>
          </section>

          {/* Footer */}
          <div className="pt-8 mt-12 border-t border-white/[0.06]">
            <p className="text-xs leading-relaxed text-zinc-500">
              For any questions regarding this Privacy Policy or our data
              practices, please contact our Data Protection Officer at{" "}
              <a
                href="mailto:dpo@creatorsaas.com"
                className="text-[#10B981] hover:text-[#059669] transition-colors"
              >
                dpo@creatorsaas.com
              </a>
              .
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
