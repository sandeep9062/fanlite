import useScrollReveal from "../hooks/useScrollReveal";
import { DEFAULT_PLATFORM_FEE, PAYOUT_THRESHOLD } from "../../lib/plans";

/* Trust markers under the headline — the three things a creator asks
 * about before signing up, answered in four words each. */
const TRUST_POINTS = [
  {
    value: `${DEFAULT_PLATFORM_FEE}%`,
    label: "Flat platform cut",
    note: "No per-post fees, no monthly bill",
  },
  {
    value: "₹0",
    label: "To get started",
    note: "Free plan that never expires",
  },
  {
    value: `₹${PAYOUT_THRESHOLD}`,
    label: "Payout minimum",
    note: "Monthly, straight to your bank",
  },
];

export default function PricingHero() {
  const badgeRef = useScrollReveal();
  const titleRef = useScrollReveal(0.01);
  const descRef = useScrollReveal(0.01);
  const statsRef = useScrollReveal(0.05);

  return (
    <section className="relative px-6 pt-20 pb-16 overflow-hidden md:pt-28 md:pb-20 bg-[#FAF7F0]">
      {/* Ambient glows — matched to the home hero's green / gold / purple trio */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-[#0E7C5A]/[0.06] blur-[140px] pointer-events-none hero-ambient-glow" />
      <div
        className="absolute bottom-[-25%] left-[-5%] w-[500px] h-[500px] rounded-full bg-[#E8A33D]/[0.05] blur-[120px] pointer-events-none hero-ambient-glow"
        style={{ animationDelay: "2s" }}
      />
      <div className="absolute top-[35%] right-[8%] w-[400px] h-[400px] rounded-full bg-[#8B5CF6]/[0.04] blur-[100px] pointer-events-none" />

      {/* Ledger-line texture, consistent with the home hero */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.35]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(transparent, transparent 27px, rgba(19,20,15,0.03) 28px)",
        }}
      />

      <div className="relative max-w-4xl mx-auto text-center">
        <div
          ref={badgeRef}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 mb-8 rounded-full reveal bg-[#0E7C5A]/[0.08] border border-[#0E7C5A]/15"
        >
          <span className="relative flex w-2 h-2">
            <span className="absolute inline-flex w-full h-full bg-[#0E7C5A] rounded-full opacity-75 animate-ping" />
            <span className="relative inline-flex w-2 h-2 rounded-full bg-[#0E7C5A]" />
          </span>
          <span className="font-mono text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#0E7C5A]">
            Pricing
          </span>
        </div>

        <div ref={titleRef} className="delay-100 reveal">
          <h1 className="font-sans text-[clamp(2.4rem,6.5vw,4.4rem)] leading-[0.95] font-[900] tracking-[-0.04em] text-[#13140F]">
            One flat cut.
            <br />
            <span className="relative inline-block">
              <span className="font-display italic font-[700] gradient-text">
                No surprises.
              </span>
              <svg
                className="absolute left-0 w-full -bottom-2 md:-bottom-3"
                viewBox="0 0 200 10"
                fill="none"
                height="10"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  className="hf-underline-path"
                  d="M2 7C45 2 110 2 160 6.5C175 8 188 7.5 198 5.5"
                  stroke="#E8A33D"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
        </div>

        <div ref={descRef} className="mt-8 delay-200 reveal">
          <p className="font-sans max-w-[38rem] mx-auto text-[16px] md:text-[17px] leading-[1.75] text-[#5C5A4E]">
            Start on the free plan and keep paying nothing. We only earn when
            your fans do — a single{" "}
            <span className="font-mono font-semibold text-[#13140F] bg-[#13140F]/[0.04] px-1.5 py-0.5 rounded-md">
              {DEFAULT_PLATFORM_FEE}% cut
            </span>{" "}
            on every monthly payment, collected over{" "}
            <span className="font-semibold text-[#0E7C5A]">UPI AutoPay</span>.
            Pay a fixed fee only if you want a lower cut.
          </p>
        </div>

        {/* Trust markers */}
        <div
          ref={statsRef}
          className="grid grid-cols-1 gap-4 max-w-2xl mx-auto mt-14 sm:grid-cols-3 delay-300 reveal"
        >
          {TRUST_POINTS.map((point) => (
            <div
              key={point.label}
              className="px-5 py-6 rounded-2xl bg-white/70 backdrop-blur-sm border border-[#13140F]/[0.06] hover-lift"
            >
              <p className="font-sans text-[32px] font-black leading-none tracking-[-0.03em] text-[#13140F]">
                {point.value}
              </p>
              <p className="mt-2.5 font-sans text-[13px] font-semibold text-[#13140F]">
                {point.label}
              </p>
              <p className="mt-1 font-sans text-xs leading-relaxed text-[#9A9686]">
                {point.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
