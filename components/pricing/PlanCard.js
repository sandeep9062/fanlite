import useScrollReveal from "../hooks/useScrollReveal";

/* ===== ICONS ===== */
function CheckIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}

function CrossIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
        d="M6 18L18 6M6 6l12 12"
      />
    </svg>
  );
}

function RupeeIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 4h12M6 9h12M15.5 4c0 4-3 5-6 5h-.5l7 11"
      />
    </svg>
  );
}

/* Formats an integer rupee amount for display. */
const rupees = (value) => value.toLocaleString("en-IN");

export default function PlanCard({ plan, billing, delay = 0 }) {
  const ref = useScrollReveal(0.01);
  const isYearly = billing === "yearly";
  const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;

  /* The effective monthly cost when paying annually (2 months free). */
  const monthlyEquivalent = isYearly
    ? Math.round(plan.yearlyPrice / 12)
    : plan.monthlyPrice;
  const yearlySaving = plan.monthlyPrice * 12 - plan.yearlyPrice;

  const featured = Boolean(plan.highlight);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal-scale relative flex flex-col h-full rounded-3xl transition-all duration-300 ${
        featured
          ? "bg-[#121318] text-white border border-white/[0.08] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.5)] lg:mt-[-1rem] lg:mb-4"
          : "bg-white border border-[#13140F]/[0.07] shadow-[0_10px_40px_-24px_rgba(19,20,15,0.25)] hover:shadow-[0_20px_50px_-24px_rgba(19,20,15,0.3)]"
      }`}
    >
      {/* Highlight ribbon */}
      {featured && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-[#10B981] text-white shadow-lg shadow-[#10B981]/25 whitespace-nowrap">
          <span className="font-mono text-[10px] font-bold tracking-[0.12em] uppercase">
            {plan.highlight}
          </span>
        </div>
      )}

      <div className="flex flex-col flex-1 p-7 md:p-8">
        {/* Plan name + fee headline */}
        <div className="flex items-baseline justify-between gap-3">
          <h3
            className={`font-sans text-xl font-[900] tracking-[-0.02em] ${
              featured ? "text-white" : "text-[#13140F]"
            }`}
          >
            {plan.name}
          </h3>
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[10px] font-bold tracking-[0.1em] uppercase ${
              plan.platformFee === 0
                ? "bg-[#E8A33D]/[0.12] text-[#B5761B]"
                : featured
                  ? "bg-[#10B981]/[0.14] text-[#34D399]"
                  : "bg-[#0E7C5A]/[0.08] text-[#0E7C5A]"
            }`}
          >
            <RupeeIcon className="w-3 h-3" />
            {plan.platformFee === 0 ? "No cut" : `${plan.platformFee}% cut`}
          </span>
        </div>

        <p
          className={`mt-2 font-sans text-[13px] leading-relaxed ${
            featured ? "text-zinc-400" : "text-[#5C5A4E]"
          }`}
        >
          {plan.tagline}
        </p>

        {/* Price block */}
        <div
          className={`mt-6 pb-6 border-b ${
            featured ? "border-white/[0.08]" : "border-[#13140F]/[0.07]"
          }`}
        >
          <div className="flex items-end gap-1.5">
            <span
              className={`font-sans text-[13px] font-semibold mb-1.5 ${
                featured ? "text-zinc-400" : "text-[#5C5A4E]"
              }`}
            >
              ₹
            </span>
            <span
              className={`stat-value-large text-[52px] ${
                featured ? "text-white" : "text-[#13140F]"
              }`}
            >
              {rupees(price)}
            </span>
            <span
              className={`font-sans mb-2 text-sm font-medium ${
                featured ? "text-zinc-500" : "text-[#9A9686]"
              }`}
            >
              /{isYearly ? "year" : "month"}
            </span>
          </div>

          <p
            className={`mt-2 font-mono text-[10.5px] tracking-[0.08em] uppercase ${
              featured ? "text-zinc-500" : "text-[#9A9686]"
            }`}
          >
            {plan.monthlyPrice === 0
              ? "Free forever · no card required"
              : isYearly
                ? `₹${rupees(monthlyEquivalent)}/mo · save ₹${rupees(yearlySaving)} a year`
                : "Billed monthly · cancel anytime"}
          </p>
        </div>

        {/* Feature list */}
        <ul className="flex-1 mt-6 space-y-3">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <span
                className={`mt-px flex items-center justify-center w-[1.125rem] h-[1.125rem] shrink-0 rounded-full ${
                  featured
                    ? "bg-[#10B981]/[0.14] text-[#34D399]"
                    : "bg-[#0E7C5A]/[0.08] text-[#0E7C5A]"
                }`}
              >
                <CheckIcon className="w-2.5 h-2.5" />
              </span>
              <span
                className={`font-sans text-[13.5px] leading-snug ${
                  featured ? "text-zinc-300" : "text-[#13140F]"
                }`}
              >
                {feature}
              </span>
            </li>
          ))}

          {/* Explicitly excluded, so the tier boundary is obvious */}
          {plan.unavailable.map((feature) => (
            <li key={feature} className="flex items-start gap-3 opacity-45">
              <span className="mt-px shrink-0 text-[#9A9686]">
                <CrossIcon />
              </span>
              <span
                className={`font-sans text-[13.5px] leading-snug line-through ${
                  featured ? "text-zinc-500" : "text-[#9A9686]"
                }`}
              >
                {feature}
              </span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href={plan.cta.href}
          className={`btn-shine inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 mt-8 font-sans text-[11px] font-bold tracking-[0.12em] uppercase rounded-full transition-all duration-200 hover:-translate-y-0.5 ${
            featured
              ? "text-white bg-[#10B981] hover:bg-[#059669] shadow-sm hover:shadow-md"
              : "text-white bg-[#13140F] hover:bg-[#262720] shadow-sm hover:shadow-md"
          }`}
        >
          {plan.cta.label}
        </a>
      </div>
    </div>
  );
}

