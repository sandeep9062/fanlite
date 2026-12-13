import { useEffect, useRef, useState } from "react";

function useScrollReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

export default function StepCard({ number, title, description, delay = 0 }) {
  const [ref, visible] = useScrollReveal(0.2);

  return (
    <div
      ref={ref}
      className="relative flex flex-col items-start text-left transition-all duration-700 ease-out group"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transitionDelay: `${delay}ms`,
      }}
    >
      <div className="flex items-center w-full gap-4 mb-5">
        <span className="step-number">{number}</span>
        <span className="flex-1 h-px bg-gradient-to-r from-[#0E7C5A]/20 to-transparent" />
      </div>

      <h3 className="font-sans text-[17px] font-semibold tracking-tight text-[#13140F] mb-2 group-hover:text-[#0E7C5A] transition-colors duration-300">
        {title}
      </h3>
      <p className="font-sans text-[14px] leading-relaxed text-[#5C5A4E]">
        {description}
      </p>
    </div>
  );
}
