import Head from "next/head";

export default function ContentPolicy() {
  return (
    <>
      <Head>
        <title>Content Policy — Creator SaaS</title>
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
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight">
                  Content Policy
                </h1>
                <p className="text-sm text-zinc-400">
                  Last updated: June 21, 2026
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              This Content Policy (&ldquo;Policy&rdquo;) sets out the rules and
              guidelines governing all content published on the Creator SaaS
              Platform. It is designed to ensure compliance with the Information
              Technology Act, 2000 (IT Act), the Information Technology
              (Intermediary Guidelines and Digital Media Ethics Code) Rules,
              2021, and other applicable Indian laws. All Creators and users
              must adhere to this Policy without exception.
            </p>
          </div>

          {/* 1. Scope */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              1. Scope and Applicability
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                <strong className="text-zinc-100">1.1.</strong> This Policy
                applies to all content published, uploaded, streamed, or shared
                on the Platform by Creators, including but not limited to text
                posts, images, videos, audio recordings, livestreams, comments,
                direct messages, and any other form of user-generated content.
              </p>
              <p>
                <strong className="text-zinc-100">1.2.</strong> This Policy
                applies to all users of the Platform, including Creators and
                Fans. Violation of this Policy may result in content removal,
                account suspension, permanent ban, forfeiture of earnings, and
                referral to law enforcement authorities.
              </p>
              <p>
                <strong className="text-zinc-100">1.3.</strong> The Platform
                reserves the right to update this Policy at any time. Material
                changes will be communicated to users via email or platform
                notice. Continued use of the Platform after changes constitutes
                acceptance of the updated Policy.
              </p>
            </div>
          </section>

          {/* 2. Zero-Tolerance NSFW / Adult Content */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              2. Zero-Tolerance Policy on NSFW / Adult Content
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <div className="p-4 border rounded-xl border-red-900/50 bg-red-900/20">
                <p className="text-sm font-semibold text-red-400">
                  ⚠ Strict Prohibition — No Exceptions
                </p>
              </div>

              <p>
                <strong className="text-zinc-100">2.1.</strong> Creator SaaS
                maintains a strict zero-tolerance policy regarding NSFW (Not
                Safe For Work) and adult content. The Platform is intended
                exclusively for safe-for-work, family-friendly content.
              </p>

              <p>
                <strong className="text-zinc-100">2.2.</strong> The following
                types of content are strictly prohibited and will result in
                immediate and permanent account termination:
              </p>

              <ul className="pl-6 space-y-2 list-disc text-zinc-400">
                <li>
                  <strong>Pornography and Sexually Explicit Content:</strong>{" "}
                  Any visual, textual, or audio content depicting sexual acts,
                  genitalia, or explicit sexual activity. This includes
                  illustrations, animations, and AI-generated content.
                </li>
                <li>
                  <strong>Nudity:</strong> Full or partial nudity, including
                  exposed breasts, genitals, or buttocks. Exceptions may be made
                  for educational, artistic, or medical content on a
                  case-by-case basis, provided such content is clearly labeled
                  and not intended to be sexually arousing.
                </li>
                <li>
                  <strong>Sexualized Content:</strong> Content that is sexually
                  suggestive, includes sexual innuendo, or depicts sexual
                  positioning, even if no nudity is present.
                </li>
                <li>
                  <strong>Sexual Services:</strong> Offers for sexual services,
                  escort services, companionship, or any form of transactional
                  sexual activity.
                </li>
                <li>
                  <strong>Fetish Content:</strong> Content depicting or
                  promoting fetish activities, regardless of whether nudity is
                  involved.
                </li>
                <li>
                  <strong>Sexually Explicit Language:</strong> Detailed
                  descriptions of sexual acts in text, audio, or comments.
                </li>
                <li>
                  <strong>Adult Livestreams:</strong> Any livestream containing
                  or promoting adult content as defined above.
                </li>
              </ul>

              <p>
                <strong className="text-zinc-100">2.3.</strong>{" "}
                <em>No Graduated Enforcement:</em> Unlike other policy
                violations which may result in warnings or temporary
                suspensions, violations of the NSFW/Adult Content policy will
                result in immediate and permanent account termination without
                warning. All accrued earnings will be forfeited.
              </p>

              <p>
                <strong className="text-zinc-100">2.4.</strong>{" "}
                <em>Reporting:</em> Users may report suspected NSFW/adult
                content through the Platform's reporting mechanism or by
                emailing{" "}
                <a
                  href="mailto:abuse@creatorsaas.com"
                  className="text-[#10B981] hover:text-[#059669] transition-colors"
                >
                  abuse@creatorsaas.com
                </a>
                . All reports will be reviewed within 24 hours.
              </p>
            </div>
          </section>

          {/* 3. Prohibited Content Categories */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              3. Additional Prohibited Content Categories
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                In addition to NSFW/Adult content, the following categories of
                content are strictly prohibited:
              </p>

              <ul className="pl-6 space-y-3 list-disc text-zinc-400">
                <li>
                  <strong>Hate Speech and Harassment:</strong> Content that
                  promotes violence, incites hatred, or discriminates against
                  individuals or groups based on race, ethnicity, religion,
                  caste, gender, sexual orientation, disability, or any other
                  protected characteristic. This includes slurs, stereotypes,
                  and calls for violence.
                </li>
                <li>
                  <strong>Harassment and Bullying:</strong> Targeted abuse,
                  doxxing (publishing private information), stalking, or any
                  form of harassment directed at individuals.
                </li>
                <li>
                  <strong>Violent and Graphic Content:</strong> Content
                  depicting extreme violence, gore, animal cruelty, or graphic
                  injury. Educational or documentary content may be permitted
                  with appropriate warnings.
                </li>
                <li>
                  <strong>Terrorism and Extremism:</strong> Content that
                  promotes, supports, or glorifies terrorism, violent extremism,
                  or organized crime. This includes content produced by or
                  supporting organizations designated as terrorist by the
                  Government of India.
                </li>
                <li>
                  <strong>Illegal Activities:</strong> Content that promotes or
                  facilitates illegal activities, including drug abuse,
                  gambling, weapons trafficking, fraud, or money laundering.
                </li>
                <li>
                  <strong>Intellectual Property Infringement:</strong> Content
                  that violates copyright, trademark, patent, or other
                  intellectual property rights. This includes unauthorized use
                  of copyrighted music, images, video clips, and software.
                </li>
                <li>
                  <strong>Misinformation and Disinformation:</strong> Knowingly
                  false or misleading content that causes harm, including
                  medical misinformation, election interference, and conspiracy
                  theories that incite violence.
                </li>
                <li>
                  <strong>Impersonation:</strong> Pretending to be another
                  person, organization, or entity in a deceptive manner. Parody
                  and satire accounts must be clearly labeled.
                </li>
                <li>
                  <strong>Spam and Deceptive Practices:</strong> Unsolicited
                  bulk messages, fake engagement, misleading links, phishing
                  attempts, or any form of platform manipulation.
                </li>
                <li>
                  <strong>Self-Harm and Suicide:</strong> Content that promotes,
                  glorifies, or provides instructions for self-harm or suicide.
                  We may provide crisis resources in such cases.
                </li>
              </ul>
            </div>
          </section>

          {/* 4. IT Act Compliance */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              4. Information Technology Act, 2000 Compliance
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                <strong className="text-zinc-100">4.1.</strong> As an
                intermediary under Section 2(1)(w) of the IT Act, 2000, Creator
                SaaS complies with all provisions of the IT Act and the
                Information Technology (Intermediary Guidelines and Digital
                Media Ethics Code) Rules, 2021.
              </p>

              <p>
                <strong className="text-zinc-100">4.2.</strong> In compliance
                with Rule 3(1)(b) of the Intermediary Guidelines, 2021, the
                Platform prohibits the publication or transmission of:
              </p>
              <ul className="pl-6 space-y-2 list-disc text-zinc-400">
                <li>
                  Any content that belongs to another person and to which the
                  user does not have any right.
                </li>
                <li>
                  Content that is grossly harmful, harassing, blasphemous,
                  defamatory, obscene, pornographic, paedophilic, libellous,
                  invasive of another's privacy, hateful, or racially,
                  ethnically objectionable.
                </li>
                <li>Content that encourages money laundering or gambling.</li>
                <li>Content that is harmful to minors in any way.</li>
                <li>
                  Content that threatens the unity, integrity, defence,
                  security, or sovereignty of India.
                </li>
                <li>
                  Content that contains software viruses or any other computer
                  code designed to interrupt, destroy, or limit the
                  functionality of any computer resource.
                </li>
              </ul>

              <p>
                <strong className="text-zinc-100">4.3.</strong> The Platform
                shall remove or disable access to any content that is complained
                of as being in violation of the IT Act within 36 hours of
                receiving a complaint, as required under Rule 3(2) of the
                Intermediary Guidelines, 2021.
              </p>

              <p>
                <strong className="text-zinc-100">4.4.</strong> The Platform
                shall preserve the content and associated records for 180 days
                for investigation purposes, as required under Section 67C of the
                IT Act.
              </p>

              <p>
                <strong className="text-zinc-100">4.5.</strong> The Platform
                shall inform users about the consequences of violating the IT
                Act, including potential criminal liability under Sections 67,
                67A, and 67B of the IT Act, which prescribe imprisonment and
                fines for publishing obscene or sexually explicit content.
              </p>
            </div>
          </section>

          {/* 5. Grievance Mechanism */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              5. Grievance Redressal Mechanism
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                <strong className="text-zinc-100">5.1.</strong> As required
                under Rule 3(2) of the Intermediary Guidelines, 2021, the
                Platform has appointed a Grievance Officer to handle complaints
                regarding content violations.
              </p>

              <div className="p-4 rounded-xl bg-[#12131A]/70 border border-white/[0.06]">
                <p className="text-zinc-300">
                  <strong className="text-zinc-100">
                    Grievance Officer (Content)
                  </strong>
                  <br />
                  Email:{" "}
                  <a
                    href="mailto:abuse@creatorsaas.com"
                    className="text-[#10B981] hover:text-[#059669] transition-colors"
                  >
                    abuse@creatorsaas.com
                  </a>
                  <br />
                  Response Time: Within 24 hours
                  <br />
                  Resolution Time: Within 15 days
                </p>
              </div>

              <p>
                <strong className="text-zinc-100">5.2.</strong> Complaints must
                include the following information:
              </p>
              <ul className="pl-6 space-y-2 list-disc text-zinc-400">
                <li>Name and contact information of the complainant.</li>
                <li>
                  URL or specific identifier of the content being complained
                  about.
                </li>
                <li>
                  Description of how the content violates this Policy or
                  applicable law.
                </li>
                <li>Any supporting evidence or documentation.</li>
                <li>
                  A declaration that the information provided is true and
                  accurate.
                </li>
              </ul>

              <p>
                <strong className="text-zinc-100">5.3.</strong> The Grievance
                Officer shall acknowledge receipt of the complaint within 24
                hours and dispose of it within 15 days from the date of receipt.
              </p>
            </div>
          </section>

          {/* 6. Enforcement */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              6. Enforcement and Penalties
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                <strong className="text-zinc-100">6.1.</strong> Violations of
                this Content Policy will result in escalating enforcement
                actions, except for NSFW/Adult content violations which result
                in immediate permanent termination:
              </p>
              <ul className="pl-6 space-y-2 list-disc text-zinc-400">
                <li>
                  <strong>First Violation (non-NSFW):</strong> Content removal
                  and written warning.
                </li>
                <li>
                  <strong>Second Violation (non-NSFW):</strong> 7-day account
                  suspension and content removal.
                </li>
                <li>
                  <strong>Third Violation (non-NSFW):</strong> 30-day account
                  suspension and content removal.
                </li>
                <li>
                  <strong>Fourth Violation (non-NSFW):</strong> Permanent
                  account termination.
                </li>
                <li>
                  <strong>Any NSFW/Adult Violation:</strong> Immediate permanent
                  termination without warning.
                </li>
              </ul>

              <p>
                <strong className="text-zinc-100">6.2.</strong> The Platform
                reserves the right to bypass graduated enforcement and
                permanently terminate accounts for severe or egregious
                violations, including but not limited to content involving
                minors, terrorism, or threats to national security.
              </p>

              <p>
                <strong className="text-zinc-100">6.3.</strong> All content
                removal and account actions are logged and retained for a
                minimum of 180 days as required by the IT Act.
              </p>
            </div>
          </section>

          {/* 7. Appeals */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              7. Appeals Process
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                <strong className="text-zinc-100">7.1.</strong> Users may appeal
                content removal or account suspension decisions by emailing{" "}
                <a
                  href="mailto:appeals@creatorsaas.com"
                  className="text-[#10B981] hover:text-[#059669] transition-colors"
                >
                  appeals@creatorsaas.com
                </a>{" "}
                within 30 days of the enforcement action.
              </p>
              <p>
                <strong className="text-zinc-100">7.2.</strong> Appeals must
                include the reason for the appeal and any supporting evidence.
                The Platform will review the appeal and respond within 15 days.
              </p>
              <p>
                <strong className="text-zinc-100">7.3.</strong> Appeals of
                NSFW/Adult content violations will be reviewed by a senior
                content moderation team. If the appeal is successful, the
                account may be reinstated at the Platform's sole discretion.
              </p>
            </div>
          </section>

          {/* 8. Reporting */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-white">
              8. How to Report Violations
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                If you encounter content that violates this Policy, please
                report it immediately:
              </p>
              <ul className="pl-6 space-y-2 list-disc text-zinc-400">
                <li>
                  <strong>In-App Reporting:</strong> Use the
                  &ldquo;Report&rdquo; button available on all content items.
                </li>
                <li>
                  <strong>Email:</strong> Send details to{" "}
                  <a
                    href="mailto:abuse@creatorsaas.com"
                    className="text-[#10B981] hover:text-[#059669] transition-colors"
                  >
                    abuse@creatorsaas.com
                  </a>
                </li>
                <li>
                  <strong>Grievance Officer:</strong> For formal complaints as
                  per IT Act guidelines.
                </li>
              </ul>
              <p>
                All reports are treated confidentially. The Platform will not
                disclose the identity of the complainant without their consent,
                except as required by law.
              </p>
            </div>
          </section>

          {/* Footer */}
          <div className="pt-8 mt-12 border-t border-white/[0.06]">
            <p className="text-xs leading-relaxed text-zinc-500">
              For questions regarding this Content Policy, please contact our
              Grievance Officer at{" "}
              <a
                href="mailto:abuse@creatorsaas.com"
                className="text-[#10B981] hover:text-[#059669] transition-colors"
              >
                abuse@creatorsaas.com
              </a>
              .
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
