import useScrollReveal from "../hooks/useScrollReveal";

export default function FeatureCardDark({ icon, title, description }) {
  const ref = useScrollReveal();
  return (
    <div
      ref={ref}
      className="reveal card-dark-glow group flex items-start gap-4 p-6 rounded-2xl bg-[#1C1D24]/40 border border-white/[0.06] hover:bg-[#1C1D24]/60 hover:border-white/[0.1] transition-all duration-300"
    >
      {/* Icon with gradient background */}
      <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-[#8B5CF6]/20 to-[#8B5CF6]/5 border border-[#8B5CF6]/20 text-[#A78BFA] group-hover:from-[#8B5CF6]/30 group-hover:to-[#8B5CF6]/10 transition-all duration-300">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="mb-2 font-sans text-[17px] font-bold tracking-tight text-white group-hover:text-[#A78BFA] transition-colors duration-300">
          {title}
        </h3>
        <p className="font-sans text-sm font-normal leading-relaxed text-zinc-400">
          {description}
        </p>
      </div>
    </div>
  );
}
