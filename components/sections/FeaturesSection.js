import SectionBadge from "../common/SectionBadge";
import FeatureCard from "../cards/FeatureCard";

export default function FeaturesSection() {
  return (
    <section className="relative px-6 py-20 overflow-hidden md:py-28 bg-[#FAF8F5]">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#8B5CF6]/[0.015] to-transparent pointer-events-none" />
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] rounded-full bg-[#10B981]/[0.03] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] rounded-full bg-[#8B5CF6]/[0.02] blur-[100px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <SectionBadge>Why Maldolite</SectionBadge>
          <h2 className="font-sans text-[28px] md:text-[42px] font-[900] tracking-[-0.03em] text-[#1A1A1A] leading-[1.05]">
            Built for the{" "}
            <span className="font-display italic font-[600] gradient-text">
              Indian Creator Economy
            </span>
          </h2>
          <p className="mt-3 font-sans text-[#6B7280] text-sm md:text-[16px] leading-relaxed max-w-xl mx-auto">
            Purpose-built features that make Patreon-style models feel outdated.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <FeatureCard
            icon={
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
              </svg>
            }
            title="UPI AutoPay Mandates"
            description="Fans authorize once via GPay, PhonePe, or PayTM. No credit cards needed. Auto-renews monthly with zero friction — perfectly aligned with NPCI's e-mandate framework."
            tags={[
              { label: "NPCI Compliant", color: "#8B5CF6" },
              { label: "Auto-Renewal", color: "#10B981" },
            ]}
          />
          <FeatureCard
            icon={
              <svg
                className="w-6 h-6"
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
            title="Micro-Pricing Sweetspots"
            description="Optimized tiers from ₹29 to ₹199/month — the proven Indian sweetspot. Lower barrier means higher volume. Ditch expensive Western pricing models that don't convert here."
            tags={[
              { label: "₹29–₹199", color: "#10B981" },
              { label: "High Volume", color: "#8B5CF6" },
            ]}
            delay={200}
          />
          <FeatureCard
            icon={
              <svg
                className="w-6 h-6"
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
            title="Strict SFW Architecture"
            description="Fully compliant with the IT Act and domestic payment gateways. Zero operational risk — your content stays up, your payouts stay consistent, and your platform stays legal."
            tags={[
              { label: "IT Act Compliant", color: "#1A1A1A" },
              { label: "Zero Risk", color: "#10B981" },
            ]}
            delay={400}
          />
        </div>
      </div>
    </section>
  );
}
