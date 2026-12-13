import { useState } from "react";
import SectionBadge from "../common/SectionBadge";
import useScrollReveal from "../hooks/useScrollReveal";
import PlanCard from "./PlanCard";
import { PLANS } from "../../lib/plans";

export default function PricingPlansSection() {
  const [billing, setBilling] = useState("monthly");
  const headerRef = useScrollReveal(0.01);
  const gridRef = useScrollReveal(0.01);
  const noteRef = useScrollReveal(0.01);

  return (
    <section className="relative px-6 py-20 overflow-hidden md:py-28 bg-[#FAF8F5] border-t border-[#13140F]/6">
      {/* Ambient glows */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-[#0E7C5A]/[0.05] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#8B5CF6]/[0.03] blur-[100px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* Section header */}
        <div ref={headerRef} className="mb-12 text-center reveal">
          <SectionBadge>Plans</SectionBadge>
          <h2 className="font-sans text-[28px] md:text-[42px] font-[900] tracking-[-0.03em] text-[#13140F] leading-[1.05]">
            Pay for less,{" "}
            <span className="font-display italic font-[600] gradient-text">
              keep for more.
            </span>
          </h2>
          <p className="font-sans mt-4 text-[#5C5A4E] text-sm md:text-[15px] max-w-lg mx-auto leading-relaxed">
            Every plan includes the full product. The only thing a paid tier
            changes is how much of each subscription we keep.
          </p>

          {/* Billing toggle — segmented control, same visual language as the
              auth role switcher but self-contained so its layout is not
              inherited from the global .auth-role rules. */}
          <div
            className="inline-grid grid-cols-2 gap-1.5 p-1.5 mt-9 rounded-2xl bg-[#13140F]/[0.04] border border-[#13140F]/[0.06]"
            role="tablist"
            aria-label="Billing period"
          >
            {[
              { id: "monthly", label: "Monthly" },
              { id: "yearly", label: "Yearly" },
            ].map((option) => {
              const isActive = billing === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setBilling(option.id)}
                  className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 font-sans text-[13px] font-semibold rounded-xl transition-all duration-300 ${
                    isActive
                      ? "text-[#0E7C5A] bg-white shadow-[0_4px_14px_-4px_rgba(19,20,15,0.22)]"
                      : "text-[#6B7280] hover:text-[#1A1A1A]"
                  }`}
                >
                  {option.label}
                  {option.id === "yearly" && (
                    <span className="font-mono text-[9.5px] font-bold tracking-[0.08em] uppercase text-[#0E7C5A]">
                      -2 mo
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Plan grid */}
        <div
          ref={gridRef}
          className="grid items-stretch grid-cols-1 gap-6 md:grid-cols-3 md:gap-5 reveal"
        >
          {PLANS.map((plan, index) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              billing={billing}
              delay={index * 120}
            />
          ))}
        </div>

        {/* Fine print */}
        <div ref={noteRef} className="mt-12 text-center reveal">
          <p className="font-sans text-[13px] leading-relaxed text-[#6B7280] max-w-2xl mx-auto">
            Prices exclude GST. Upgrading or downgrading takes effect on your
            next billing cycle, and downgrading never changes the price your
            existing fans are already paying.
          </p>
          <p className="mt-4 font-mono text-[10.5px] tracking-[0.1em] uppercase text-[#9A9686]">
            No setup fee · no listing fee · cancel in two clicks
          </p>
        </div>
      </div>
    </section>
  );
}
