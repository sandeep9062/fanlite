import SectionBadge from "../common/SectionBadge";
import useScrollReveal from "../hooks/useScrollReveal";
import { FAN_TIERS, DEFAULT_PLATFORM_FEE } from "../../lib/plans";

const rupees = (value) => value.toLocaleString("en-IN");

export default function FanTiersSection() {
  const headerRef = useScrollReveal(0.01);
  const gridRef = useScrollReveal(0.01);

  return (
    <section className="relative px-6 py-20 overflow-hidden md:py-28 bg-[#FAF7F0] border-t border-[#13140F]/6">
      {/* Faint ledger-line texture, consistent with the home hero */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.4]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(transparent, transparent 27px, rgba(19,20,15,0.03) 28px)",
        }}
      />
      <div className="absolute top-[15%] right-[-5%] w-[500px] h-[500px] rounded-full bg-[#0E7C5A]/[0.05] blur-[120px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <div ref={headerRef} className="mb-14 text-center reveal">
          <SectionBadge>Fan pricing</SectionBadge>
          <h2 className="font-sans text-[28px] md:text-[42px] font-[900] tracking-[-0.03em] text-[#13140F] leading-[1.05]">
            You set the number{" "}
            <span className="font-display italic font-[600] gradient-text">
              your fans pay.
            </span>
          </h2>
          <p className="font-sans mt-4 text-[#5C5A4E] text-sm md:text-[15px] max-w-xl mx-auto leading-relaxed">
            The band the Indian market actually converts in. Start at ₹29 to
            remove every barrier, or push towards ₹199 when your biggest fans
            want an all-access pass.
          </p>
        </div>

        {/* Tier grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 gap-4 md:grid-cols-5 md:gap-5 reveal"
        >
          {FAN_TIERS.map((tier, index) => {
            const creatorTake = tier.price * (1 - DEFAULT_PLATFORM_FEE / 100);
            return (
              <div
                key={tier.price}
                className={`reveal-scale card-glow-hover flex flex-col p-5 rounded-2xl transition-all duration-300 ${
                  tier.featured
                    ? "col-span-2 md:col-span-1 bg-[#13140F] text-white border border-[#13140F] shadow-[0_24px_60px_-20px_rgba(19,20,15,0.45)]"
                    : "bg-white border border-[#13140F]/[0.07] hover:border-[#0E7C5A]/25"
                }`}
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                {tier.featured && (
                  <span className="self-start mb-3 px-2.5 py-1 rounded-full bg-[#E8A33D]/[0.15]">
                    <span className="font-mono text-[9.5px] font-bold tracking-[0.1em] uppercase text-[#B5761B]">
                      Sweet spot
                    </span>
                  </span>
                )}

                <p
                  className={`font-sans text-[11px] font-semibold tracking-[0.08em] uppercase ${
                    tier.featured ? "text-[#E8A33D]" : "text-[#9A9686]"
                  }`}
                >
                  {tier.name}
                </p>

                <p className="mt-1.5 flex items-baseline gap-0.5">
                  <span
                    className={`font-sans text-sm font-bold mb-0.5 ${
                      tier.featured ? "text-zinc-400" : "text-[#5C5A4E]"
                    }`}
                  >
                    ₹
                  </span>
                  <span
                    className={`font-display text-[40px] leading-none font-[700] ${
                      tier.featured ? "text-white" : "text-[#13140F]"
                    }`}
                  >
                    {rupees(tier.price)}
                  </span>
                </p>
                <p
                  className={`font-mono text-[10px] tracking-[0.08em] uppercase ${
                    tier.featured ? "text-zinc-500" : "text-[#9A9686]"
                  }`}
                >
                  /month
                </p>

                <p
                  className={`mt-4 font-sans text-[12.5px] leading-relaxed ${
                    tier.featured ? "text-zinc-400" : "text-[#5C5A4E]"
                  }`}
                >
                  {tier.blurb}
                </p>

                {/* What the creator nets at the default cut */}
                <div
                  className={`mt-5 pt-5 border-t ${
                    tier.featured ? "border-white/[0.08]" : "border-[#13140F]/[0.07]"
                  }`}
                >
                  <p
                    className={`font-mono text-[9.5px] tracking-[0.08em] uppercase ${
                      tier.featured ? "text-zinc-500" : "text-[#9A9686]"
                    }`}
                  >
                    You keep
                  </p>
                  <p
                    className={`font-sans text-[15px] font-bold mt-0.5 ${
                      tier.featured ? "text-[#34D399]" : "text-[#0E7C5A]"
                    }`}
                  >
                    ₹{rupees(Math.round(creatorTake * 100) / 100)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-10 text-center font-sans text-[13px] leading-relaxed text-[#6B7280]">
          Figures shown at the default {DEFAULT_PLATFORM_FEE}% Starter cut. Move
          to Pro or Studio and you keep 95% or 100% of each of these tiers.
        </p>
      </div>
    </section>
  );
}
