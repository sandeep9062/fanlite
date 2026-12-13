import { useState, useEffect } from "react";
import AnimatedCounter from "../common/AnimatedCounter";

export default function PayoutEstimatorSection() {
  const [fans, setFans] = useState(500);
  const [hasMounted, setHasMounted] = useState(false);
  const pricePerFan = 99;
  const monthlyIncome = Math.round(fans * pricePerFan * 0.9);
  const platformFee = Math.round(fans * pricePerFan * 0.1);

  // Guard against SSR hydration mismatches during state calculations on load
  useEffect(() => {
    setHasMounted(true);
  }, []);

  return (
    <section className="relative px-6 py-24 md:py-32 bg-[#0A0B10] text-zinc-100 antialiased font-sans overflow-hidden dark-section-transition">
      {/* Immersive Background FX Engines */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJmIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc0IiBudW1PY3RhdmVzPSIzIiAvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNmKSIgb3BhY2l0eT0iMC4wMyIgLz48L3N2Zz4=')] opacity-30 pointer-events-none mix-blend-overlay" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-[#8B5CF6]/[0.04] blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full bg-[#10B981]/[0.02] blur-[140px] pointer-events-none" />

      <div className="relative max-w-2xl mx-auto">
        {/* Section Header */}
        <div className="mb-12 text-center select-none">
          <span className="text-xs font-black uppercase tracking-[0.2em] text-[#8B5CF6] bg-[#8B5CF6]/10 px-4 py-1.5 rounded-full inline-block mb-4 hover:bg-[#8B5CF6]/15 transition-colors duration-300">
            Payout Estimator
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white uppercase leading-[0.95]">
            See what you could earn
          </h2>
          <p className="mt-4 text-sm font-medium tracking-tight text-zinc-400 md:text-base">
            Based on{" "}
            <span className="font-bold text-white bg-white/5 border border-white/10 px-2 py-0.5 rounded-md">
              ₹{pricePerFan}/month
            </span>{" "}
            per fan — after our clean 10% platform fee
          </p>
        </div>

        {/* High-Fidelity Interactive Payout Module */}
        <div className="p-6 md:p-10 rounded-3xl bg-[#12131A]/60 backdrop-blur-xl border border-white/[0.06] shadow-[0_30px_70px_-10px_rgba(0,0,0,0.5)] transition-all duration-300 hover:border-white/[0.1] hover:shadow-[0_40px_80px_-10px_rgba(0,0,0,0.6)]">
          {/* Slider Header Block */}
          <div className="flex flex-col justify-between gap-3 mb-6 sm:flex-row sm:items-center">
            <span className="text-xs font-bold tracking-widest uppercase text-zinc-500">
              Estimated Paying Fans
            </span>
            <div className="flex items-baseline gap-1.5 bg-white/[0.02] border border-white/[0.06] px-4 py-1.5 rounded-2xl w-fit">
              <span className="text-3xl font-black leading-none tracking-tight text-white">
                {hasMounted ? fans.toLocaleString("en-IN") : fans}
              </span>
              <span className="text-xs font-bold tracking-wider uppercase text-zinc-500">
                fans
              </span>
            </div>
          </div>

          {/* Precision Native Slider Container */}
          <div className="relative py-4 group">
            <input
              type="range"
              min="50"
              max="2000"
              step="10"
              value={fans}
              onChange={(e) => setFans(Number(e.target.value))}
              className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#8B5CF6] transition-all"
              style={{
                background: `linear-gradient(to right, #8B5CF6 ${((fans - 50) / (2000 - 50)) * 100}%, #27272a ${((fans - 50) / (2000 - 50)) * 100}%)`,
              }}
            />
          </div>

          {/* Boundary Scaling Markers */}
          <div className="flex items-center justify-between text-[11px] font-bold tracking-wider text-zinc-500 uppercase mt-1">
            <span>50 fans</span>
            <span>2,000 fans</span>
          </div>

          {/* Sub-Pixel Separator Line */}
          <div className="my-8 border-t border-white/[0.06]" />

          {/* Income Presentation Tier */}
          <div className="text-center bg-white/[0.01] border border-white/[0.04] rounded-2xl p-6 relative overflow-hidden hover:bg-white/[0.02] transition-all duration-300">
            <p className="mb-3 text-xs font-bold tracking-widest uppercase text-zinc-500">
              Potential Monthly Payout
            </p>

            <div className="flex items-center justify-center font-black leading-none tracking-tighter text-white">
              <span className="text-5xl text-transparent md:text-6xl bg-clip-text bg-gradient-to-r from-white via-zinc-100 to-zinc-400">
                ₹
                {hasMounted
                  ? monthlyIncome.toLocaleString("en-IN")
                  : monthlyIncome}
              </span>
              <span className="ml-2 text-sm font-bold tracking-normal lowercase text-zinc-500">
                /mo
              </span>
            </div>

            <p className="mt-4 text-xs font-medium text-zinc-500">
              Platform Fee cut:{" "}
              <span className="font-bold text-zinc-400">
                ₹
                {hasMounted ? platformFee.toLocaleString("en-IN") : platformFee}
                /mo
              </span>
            </p>
          </div>
        </div>

        {/* High-Conversion Floating Activation Button */}
        <div className="flex justify-center mt-10">
          <a href="/signup" className="cta-green group">
            <span className="flex items-center gap-2 text-xs font-black tracking-wider uppercase">
              Claim Your Handle
              <svg
                className="w-4 h-4 transition-transform transform group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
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
