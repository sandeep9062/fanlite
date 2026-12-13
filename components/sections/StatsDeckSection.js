import AnimatedCounter from "../common/AnimatedCounter";
import StatCard from "../cards/StatCard";

export default function StatsDeckSection() {
  return (
    <section className="relative px-6 pb-28 md:pb-40 bg-[#FAF8F5]">
      {/* Subtle top separator */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[1px] bg-gradient-to-r from-transparent via-[#13140F]/10 to-transparent" />

      <div className="max-w-6xl pt-2 mx-auto">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
          {/* Card 1 — Purple Gradient */}
          <StatCard
            value={<AnimatedCounter value={250000} suffix="+" />}
            label="Paid to Local Artists"
            gradient="bg-gradient-to-br from-[#8B5CF6] via-[#7C3AED] to-[#6D28D9] text-white"
            rotate="-rotate-3"
            icon={
              <svg
                className="w-8 h-8 text-white/80"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
          />

          {/* Card 2 — Obsidian Dark */}
          <StatCard
            value="Built for"
            label="Comedians & Streamers"
            gradient="bg-[#1A1A1A] text-white relative overflow-hidden"
            rotate="rotate-2"
            icon={
              <>
                <div className="absolute inset-0 pointer-events-none opacity-10">
                  <div className="absolute top-4 right-4 w-32 h-32 rounded-full bg-[#8B5CF6] blur-3xl" />
                  <div className="absolute bottom-4 left-4 w-24 h-24 rounded-full bg-[#10B981] blur-2xl" />
                </div>
                <svg
                  className="relative w-8 h-8 text-white/60"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </>
            }
          />

          {/* Card 3 — Electric Green */}
          <StatCard
            value="1-Click"
            label="UPI Subscriptions"
            gradient="bg-[#10B981] text-white"
            rotate="-rotate-1"
            icon={
              <svg
                className="w-8 h-8 text-white/80"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            }
          />

          {/* Card 4 — Muted Light Gray */}
          <StatCard
            value="100%"
            label="SFW Policy"
            gradient="bg-white border border-[#1A1A1A]/10 text-[#1A1A1A]"
            rotate="rotate-3"
            icon={
              <svg
                className="w-8 h-8 text-[#1A1A1A]/40"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            }
          />
        </div>
      </div>
    </section>
  );
}
