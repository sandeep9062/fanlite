import { useEffect, useRef, useState } from "react";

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

export default function HeroSection() {
  const heroBadgeRef = useScrollReveal();
  const heroTitleRef = useScrollReveal(0.01);
  const heroDescRef = useScrollReveal(0.01);
  const heroCtaRef = useScrollReveal(0.01);
  const receiptRef = useScrollReveal(0.2);

  const [hasMounted, setHasMounted] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  // 1. Safe Guard for Client Mounting
  useEffect(() => {
    setHasMounted(true);
  }, []);

  // 2. Receipt Confirmation State Engine
  useEffect(() => {
    if (!hasMounted) return;

    const el = receiptRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const delayTimer = setTimeout(() => setConfirmed(true), 650);
          obs.disconnect();
          return () => clearTimeout(delayTimer);
        }
      },
      { threshold: 0.3 },
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [receiptRef, hasMounted]);

  return (
    <section className="relative px-6 pt-24 pb-28 overflow-hidden md:pt-36 md:pb-40 bg-[#FAF7F0]">
      {/* Primary ambient glow — subtle green */}
      <div className="absolute top-[-20%] right-[-10%] w-[700px] h-[700px] rounded-full bg-[#0E7C5A]/[0.06] blur-[140px] pointer-events-none hero-ambient-glow" />
      {/* Secondary ambient glow — warm gold */}
      <div
        className="absolute bottom-[-15%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[#E8A33D]/[0.05] blur-[120px] pointer-events-none hero-ambient-glow"
        style={{ animationDelay: "2s" }}
      />
      {/* Tertiary ambient glow — subtle purple */}
      <div className="absolute top-[40%] left-[30%] w-[500px] h-[500px] rounded-full bg-[#8B5CF6]/[0.03] blur-[100px] pointer-events-none" />

      {/* Ambient grain */}
      <div className="absolute inset-0 opacity-[0.3] pointer-events-none hf-grain" />

      {/* Faint ledger-line texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.35]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(transparent, transparent 27px, rgba(19,20,15,0.03) 28px)",
        }}
      />

      <div className="relative grid items-center max-w-6xl gap-16 mx-auto md:grid-cols-[1.15fr_0.85fr] md:gap-12 lg:gap-20">
        {/* Left column — copy */}
        <div className="flex flex-col items-start text-left">
          {/* Micro-badge */}
          <div
            ref={heroBadgeRef}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 mb-8 rounded-full reveal bg-[#0E7C5A]/[0.08] border border-[#0E7C5A]/15 hover:bg-[#0E7C5A]/12 transition-colors duration-300"
          >
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full bg-[#0E7C5A] rounded-full opacity-75 animate-ping" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-[#0E7C5A]" />
            </span>
            <span className="font-mono text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#0E7C5A]">
              Built for UPI AutoPay · India
            </span>
          </div>

          {/* Primary headline */}
          <div ref={heroTitleRef} className="delay-100 reveal">
            <h1 className="font-sans text-[clamp(2.8rem,7vw,5.2rem)] leading-[0.92] font-[900] tracking-[-0.04em] text-[#13140F]">
              <span className="block">The salary platform</span>
              <span className="block mt-1">
                for{" "}
                <span className="relative inline-block">
                  <span className="font-display italic font-[700] gradient-text">
                    creators.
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
                </span>
              </span>
            </h1>
          </div>

          {/* Description */}
          <div ref={heroDescRef} className="mt-8 delay-200 reveal">
            <p className="font-sans max-w-[36rem] text-[16px] md:text-[17px] leading-[1.75] text-[#5C5A4E]">
              Your biggest fans unlock exclusive content through monthly UPI
              micro-billing —{" "}
              <span className="font-mono font-semibold text-[#13140F] bg-[#13140F]/[0.04] px-1.5 py-0.5 rounded-md">
                ₹29 to ₹199
              </span>
              . No credit cards, no international fees stacked on every charge.
              Just one{" "}
              <span className="font-semibold text-[#0E7C5A]">
                RBI-compliant
              </span>{" "}
              pipeline, built for Indian entertainment creators.
            </p>
          </div>

          {/* CTA */}
          <div ref={heroCtaRef} className="delay-300 reveal">
            <div className="flex flex-col items-start gap-3 mt-10">
              <a href="/signup" className="cta-primary text-[13px]">
                Claim your handle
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
              <p className="font-mono text-[10.5px] font-medium tracking-[0.1em] uppercase text-[#9A9686] pl-1">
                No card required · live in 2 minutes
              </p>
            </div>
          </div>
        </div>

        {/* Right column — signature element: a UPI auto-pay receipt */}
        <div
          ref={receiptRef}
          className="relative flex items-center justify-center md:justify-end"
        >
          {/* Floating accent chips */}
          <div
            className="hf-float absolute -top-4 -left-2 md:left-2 z-20 hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/90 backdrop-blur-sm border border-[#13140F]/8 shadow-[0_6px_24px_rgba(19,20,15,0.08)]"
            style={{ "--rot": "-4deg", animationDelay: "0.4s" }}
          >
            <span className="font-mono text-[11px] font-bold text-[#0E7C5A]">
              ₹49
            </span>
            <span className="font-sans text-[10px] text-[#9A9686]">
              /mo tier
            </span>
          </div>
          <div
            className="hf-float absolute -bottom-5 -right-2 md:-right-4 z-20 hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/90 backdrop-blur-sm border border-[#13140F]/8 shadow-[0_6px_24px_rgba(19,20,15,0.08)]"
            style={{ "--rot": "3deg", animationDelay: "1.6s" }}
          >
            <svg
              className="w-3 h-3 text-[#E8A33D]"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2L4 5v6c0 5.5 3.4 10.7 8 12 4.6-1.3 8-6.5 8-12V5l-8-3z" />
            </svg>
            <span className="font-mono text-[10.5px] font-semibold text-[#13140F]">
              e-mandate secured
            </span>
          </div>

          {/* The receipt card */}
          <div className="receipt-card relative w-full max-w-[320px] rounded-[28px] bg-white border border-[#13140F]/8 shadow-[0_30px_60px_-15px_rgba(19,20,15,0.18)] px-6 pt-6 pb-7 rotate-[-2.5deg]">
            {/* perforated edge */}
            <div className="absolute left-0 right-0 flex justify-between px-3 -translate-y-1/2 top-[58%] pointer-events-none">
              {Array.from({ length: 14 }).map((_, i) => (
                <span
                  key={i}
                  className="w-[5px] h-[5px] rounded-full bg-[#FAF7F0] border border-[#13140F]/6"
                />
              ))}
            </div>

            {/* Receipt header */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-dashed border-[#13140F]/12">
              <span className="font-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[#9A9686]">
                AutoPay receipt
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[9px] font-semibold tracking-[0.08em] uppercase text-[#0E7C5A] bg-[#0E7C5A]/[0.08] px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0E7C5A]" />
                UPI
              </span>
            </div>

            {/* Paid to section */}
            <p className="font-mono text-[10.5px] text-[#9A9686] mb-1">
              Paid to
            </p>
            <p className="font-sans text-[15px] font-semibold text-[#13140F] mb-5">
              @priya.creates
            </p>

            <div className="flex items-end justify-between mb-6">
              <div>
                <p className="font-mono text-[10.5px] text-[#9A9686] mb-1">
                  Amount
                </p>
                <p className="font-display text-[2.4rem] leading-none font-[600] gradient-text">
                  ₹49
                </p>
              </div>

              {/* Checkmark circle */}
              <div
                className={`hf-pulse-ring relative flex items-center justify-center w-11 h-11 rounded-full bg-[#0E7C5A]/10 ${
                  hasMounted && confirmed ? "confirmed" : ""
                }`}
              >
                <svg
                  className={`hf-check w-5 h-5 text-[#0E7C5A] transition-opacity duration-300 ${
                    hasMounted && confirmed
                      ? "confirmed opacity-100"
                      : "opacity-0"
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
            </div>

            {/* Status bar */}
            <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#FAF7F0]">
              <span className="font-mono text-[10px] text-[#5C5A4E]">
                Status
              </span>
              <span
                className={`font-mono text-[10px] font-semibold tracking-wide transition-colors duration-300 ${
                  hasMounted && confirmed ? "text-[#0E7C5A]" : "text-[#9A9686]"
                }`}
              >
                {!hasMounted
                  ? "PROCESSING…"
                  : confirmed
                    ? "CONFIRMED"
                    : "PROCESSING…"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
