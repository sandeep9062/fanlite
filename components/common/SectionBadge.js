export default function SectionBadge({ children, color = "green" }) {
  const colorClasses = {
    green: "bg-[#0E7C5A]/[0.08] border-[#0E7C5A]/15 text-[#0E7C5A]",
    purple: "bg-[#8B5CF6]/[0.08] border-[#8B5CF6]/15 text-[#8B5CF6]",
    default: "bg-[#13140F]/[0.04] border-[#13140F]/10 text-[#5C5A4E]",
  };

  const selectedColor = colorClasses[color] || colorClasses.default;

  return (
    <div
      className={`inline-flex items-center gap-2.5 px-4 py-1.5 mb-5 rounded-full border ${selectedColor}`}
    >
      <span className="relative flex w-2 h-2">
        <span className="absolute inline-flex w-full h-full bg-current rounded-full opacity-75 animate-ping" />
        <span className="relative inline-flex w-2 h-2 bg-current rounded-full" />
      </span>
      <span className="font-mono text-[10.5px] font-semibold tracking-[0.14em] uppercase">
        {children}
      </span>
    </div>
  );
}
