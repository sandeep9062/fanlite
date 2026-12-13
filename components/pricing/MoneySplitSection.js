import { useState, useEffect } from "react";
import useScrollReveal from "../hooks/useScrollReveal";
import { FAN_TIERS, PLANS, DEFAULT_PLATFORM_FEE } from "../../lib/plans";

/* The default illustration uses the ₹99 sweetspot, matching the payout
 * estimator on the home page. */
const DEFAULT_TIER = FAN_TIERS.find((tier) => tier.featured) || FAN_TIERS[0];

const rupees = (value) =>
  value.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export default function MoneySplitSection() {
  const [tierPrice, setTierPrice] = useState(DEFAULT_TIER.price);
  const [planId, setPlanId] = useState("starter");
  const [hasMounted, setHasMounted] = useState(false);
  const cardRef = useScrollReveal(0.05);
  const headerRef = useScrollReveal(0.01);

  // Guard against SSR hydration mismatches on locale-formatted numbers
  useEffect(() => {
    setHasMounted(true);
  }, []);

  const activePlan = PLANS.find((plan) => plan.id === planId);
  const platformFee = activePlan.platformFee;

  const platformTake = (tierPrice * platformFee) / 100;
  const creatorTake = tierPrice - platformTake;
  const show = (value) => (hasMounted ? rupees(value) : value.toFixed(2));

  return (
    <section className="relative px-6 py-24 md:py-32 bg-[#0A0B10] text-zinc-100 antialiased font-sans overflow-hidden dark-section-transition">
      {/* Ambient glows — matched to the payout estimator section */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-[#8B5CF6]/[0.05] blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full bg-[#10B981]/[0.03] blur-[140px] pointer-events-none" />

      <div className="relative max-w-3xl mx-auto">
        {/* Section header */}
        <div ref={headerRef} className="mb-12 text-center reveal">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 mb-8 rounded-full bg-[#0E7C5A]/[0.12] border border-[#0E7C5A]/20">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full bg-[#10B981] rounded-full opacity-75 animate-ping" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-[#10B981]" />
            </span>
            <span className="font-mono text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#34D399]">
              Fee breakdown
            </span>
          </div>

          <h2 className="font-sans text-[28px] md:text-[42px] font-[900] tracking-[-0.03em] text-white leading-[1.05]">
            Where every rupee{" "}
            <span className="font-display italic font-[700] gradient-text">
              actually goes.
            </span>
          </h2>
          <p className="mt-4 text-sm font-medium text-zinc-400 md:text-base max-w-lg mx-auto leading-relaxed">
            Pick a price your fans pay and a plan you are on. That is the
            whole maths — no processing surcharge, no per-post fee, no
            hidden line items.
          </p>
        </div>

        {/* Module */}
        <div
          ref={cardRef}
          className="p-6 md:p-10 rounded-3xl bg-[#12131A]/60 backdrop-blur-xl border border-white/[0.06] shadow-[0_30px_70px_-10px_rgba(0,0,0,0.5)] reveal"
        >
          {/* Tier selector */}
          <div className="mb-8">
            <span className="block mb-3.5 text-xs font-bold tracking-widest uppercase text-zinc-500">
              What your fan pays
            </span>
            <div className="flex flex-wrap gap-2">
              {FAN_TIERS.map((tier) => {
                const isActive = tierPrice === tier.price;
                return (
                  <button
                    key={tier.price}
                    type="button"
                    onClick={() => setTierPrice(tier.price)}
                    aria-pressed={isActive}
                    className={`inline-flex items-center gap-1.5 px-4 py-2.5 font-sans text-[13px] font-semibold rounded-xl border transition-all duration-300 ${
                      isActive
                        ? "bg-[#10B981]/[0.14] border-[#10B981]/40 text-[#34D399]"
                        : "bg-white/[0.02] border-white/[0.06] text-zinc-400 hover:text-white hover:border-white/[0.14]"
                    }`}
                  >
                    <span className="font-mono">₹{tier.price}</span>
                    <span className="text-[11px] font-normal opacity-70">
                      {tier.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Plan selector */}
          <div className="mb-8">
            <span className="block mb-3.5 text-xs font-bold tracking-widest uppercase text-zinc-500">
              Your plan
            </span>
            <div
              className="inline-grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-white/[0.03] border border-white/[0.06]"
              role="tablist"
              aria-label="Platform plan"
            >
              {PLANS.map((plan) => {
                const isActive = planId === plan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setPlanId(plan.id)}
                    className={`px-3 py-2.5 font-sans text-[12.5px] font-semibold rounded-xl transition-all duration-300 ${
                      isActive
                        ? "text-[#13140F] bg-[#10B981] shadow-[0_6px_20px_-6px_rgba(16,185,129,0.6)]"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {plan.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="my-8 border-t border-white/[0.06]" />


          {/* Split output */}
          <div className="grid gap-4 sm:grid-cols-2">
            {/* Creator takes */}
            <div className="relative p-6 overflow-hidden text-left bg-[#10B981]/[0.06] border border-[#10B981]/20 rounded-2xl">
              <p className="mb-3 text-xs font-bold tracking-widest uppercase text-[#34D399]">
                You receive
              </p>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-bold text-[#34D399]">₹</span>
                <span className="text-4xl font-black leading-none tracking-tighter text-white">
                  {show(creatorTake)}
                </span>
              </div>
              <p className="mt-3 font-mono text-[10.5px] tracking-[0.06em] uppercase text-zinc-500">
                per fan, per month
              </p>
            </div>

            {/* Platform takes */}
            <div className="relative p-6 overflow-hidden text-left bg-white/[0.01] border border-white/[0.06] rounded-2xl">
              <p className="mb-3 text-xs font-bold tracking-widest uppercase text-zinc-500">
                Platform keeps
              </p>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-bold text-zinc-500">₹</span>
                <span className="text-4xl font-black leading-none tracking-tighter text-zinc-300">
                  {show(platformTake)}
                </span>
              </div>
              <p className="mt-3 font-mono text-[10.5px] tracking-[0.06em] uppercase text-zinc-600">
                {platformFee === 0
                  ? "zero on the Studio plan"
                  : `${platformFee}% · includes payment processing`}
              </p>
            </div>
          </div>

          {/* Visual split bar */}
          <div className="mt-6">
            <div className="flex h-2.5 overflow-hidden rounded-full bg-white/[0.06]">
              <div
                className="bg-[#10B981] transition-all duration-500 ease-out"
                style={{ width: `${100 - platformFee}%` }}
              />
              <div
                className="bg-[#8B5CF6]/60 transition-all duration-500 ease-out"
                style={{ width: `${platformFee}%` }}
              />
            </div>
            <div className="flex items-center justify-between mt-2.5">
              <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#34D399]">
                You · {100 - platformFee}%
              </span>
              <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-zinc-500">
                Us · {platformFee}%
              </span>
            </div>
          </div>

          {/* Break-even note */}
          <p className="mt-7 text-xs leading-relaxed text-zinc-500">
            {platformFee === DEFAULT_PLATFORM_FEE ? (
              <>
                This is the default {DEFAULT_PLATFORM_FEE}% Starter split.
                Moving to Pro halves our cut and adds analytics, a custom
                domain and 1:1 chats — worth it once you are clearing roughly
                ₹6,000 a month from fans.
              </>
            ) : (
              <>
                On the {activePlan.name} plan you keep {100 - platformFee}% of
                every subscription
                {activePlan.monthlyPrice > 0 && (
                  <>
                    , for a fixed ₹
                    {activePlan.monthlyPrice.toLocaleString("en-IN")} a month
                  </>
                )}
                .{activePlan.platformFee > 0 ? (
                  <>
                    {" "}
                    That cut pays for the plan once you clear about{" "}
                    {Math.round(
                      (activePlan.monthlyPrice * 100) /
                        (DEFAULT_PLATFORM_FEE - activePlan.platformFee),
                    ).toLocaleString("en-IN")}{" "}
                    in monthly fan revenue.
                  </>
                ) : (
                  " No cut at all, ever."
                )}
              </>
            )}
          </p>
        </div>

        {/* CTA */}
        <div className="flex justify-center mt-10">
          <a href="/signup" className="cta-green group">
            <span className="flex items-center gap-2 text-xs font-black tracking-wider uppercase">
              Start on the free plan
              <svg
                className="w-4 h-4 transition-transform transform group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
