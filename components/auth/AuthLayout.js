/**
 * AuthLayout — shared branded shell for the login & signup pages.
 *
 * Left: dark brand panel with ambient glows, feature points, stats and a
 * floating "subscription" receipt card (hidden on small screens).
 * Right: a glass form card that renders the page's own form as `children`.
 */

const PANELS = {
  login: {
    eyebrow: "Members sign-in",
    headline: "Welcome back to",
    accent: "Fanlite.",
    description:
      "Log in to manage your subscriptions, unlock exclusive drops and keep supporting the creators you love.",
    points: [
      "Access everything you've already unlocked",
      "Manage your UPI AutoPay subscriptions",
      "One account for fans and creators",
    ],
    stats: [
      { value: "12k+", label: "Creators" },
      { value: "₹4.2Cr+", label: "Paid out" },
      { value: "0%", label: "1st mo. fee" },
    ],
    quote:
      "Fanlite turned my casual audience into a predictable monthly income. Payouts hit my bank like clockwork.",
    author: "Riya Sharma",
    role: "Comedy creator · 48k fans",
  },
  signup: {
    eyebrow: "Create your account",
    headline: "Turn your audience into a",
    accent: "salary.",
    description:
      "Launch your creator page in minutes, get paid every month through UPI AutoPay and keep 100% of your first month.",
    points: [
      "Set up your page in under 3 minutes",
      "Micro-pricing from ₹29 to ₹199",
      "Instant, direct payouts to your bank",
    ],
    stats: [
      { value: "3 min", label: "Setup time" },
      { value: "₹29+", label: "Price tiers" },
      { value: "0%", label: "1st mo. fee" },
    ],
    quote:
      "I claimed my handle on a Sunday and had my first 40 paying fans by Wednesday. It genuinely feels effortless.",
    author: "Maldolite",
    role: "Dance creator · 120k fans",
  },
};

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="w-3.5 h-3.5" aria-hidden="true">
      <path
        d="M4.5 10.5l3.2 3.2L15.5 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowLeftIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-3.5 h-3.5" aria-hidden="true">
      <path
        d="M10 19l-7-7 7-7M3 12h18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function AuthLayout({
  variant = "login",
  badge,
  title,
  subtitle,
  children,
  footer,
}) {
  const panel = PANELS[variant] || PANELS.login;

  return (
    <main className="relative flex min-h-screen w-full bg-[#FAF8F5]">
      {/* ================= BRAND PANEL ================= */}
      <aside className="auth-aside relative hidden w-[46%] flex-col overflow-hidden lg:flex xl:w-1/2">
        <div className="absolute inset-0 pointer-events-none auth-aside-grid opacity-70" />
        <div className="absolute inset-0 pointer-events-none hf-grain opacity-40" />
        <div className="absolute rounded-full pointer-events-none -left-24 -top-24 h-[380px] w-[380px] bg-[#0E7C5A]/40 blur-[120px]" />
        <div className="absolute rounded-full pointer-events-none -bottom-28 -right-20 h-[360px] w-[360px] bg-[#8B5CF6]/25 blur-[130px]" />

        {/* Top bar */}
        <div className="relative z-10 flex items-center justify-between px-9 pt-8 xl:px-12">
          <a
            href="/"
            className="font-sans text-xl font-bold tracking-tight text-white transition-colors hover:text-[#6EE7B7]"
          >
            Fanlite.
          </a>
          <a
            href="/"
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-sans text-[11px] font-semibold tracking-wide text-white/70 backdrop-blur transition-all hover:border-white/30 hover:bg-white/10 hover:text-white"
          >
            <ArrowLeftIcon />
            Back home
          </a>
        </div>

        {/* Floating receipt card */}
        <div className="auth-float pointer-events-none absolute right-8 top-[26%] z-10 hidden xl:block">
          <div className="w-56 rounded-2xl border border-white/10 bg-white/[0.97] p-4 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.55)]">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#9CA3AF]">
                Monthly
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#10B981]/[0.12] px-2 py-0.5 font-sans text-[9.5px] font-bold uppercase tracking-wide text-[#059669]">
                Active
              </span>
            </div>
            <div className="flex items-end justify-between mt-3">
              <div>
                <div className="font-sans text-xl font-[800] tracking-tight text-[#13140F]">
                  ₹149
                </div>
                <div className="font-sans text-[11px] text-[#9CA3AF]">
                  @maldolite
                </div>
              </div>
              <span className="pulse-dot flex h-7 w-7 items-center justify-center rounded-full bg-[#0E7C5A] text-white">
                <CheckIcon />
              </span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="relative z-10 flex flex-1 flex-col justify-center px-9 py-12 xl:px-12">
          <span className="auth-anim inline-flex w-fit items-center gap-2.5 rounded-full border border-[#10B981]/[0.25] bg-[#10B981]/[0.10] px-4 py-1.5">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full rounded-full bg-[#10B981] opacity-75 animate-ping" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-[#10B981]" />
            </span>
            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#6EE7B7]">
              {panel.eyebrow}
            </span>
          </span>

          <h2 className="auth-anim auth-delay-1 mt-7 max-w-lg font-sans text-[clamp(2rem,3.1vw,2.85rem)] font-[900] leading-[1.04] tracking-[-0.035em] text-white">
            {panel.headline}{" "}
            <span className="relative inline-block font-display italic font-[700] text-[#6EE7B7]">
              {panel.accent}
              <svg
                className="absolute left-0 w-full -bottom-1.5"
                viewBox="0 0 200 10"
                height="8"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 7C40 3 90 2 198 5"
                  stroke="#10B981"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.55"
                />
              </svg>
            </span>
          </h2>

          <p className="auth-anim auth-delay-2 mt-6 max-w-md font-sans text-[15px] leading-relaxed text-white/60">
            {panel.description}
          </p>

          <ul className="auth-anim auth-delay-3 mt-9 space-y-4">
            {panel.points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#10B981]/[0.15] text-[#6EE7B7] ring-1 ring-inset ring-[#10B981]/[0.25]">
                  <CheckIcon />
                </span>
                <span className="font-sans text-[14px] leading-relaxed text-white/75">
                  {point}
                </span>
              </li>
            ))}
          </ul>

          <div className="auth-anim auth-delay-4 mt-10 grid max-w-md grid-cols-3 gap-3">
            {panel.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 backdrop-blur-sm"
              >
                <div className="font-sans text-lg font-[800] tracking-tight text-white">
                  {stat.value}
                </div>
                <div className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-white/55">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial */}
        <div className="relative z-10 border-t border-white/10 px-9 pb-8 pt-6 xl:px-12">
          <p className="auth-anim auth-delay-5 max-w-md font-sans text-[13px] italic leading-relaxed text-white/70">
            &ldquo;{panel.quote}&rdquo;
          </p>
          <div className="flex items-center gap-3 mt-4">
            <div className="flex -space-x-2">
              {["R", "M", "A"].map((initial) => (
                <span
                  key={initial}
                  className="flex items-center justify-center w-8 h-8 text-[11px] font-bold text-white rounded-full ring-2 ring-[#0C1712] bg-gradient-to-br from-[#0E7C5A] to-[#10B981]"
                >
                  {initial}
                </span>
              ))}
            </div>
            <div>
              <p className="font-sans text-[12px] font-semibold text-white">
                {panel.author}
              </p>
              <p className="font-sans text-[11px] text-white/55">{panel.role}</p>
            </div>
          </div>
        </div>
      </aside>


      {/* ================= FORM PANEL ================= */}
      <section className="relative flex flex-col w-full lg:w-[54%] xl:w-1/2">
        {/* Mobile top bar */}
        <div className="flex items-center justify-between px-6 pt-6 lg:hidden">
          <a
            href="/"
            className="font-sans text-xl font-bold tracking-tight text-[#1A1A1A]"
          >
            Fanlite.
          </a>
          <a
            href="/"
            className="inline-flex items-center gap-1.5 font-sans text-[12px] font-semibold text-[#6B7280] transition-colors hover:text-[#1A1A1A]"
          >
            <ArrowLeftIcon />
            Back
          </a>
        </div>

        <div className="flex flex-1 items-center justify-center px-5 py-10 sm:px-8">
          <div className="w-full max-w-[440px]">
            <div className="auth-card auth-anim p-7 sm:p-9">
              <div className="mb-7">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0E7C5A]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0E7C5A]" />
                  {badge}
                </span>
                <h1 className="mt-3 font-display text-[2rem] leading-tight tracking-[-0.02em] text-[#1A1A1A]">
                  {title}
                </h1>
                <p className="mt-2 font-sans text-sm leading-relaxed text-[#6B7280]">
                  {subtitle}
                </p>
              </div>
              {children}
            </div>

            {footer && (
              <div className="mt-6 text-center auth-anim auth-delay-2">
                {footer}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

