import Head from "next/head";

export default function Terms() {
  return (
    <>
      <Head>
        <title>Terms of Service — Creator SaaS</title>
      </Head>
      <main className="min-h-screen px-12 py-16 mx-auto max-w-full bg-[#090A0F] text-white">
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
                  Terms of Service
                </h1>
                <p className="text-sm text-zinc-400">
                  Last updated: June 21, 2026
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              These Terms of Service (&ldquo;Terms&rdquo;) govern your use of
              the Creator SaaS platform, including all features, content, and
              services offered through our website and associated applications.
              By accessing or using the Platform, you agree to be bound by these
              Terms. If you do not agree, you must not use the Platform.
            </p>
          </div>

          {/* 1. Definitions */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              1. Definitions
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                <strong className="text-zinc-100">1.1.</strong>{" "}
                &ldquo;Platform&rdquo; means the Creator SaaS website,
                applications, APIs, and all associated services operated by us.
              </p>
              <p>
                <strong className="text-zinc-100">1.2.</strong>{" "}
                &ldquo;Creator&rdquo; means any user who registers an account
                and publishes content on the Platform with the intention of
                receiving subscriptions or payments from fans.
              </p>
              <p>
                <strong className="text-zinc-100">1.3.</strong>{" "}
                &ldquo;Fan&rdquo; or &ldquo;Subscriber&rdquo; means any user who
                subscribes to a Creator's content by paying a recurring fee.
              </p>
              <p>
                <strong className="text-zinc-100">1.4.</strong>{" "}
                &ldquo;Content&rdquo; means any text, images, videos, audio,
                livestreams, or other materials uploaded, published, or shared
                by a Creator on the Platform.
              </p>
              <p>
                <strong className="text-zinc-100">1.5.</strong> &ldquo;UPI
                AutoPay Mandate&rdquo; means a recurring payment instruction
                authorized by a Fan through the Unified Payments Interface (UPI)
                system, enabling automatic debits at regular intervals for
                subscription fees.
              </p>
              <p>
                <strong className="text-zinc-100">1.6.</strong>{" "}
                &ldquo;Subscription Period&rdquo; means the recurring billing
                cycle (monthly, quarterly, or annual) during which a Fan has
                access to a Creator's premium content.
              </p>
              <p>
                <strong className="text-zinc-100">1.7.</strong> &ldquo;Service
                Fees&rdquo; means the fees charged by the Platform for
                processing payments and providing the infrastructure for
                Creators to publish and monetize content.
              </p>
              <p>
                <strong className="text-zinc-100">1.8.</strong> &ldquo;Personal
                Data&rdquo; means any information relating to an identified or
                identifiable natural person as defined under the Digital
                Personal Data Protection Act, 2023 (DPDP Act) of India.
              </p>
            </div>
          </section>

          {/* 2. Account Registration */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              2. Account Registration and Eligibility
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                <strong className="text-zinc-100">2.1.</strong> You must be at
                least 18 years of age to register for a Creator account. Fans
                must be at least 13 years of age, and those between 13 and 18
                must have parental consent.
              </p>
              <p>
                <strong className="text-zinc-100">2.2.</strong> You agree to
                provide accurate, current, and complete information during the
                registration process and to update such information to keep it
                accurate, current, and complete.
              </p>
              <p>
                <strong className="text-zinc-100">2.3.</strong> You are solely
                responsible for maintaining the confidentiality of your login
                credentials and for all activities that occur under your
                account. You must notify us immediately of any unauthorized use
                of your account.
              </p>
              <p>
                <strong className="text-zinc-100">2.4.</strong> We reserve the
                right to suspend or terminate any account that violates these
                Terms or applicable laws, including the Information Technology
                Act, 2000 (IT Act) and the DPDP Act, 2023.
              </p>
            </div>
          </section>

          {/* 3. UPI AutoPay Mandates */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              3. Recurring Payments and UPI AutoPay Mandates
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                <strong className="text-zinc-100">3.1.</strong> All subscription
                payments on the Platform are processed through Razorpay and the
                UPI AutoPay system as mandated by the National Payments
                Corporation of India (NPCI).
              </p>
              <p>
                <strong className="text-zinc-100">3.2.</strong> By subscribing
                to a Creator, a Fan authorizes the creation of a UPI AutoPay
                mandate for recurring debits from their bank account at the
                specified frequency and amount.
              </p>
              <p>
                <strong className="text-zinc-100">3.3.</strong> UPI AutoPay
                mandates are subject to the following limits and conditions as
                per NPCI guidelines:
              </p>
              <ul className="pl-6 space-y-2 list-disc text-zinc-400">
                <li>
                  Mandates up to ₹15,000 may be processed without additional
                  authentication (transactional 3FA).
                </li>
                <li>
                  Mandates exceeding ₹15,000 require additional factor
                  authentication at each billing cycle.
                </li>
                <li>
                  Fans may revoke or cancel a UPI AutoPay mandate at any time
                  through their UPI app or by contacting their bank.
                </li>
                <li>
                  The Platform will honor all cancellation requests within 1
                  business day of receipt.
                </li>
              </ul>
              <p>
                <strong className="text-zinc-100">3.4.</strong> Cancellation of
                a UPI AutoPay mandate will stop future billing. Access to
                premium content will continue until the end of the current
                billing period. No refunds will be issued for partial billing
                periods.
              </p>
              <p>
                <strong className="text-zinc-100">3.5.</strong> The Platform
                reserves the right to retry failed payments up to 3 times within
                7 days. If all retries fail, the subscription will be
                automatically cancelled.
              </p>
            </div>
          </section>

          {/* 4. Creator Obligations */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              4. Creator Obligations and Payouts
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                <strong className="text-zinc-100">4.1.</strong> Creators must
                provide accurate PAN card details, bank account information, and
                KYC documentation for payout processing as required by Indian
                tax and banking regulations.
              </p>
              <p>
                <strong className="text-zinc-100">4.2.</strong> Payouts are
                processed on a monthly basis via NEFT/IMPS to the registered
                bank account, subject to a minimum threshold of ₹500.
              </p>
              <p>
                <strong className="text-zinc-100">4.3.</strong> The Platform
                charges a service fee of 10% of all subscription revenue.
                Applicable GST will be deducted as per Indian tax laws.
              </p>
              <p>
                <strong className="text-zinc-100">4.4.</strong> Creators are
                responsible for filing and paying all applicable taxes on income
                earned through the Platform, including income tax and GST where
                applicable.
              </p>
            </div>
          </section>

          {/* 5. Content Policy */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              5. Content Restrictions and Compliance
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                <strong className="text-zinc-100">5.1.</strong> Creators are
                solely responsible for all Content they publish. The Platform
                does not pre-screen Content but reserves the right to review,
                remove, or restrict access to any Content that violates these
                Terms.
              </p>
              <p>
                <strong className="text-zinc-100">5.2.</strong> The following
                Content is strictly prohibited:
              </p>
              <ul className="pl-6 space-y-2 list-disc text-zinc-400">
                <li>
                  <strong>NSFW / Adult Content:</strong> Any sexually explicit
                  material, pornography, nudity, or content of a sexual nature
                  is strictly prohibited. This includes, but is not limited to,
                  explicit images, videos, audio, text, and livestreams.
                </li>
                <li>
                  Hate speech, harassment, bullying, or content that promotes
                  violence or discrimination.
                </li>
                <li>
                  Content that infringes on intellectual property rights,
                  including copyright, trademark, or patent rights.
                </li>
                <li>
                  Content that promotes illegal activities, drug abuse, or
                  gambling.
                </li>
                <li>
                  Misinformation, deceptive content, or impersonation of another
                  person or entity.
                </li>
                <li>
                  Content that violates the Information Technology (Intermediary
                  Guidelines and Digital Media Ethics Code) Rules, 2021.
                </li>
              </ul>
              <p>
                <strong className="text-zinc-100">5.3.</strong> Violation of
                these Content restrictions may result in immediate account
                suspension, forfeiture of earnings, and referral to law
                enforcement authorities as required by the IT Act, 2000.
              </p>
            </div>
          </section>

          {/* 6. Data Protection */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              6. Data Protection and Privacy
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                <strong className="text-zinc-100">6.1.</strong> We collect,
                store, and process Personal Data in accordance with our Privacy
                Policy and the Digital Personal Data Protection Act, 2023 (DPDP
                Act).
              </p>
              <p>
                <strong className="text-zinc-100">6.2.</strong> Creators are
                data fiduciaries with respect to Personal Data collected from
                their Fans. Creators must comply with all applicable data
                protection laws, including the DPDP Act, when processing such
                data.
              </p>
              <p>
                <strong className="text-zinc-100">6.3.</strong> The Platform
                implements appropriate technical and organizational measures to
                protect Personal Data, including encryption at rest and in
                transit, access controls, and regular security audits.
              </p>
              <p>
                <strong className="text-zinc-100">6.4.</strong> Users have the
                right to access, correct, delete, and port their Personal Data
                in accordance with the DPDP Act. Requests may be submitted to
                our Data Protection Officer at the contact details provided in
                the Privacy Policy.
              </p>
            </div>
          </section>

          {/* 7. Termination */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              7. Termination
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                <strong className="text-zinc-100">7.1.</strong> Either party may
                terminate this agreement at any time. Creators may delete their
                account through the dashboard settings. Fans may cancel
                subscriptions at any time.
              </p>
              <p>
                <strong className="text-zinc-100">7.2.</strong> We reserve the
                right to suspend or terminate access to the Platform immediately
                without prior notice if you breach these Terms or violate
                applicable laws.
              </p>
              <p>
                <strong className="text-zinc-100">7.3.</strong> Upon
                termination, your right to use the Platform will cease
                immediately. Content may be retained for up to 30 days for
                backup purposes before permanent deletion.
              </p>
            </div>
          </section>

          {/* 8. Limitation of Liability */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              8. Limitation of Liability
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                <strong className="text-zinc-100">8.1.</strong> The Platform is
                provided on an &ldquo;as is&rdquo; and &ldquo;as
                available&rdquo; basis. We make no warranties, express or
                implied, regarding the availability, reliability, or suitability
                of the Platform.
              </p>
              <p>
                <strong className="text-zinc-100">8.2.</strong> To the maximum
                extent permitted by applicable law, the Platform shall not be
                liable for any indirect, incidental, special, or consequential
                damages arising out of or in connection with your use of the
                Platform.
              </p>
              <p>
                <strong className="text-zinc-100">8.3.</strong> Our total
                liability for any claims under these Terms shall not exceed the
                total amount of service fees paid by you in the 12 months
                preceding the claim.
              </p>
            </div>
          </section>

          {/* 9. Governing Law */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              9. Governing Law and Dispute Resolution
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                <strong className="text-zinc-100">9.1.</strong> These Terms
                shall be governed by and construed in accordance with the laws
                of India.
              </p>
              <p>
                <strong className="text-zinc-100">9.2.</strong> Any disputes
                arising out of or relating to these Terms shall first be
                attempted to be resolved through informal negotiation. If the
                dispute cannot be resolved within 30 days, it shall be referred
                to binding arbitration in accordance with the Arbitration and
                Conciliation Act, 1996.
              </p>
              <p>
                <strong className="text-zinc-100">9.3.</strong> The arbitration
                shall be conducted in English in Mumbai, India, by a sole
                arbitrator appointed by mutual agreement of the parties.
              </p>
            </div>
          </section>

          {/* Footer */}
          <div className="pt-8 mt-12 border-t border-white/[0.06]">
            <p className="text-xs leading-relaxed text-zinc-500">
              For any questions regarding these Terms, please contact us at{" "}
              <a
                href="mailto:legal@creatorsaas.com"
                className="text-[#10B981] hover:text-[#059669] transition-colors"
              >
                legal@creatorsaas.com
              </a>
              .
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
