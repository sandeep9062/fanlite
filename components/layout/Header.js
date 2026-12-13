import NavLink from "../common/NavLink";

export default function Header({ user }) {
  return (
    <header className="sticky top-0 z-50 bg-[#FAF8F5]/80 backdrop-blur-xl border-b border-black/[0.04]">
      <div className="flex items-center justify-between h-16 px-6 mx-auto max-w-7xl md:h-20">
        <a href="/" className="flex items-center gap-2 group">
          <span className="font-sans text-xl md:text-2xl font-bold tracking-tight text-[#1A1A1A] transition-colors duration-200 group-hover:text-[#0E7C5A]">
            Fanlite.
          </span>
        </a>
        <div className="flex items-center gap-6 md:gap-8">
          <a
            href="/pricing"
            className="font-sans text-[13px] font-medium text-[#5C5A4E] hover:text-[#13140F] transition-colors duration-200"
          >
            Pricing
          </a>
          {user ? (
            <a
              href="/dashboard"
              className="btn-shine inline-flex items-center px-6 py-2.5 font-sans text-[11px] font-bold tracking-[0.12em] uppercase text-white bg-red-600 rounded-full hover:bg-red-700 transition-all duration-200 hover:-translate-y-0.5 shadow-sm hover:shadow-md"
            >
              Dashboard
            </a>
          ) : (
            <a
              href="/login"
              className="btn-shine inline-flex items-center px-6 py-2.5 font-sans text-[11px] font-bold tracking-[0.12em] uppercase text-white bg-[#1A1A1A] rounded-full hover:bg-[#333] transition-all duration-200 hover:-translate-y-0.5 shadow-sm hover:shadow-md"
            >
              Apply Now
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
