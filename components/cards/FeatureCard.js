import useScrollReveal from "../hooks/useScrollReveal";

export default function FeatureCard({
  icon,
  title,
  description,
  tags,
  delay = 0,
}) {
  const ref = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`reveal card-glow-hover group relative p-6 md:p-8 rounded-2xl bg-white border border-[#1A1A1A]/8 shadow-sm ${delay > 0 ? `delay-${delay}` : ""}`}
    >
      <div className="flex items-center justify-center w-12 h-12 mb-5 rounded-xl bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 text-[#8B5CF6] group-hover:bg-[#8B5CF6]/15 group-hover:border-[#8B5CF6]/30 transition-all duration-300">
        {icon}
      </div>
      <h3 className="font-sans mb-2.5 text-lg font-bold tracking-tight text-[#1A1A1A] group-hover:text-[#0E7C5A] transition-colors duration-300">
        {title}
      </h3>
      <p className="font-sans text-sm leading-relaxed text-[#6B7280]">
        {description}
      </p>
      <div className="flex flex-wrap gap-2 mt-4">
        {tags.map((tag, i) => (
          <span
            key={i}
            className="font-mono inline-flex px-2.5 py-1 text-[10px] font-bold tracking-wide uppercase rounded-full border"
            style={{
              color: tag.color || "#8B5CF6",
              backgroundColor: `${tag.color || "#8B5CF6"}14`,
              borderColor: `${tag.color || "#8B5CF6"}26`,
            }}
          >
            {tag.label}
          </span>
        ))}
      </div>
    </div>
  );
}
