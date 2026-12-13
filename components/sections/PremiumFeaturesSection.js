import { useEffect, useRef, useState } from "react";
import FeatureCardDark from "../cards/FeatureCardDark";

// Lightweight scroll-reveal replacement
function useScrollReveal(threshold = 0.15) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("revealed");
          obs.unobserve(el);
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return ref;
}

export default function PremiumFeaturesSection() {
  const [hasMounted, setHasMounted] = useState(false);
  const headerRef = useScrollReveal(0.01);
  const gridRef = useScrollReveal(0.01);
  const ctaRef = useScrollReveal(0.01);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  return (
    <section className="relative px-6 py-20 md:py-28 bg-[#121318] overflow-hidden dark-section-transition">
      {/* Primary ambient glow — subtle purple */}
      <div className="absolute top-[-10%] right-[-5%] w-[700px] h-[700px] rounded-full bg-[#8B5CF6]/[0.06] blur-[140px] pointer-events-none hero-ambient-glow" />
      {/* Secondary ambient glow — warm gold */}
      <div
        className="absolute bottom-[-15%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[#E8A33D]/[0.04] blur-[120px] pointer-events-none hero-ambient-glow"
        style={{ animationDelay: "2s" }}
      />
      {/* Tertiary ambient glow — subtle green */}
      <div className="absolute top-[40%] left-[30%] w-[500px] h-[500px] rounded-full bg-[#0E7C5A]/[0.03] blur-[100px] pointer-events-none" />

      {/* Ambient grain */}
      <div className="absolute inset-0 opacity-[0.3] pointer-events-none hf-grain" />

      {/* Faint texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.35]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(transparent, transparent 27px, rgba(255,255,255,0.02) 28px)",
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Section Header */}
        <div ref={headerRef} className="mb-16 text-center reveal">
          {/* Micro-badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 mb-8 rounded-full bg-[#8B5CF6]/[0.08] border border-[#8B5CF6]/15 hover:bg-[#8B5CF6]/12 transition-colors duration-300">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full bg-[#8B5CF6] rounded-full opacity-75 animate-ping" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-[#8B5CF6]" />
            </span>
            <span className="font-mono text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#A78BFA]">
              Premium Features
            </span>
          </div>

          <h2 className="font-sans max-w-4xl mx-auto text-[clamp(2rem,5vw,3rem)] md:text-[44px] font-[900] leading-[1.05] tracking-[-0.03em] text-center text-white">
            Maldolite Has Everything You Need To{" "}
            <span className="relative inline-block">
              <span className="font-display italic font-[700] gradient-text-purple">
                Grow
              </span>
              <svg
                className="absolute left-0 w-full -bottom-2 md:-bottom-3"
                viewBox="0 0 200 10"
                fill="none"
                height="10"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  className="hf-underline-path"
                  d="M2 7C45 2 110 2 160 6.5C175 8 188 7.5 198 5.5"
                  stroke="#E8A33D"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            Your Income
          </h2>
          <p className="max-w-2xl mx-auto mt-4 font-sans text-base font-medium text-center text-zinc-400 md:text-lg">
            Unlimited features, from day one. Built for creators who mean
            business.
          </p>
        </div>

        {/* 2-Column Feature Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 reveal"
        >
          {/* 1 — Chat Packs & 1:1 DMs */}
          <FeatureCardDark
            icon={
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            }
            title="Chat Packs & 1:1 DMs"
            description="Monetize your inbox. Set custom micro-prices for fans to message you directly via UPI."
          />

          {/* 2 — Advanced Leak Shield */}
          <FeatureCardDark
            icon={
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            }
            title="Advanced Leak Shield"
            description="Protection infrastructure. Short-lived asset links and security layers keep your premium media safe."
          />

          {/* 3 — Interactive Live Streams */}
          <FeatureCardDark
            icon={
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
            title="Interactive Live Streams"
            description="Go live and stream in real-time with zero latency, locked directly behind your membership gateway."
          />

          {/* 4 — Recurring Subscriptions */}
          <FeatureCardDark
            icon={
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
            }
            title="Recurring Subscriptions"
            description="Stable recurring income pipelines driven by automatic monthly UPI AutoPay mandates."
          />

          {/* 5 — Pay-Per-View Locks */}
          <FeatureCardDark
            icon={
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
            }
            title="Pay-Per-View Locks"
            description="Post individual locked comedy cuts, behind-the-scenes sets, or premium vlogs that fans can unlock instantly."
          />

          {/* 6 — Real-Time Alerts */}
          <FeatureCardDark
            icon={
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
            }
            title="Real-Time Alerts"
            description="Keep your active subscriber community updated instantly with direct, fast channel alerts."
          />

          {/* 7 — Micro-Pricing Tiers */}
          <FeatureCardDark
            icon={
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
            title="Micro-Pricing Tiers"
            description="Configure strategic localized price sweetspots from ₹29 to ₹199 to drive high-volume signups."
          />

          {/* 8 — Festive Promo Codes */}
          <FeatureCardDark
            icon={
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                />
              </svg>
            }
            title="Festive Promo Codes"
            description="Generate smart holiday discount coupons and referral structures to accelerate audience growth."
          />

          {/* 9 — Fast Indian Onboarding */}
          <FeatureCardDark
            icon={
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            }
            title="Fast Indian Onboarding"
            description="Connect your local bank account and submit your PAN documentation for fast, automated KYC authorization."
          />

          {/* 10 — Milestone Fee Cuts */}
          <FeatureCardDark
            icon={
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                />
              </svg>
            }
            title="Milestone Fee Cuts"
            description="Grow your earnings. We reward active milestones by dropping our platform commission fee down from 10% to 7%."
          />

          {/* 11 — Localized Content Safety */}
          <FeatureCardDark
            icon={
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            }
            title="Localized Content Safety"
            description="Rest easy. A strict 100% SFW environment fully keeps your profile safe from gateway bans or IT Act risks."
          />

          {/* 12 — Strategic Creator Advice */}
          <FeatureCardDark
            icon={
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
            }
            title="Strategic Creator Advice"
            description="Access dedicated operational toolkits and retention insights to scale your digital salary."
          />
        </div>

        {/* Bottom CTA */}
        <div ref={ctaRef} className="flex justify-center mt-16 reveal">
          <a href="/signup" className="cta-primary">
            Apply Now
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
      </div>
    </section>
  );
}
