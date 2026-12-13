export default function NavLink({ href, children }) {
  return (
    <a
      href={href}
      className="relative font-sans text-[13px] font-medium text-[#5C5A4E] hover:text-[#13140F] transition-colors duration-200 group"
    >
      {children}
      <span className="absolute left-0 -bottom-1 h-px w-0 bg-[#0E7C5A] transition-all duration-300 group-hover:w-full" />
    </a>
  );
}
