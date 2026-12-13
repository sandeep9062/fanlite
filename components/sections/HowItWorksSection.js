import SectionBadge from "../common/SectionBadge";
import StepCard from "../cards/StepCard";

export default function HowItWorksSection() {
  return (
    <section className="relative px-6 py-20 overflow-hidden md:py-28 bg-[#FAF7F0] border-t border-[#13140F]/6">
      {/* faint ledger-line texture, consistent with hero */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.4]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(transparent, transparent 27px, rgba(19,20,15,0.03) 28px)",
        }}
      />

      {/* Ambient glow */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-[#0E7C5A]/[0.04] blur-[100px] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto">
        <div className="mb-16 text-center">
          <SectionBadge>How it works</SectionBadge>
          <h2 className="font-sans text-[28px] md:text-[42px] font-[900] tracking-[-0.03em] text-[#13140F] leading-[1.05]">
            Three steps to start{" "}
            <span className="font-display italic font-[600] gradient-text">
              earning.
            </span>
          </h2>
          <p className="font-sans mt-4 text-[#5C5A4E] text-sm md:text-[15px] max-w-md mx-auto leading-relaxed">
            From zero to monthly income in under 5 minutes.
          </p>
        </div>

        <div className="relative grid gap-10 md:grid-cols-3 md:gap-8">
          {/* connecting flow line, desktop only */}
          <div
            className="absolute hidden md:block top-[7px] left-[16.5%] right-[16.5%] h-px"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to right, #0E7C5A40 0, #0E7C5A40 6px, transparent 6px, transparent 12px)",
            }}
          />

          <StepCard
            number="01"
            title="Claim your page"
            description="Sign up and claim your unique handle. Customize your profile with your brand colors and bio."
          />
          <StepCard
            number="02"
            title="Set your pricing"
            description="Choose from optimized tiers, ₹29 to ₹199/mo. Upload exclusive content your biggest fans will love."
            delay={150}
          />
          <StepCard
            number="03"
            title="Get paid monthly"
            description="Fans subscribe via UPI AutoPay. We handle billing, compliance, and deposit earnings to your account."
            delay={300}
          />
        </div>
      </div>
    </section>
  );
}
