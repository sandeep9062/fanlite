import SectionBadge from "../common/SectionBadge";
import useScrollReveal from "../hooks/useScrollReveal";
import { COMPARISON_ROWS } from "../../lib/plans";

function TickIcon({ className = "w-4 h-4" }) {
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

export default function ComparisonSection() {
  const headerRef = useScrollReveal(0.01);
  const tableRef = useScrollReveal(0.01);

  return (
    <section className="relative px-6 py-20 overflow-hidden md:py-28 bg-[#FAF8F5] border-t border-[#13140F]/6">
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] rounded-full bg-[#8B5CF6]/[0.03] blur-[120px] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto">
        <div ref={headerRef} className="mb-12 text-center reveal">
          <SectionBadge>Comparison</SectionBadge>
          <h2 className="font-sans text-[28px] md:text-[42px] font-[900] tracking-[-0.03em] text-[#13140F] leading-[1.05]">
            Built for India,{" "}
            <span className="font-display italic font-[600] gradient-text">
              not a copy of abroad.
            </span>
          </h2>
          <p className="font-sans mt-4 text-[#5C5A4E] text-sm md:text-[15px] max-w-lg mx-auto leading-relaxed">
            Global platforms assume a credit card and a dollar. Every row
            below is where that assumption quietly costs an Indian fan or
            creator money.
          </p>
        </div>

        {/* Comparison table */}
        <div
          ref={tableRef}
          className="overflow-hidden rounded-3xl bg-white border border-[#13140F]/[0.07] shadow-[0_20px_60px_-30px_rgba(19,20,15,0.3)] reveal"
        >
          {/* Header row */}
          <div className="grid grid-cols-[1.1fr_1fr_1fr] gap-3 px-5 py-4 bg-[#13140F] text-white md:px-7">
            <span className="font-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-zinc-400 self-center">
              What matters
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-[0.12em] uppercase text-[#34D399]">
              <TickIcon className="w-3.5 h-3.5" />
              Maldolite
            </span>
            <span className="font-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-zinc-500 self-center">
              Global platforms
            </span>
          </div>

          {/* Body rows */}
          {COMPARISON_ROWS.map((row, index) => (
            <div
              key={row.label}
              className={`grid grid-cols-[1.1fr_1fr_1fr] gap-3 px-5 py-4 md:px-7 items-center ${
                index !== COMPARISON_ROWS.length - 1
                  ? "border-b border-[#13140F]/[0.06]"
                  : ""
              }`}
            >
              <span className="font-sans text-[12.5px] font-semibold leading-snug text-[#13140F]">
                {row.label}
              </span>
              <span className="flex items-start gap-2 font-sans text-[12.5px] leading-snug text-[#0E7C5A] font-medium">
                <span className="mt-px shrink-0">
                  <TickIcon className="w-3.5 h-3.5" />
                </span>
                {row.ours}
              </span>
              <span className="font-sans text-[12.5px] leading-snug text-[#9A9686]">
                {row.theirs}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center font-sans text-xs leading-relaxed text-[#9A9686] max-w-xl mx-auto">
          “Global platforms” refers to the general card-based subscription
          model — Patreon, Fanfix and similar. The SFW content policy is a
          legal requirement in India, not a preference.
        </p>
      </div>
    </section>
  );
}
