import SectionBadge from "../common/SectionBadge";
import TestimonialCard from "../cards/TestimonialCard";

export default function TestimonialsSection() {
  return (
    <section className="relative px-6 py-20 overflow-hidden md:py-28 bg-[#FAF8F5]">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#8B5CF6]/[0.015] to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#0E7C5A]/[0.03] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#E8A33D]/[0.02] blur-[100px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <SectionBadge color="green">Trusted by Creators</SectionBadge>
          <h2 className="font-sans text-[28px] md:text-[42px] font-[900] tracking-[-0.03em] text-[#1A1A1A] leading-[1.05]">
            What creators are saying
          </h2>
          <p className="mt-3 font-sans text-[#6B7280] text-sm md:text-[16px] leading-relaxed">
            Join hundreds of Indian creators already using Maldolite.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <TestimonialCard
            quote="I was losing 30% to international platforms. Maldolite's UPI setup is a game changer — my fans actually subscribe now."
            author="Priya S."
            role="Comedian, Mumbai"
            avatar="PS"
          />
          <TestimonialCard
            quote="Set up my page in 3 minutes. First month I made ₹4,200 from just 45 fans. The micro-pricing sweetspot is real."
            author="Arjun M."
            role="Streamer, Bengaluru"
            avatar="AM"
            delay={200}
          />
          <TestimonialCard
            quote="Finally a platform that understands the Indian market. No credit card nonsense, just pure UPI AutoPay. Love it."
            author="Neha K."
            role="Sketch Artist, Delhi"
            avatar="NK"
            delay={400}
          />
        </div>
      </div>
    </section>
  );
}
