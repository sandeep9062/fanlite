import useScrollReveal from "../hooks/useScrollReveal";

export default function StatCard({
  value,
  suffix,
  label,
  gradient,
  icon,
  rotate = "0",
}) {
  const ref = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`reveal-scale group card-tilt ${rotate} hover:rotate-0 rounded-2xl p-6 md:p-8 ${gradient} shadow-lg hover:shadow-2xl stat-card-enhanced`}
    >
      <div className="flex flex-col h-full">
        <div className="mb-4">{icon}</div>
        <p className="mb-2 font-sans text-3xl font-black leading-none tracking-tight md:text-4xl">
          {value}
        </p>
        <p className="mt-auto font-sans text-sm font-medium leading-tight md:text-base text-white/80">
          {label}
        </p>
      </div>
    </div>
  );
}
