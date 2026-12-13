import { useState } from "react";
import SectionBadge from "../common/SectionBadge";
import useScrollReveal from "../hooks/useScrollReveal";
import { FAQS } from "../../lib/plans";

function PlusIcon({ open }) {
  return (
    <span
      className={`relative flex items-center justify-center w-6 h-6 shrink-0 rounded-full border transition-colors duration-300 ${
        open
          ? "bg-[#0E7C5A] border-[#0E7C5A] text-white"
          : "bg-[#13140F]/[0.04] border-[#13140F]/10 text-[#5C5A4E]"
      }`}
      aria-hidden="true"
    >
      {/* Vertical stroke rotates away to form a minus when open */}
      <span className="absolute w-2.5 h-[1.5px] rounded-full bg-current" />
      <span
        className={`absolute w-2.5 h-[1.5px] rounded-full bg-current transition-transform duration-300 ${
          open ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
        }`}
      />
    </span>
  );
}

export default function PricingFAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const headerRef = useScrollReveal(0.01);
  const listRef = useScrollReveal(0.01);

  const toggle = (index) =>
    setOpenIndex((current) => (current === index ? -1 : index));

  return (
    <section className="relative px-6 py-20 overflow-hidden md:py-28 bg-[#FAF7F0] border-t border-[#13140F]/6">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-[#0E7C5A]/[0.04] blur-[100px] pointer-events-none" />

      <div className="relative max-w-3xl mx-auto">
        <div ref={headerRef} className="mb-12 text-center reveal">
          <SectionBadge>Questions</SectionBadge>
          <h2 className="font-sans text-[28px] md:text-[42px] font-[900] tracking-[-0.03em] text-[#13140F] leading-[1.05]">
            The fine print,{" "}
            <span className="font-display italic font-[600] gradient-text">
              in plain words.
            </span>
          </h2>
          <p className="font-sans mt-4 text-[#5C5A4E] text-sm md:text-[15px] max-w-md mx-auto leading-relaxed">
            Everything a creator asks before handing over their audience.
          </p>
        </div>

        {/* Accordion */}
        <div ref={listRef} className="space-y-3 reveal">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.q}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "bg-white border-[#0E7C5A]/20 shadow-[0_16px_40px_-24px_rgba(19,20,15,0.3)]"
                    : "bg-white/60 border-[#13140F]/[0.07] hover:border-[#13140F]/[0.14]"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    id={`faq-button-${index}`}
                    className="flex items-center justify-between gap-4 w-full px-5 py-5 text-left md:px-6"
                  >
                    <span className="font-sans text-[14px] font-semibold leading-snug text-[#13140F]">
                      {faq.q}
                    </span>
                    <PlusIcon open={isOpen} />
                  </button>
                </h3>

                {/* Panel — animated via grid-rows so it needs no fixed height */}
                <div
                  id={`faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`faq-button-${index}`}
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 font-sans text-[13.5px] leading-[1.75] text-[#5C5A4E] md:px-6">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Still unsure? */}
        <div className="mt-10 text-center">
          <p className="font-sans text-[13px] text-[#5C5A4E]">
            Something not covered here?{" "}
            <a
              href="mailto:hello@creatorsaas.com"
              className="font-semibold text-[#0E7C5A] hover:text-[#0B6249] transition-colors duration-200"
            >
              Ask us directly
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
