import useScrollReveal from "../hooks/useScrollReveal";

export default function TestimonialCard({
  quote,
  author,
  role,
  avatar,
  delay = 0,
}) {
  const ref = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`reveal testimonial-card ${delay > 0 ? `delay-${delay}` : ""}`}
    >
      {/* Quote icon */}
      <svg
        className="w-8 h-8 mb-4 text-[#8B5CF6]/20"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
      </svg>
      <p className="font-sans mb-5 text-sm leading-relaxed text-[#6B7280] italic">
        &ldquo;{quote}&rdquo;
      </p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#A78BFA] flex items-center justify-center text-white text-xs font-bold">
          {avatar}
        </div>
        <div>
          <p className="font-sans text-sm font-semibold text-[#1A1A1A]">
            {author}
          </p>
          <p className="font-sans text-xs text-[#9CA3AF]">{role}</p>
        </div>
      </div>
    </div>
  );
}
