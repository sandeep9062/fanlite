import useScrollReveal from "../hooks/useScrollReveal";
import { DEFAULT_PLATFORM_FEE } from "../../lib/plans";

export default function PricingCTA() {
  const ref = useScrollReveal(0.01);

  return (
    <section className="relative px-6 py-24 md:py-32 overflow-hidden bg-[#1A1A1A] dark-cta-section">
      {/* Ambient glow orbs */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-[#8B5CF6]/[0.06] blur-[120px] pointer-events-none hero-ambient-glow" />
      <div
        className="absolute bottom-[-15%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#10B981]/[0.05] blur-[100px] pointer-events-none hero-ambient-glow"
        style={{ animationDelay: "2s" }}
      />
      <div className="absolute top-[40%] left-[20%] w-[400px] h-[400px] rounded-full bg-[#E8A33D]/[0.03] blur-[80px] pointer-events-none" />

      <div className="absolute inset-0 pointer-events-none mesh-gradient-dark animate-gradient opacity-30" />

      <div
        ref={ref}
        className="relative flex flex-col items-center max-w-2xl mx-auto text-center reveal"
      >
        <h2 className="font-sans text-[28px] md:text-[44px] font-[900] tracking-[-0.03em] text-white leading-[1.1]">
          Start free. Pay only when{" "}
          <span className="gradient-text-purple">they actually pay you.</span>
        </h2>
        <p className="max-w-md mt-4 font-sans text-[#9CA3AF] text-sm md:text-base leading-relaxed">
          No card, no setup fee, no lock-in. Claim your handle and start
          charging your fans from {DEFAULT_PLATFORM_FEE}% of every payment.
        </p>

        <div className="flex flex-col items-center gap-3 mt-8 sm:flex-row sm:gap-4">
          <a href="/signup" className="cta-green group">
            <span className="flex items-center gap-2">
              Create your page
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
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </span>
          </a>
          <a href="/login" className="cta-primary">
            I already have an account
          </a>
        </div>

        <p className="mt-6 font-mono text-[10.5px] tracking-[0.1em] uppercase text-[#6B7280]">
          No card required · live in 2 minutes
        </p>
      </div>
    </section>
  );
}
