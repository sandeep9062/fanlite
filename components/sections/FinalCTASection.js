export default function FinalCTASection() {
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

      <div className="relative flex flex-col items-center max-w-2xl mx-auto text-center">
        <h2 className="font-sans text-[28px] md:text-[44px] font-[900] tracking-[-0.03em] text-white leading-[1.1]">
          Lock in your username{" "}
          <span className="gradient-text-purple">before someone else does</span>
        </h2>
        <p className="max-w-md mt-4 font-sans text-[#9CA3AF] text-sm md:text-base leading-relaxed">
          Claim your unique page URL now. Your first 3 subscribers are on us —
          zero platform fees for the first month.
        </p>
        <a href="/signup" className="mt-8 cta-green">
          Claim Your Page
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </a>
      </div>
    </section>
  );
}
