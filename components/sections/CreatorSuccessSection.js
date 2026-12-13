export default function CreatorSuccessSection() {
  return (
    <section className="relative px-6 py-20 md:py-28 bg-gradient-to-br from-[#D4EAF7] via-[#E8F4FD] to-[#D4EAF7] overflow-hidden">
      {/* Subtle ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#8B5CF6]/[0.03] blur-[120px] pointer-events-none" />

      <div className="relative grid items-center max-w-6xl grid-cols-1 gap-12 mx-auto md:grid-cols-2">
        {/* Left Column — Text Content */}
        <div>
          <h2 className="mb-6 font-sans text-4xl font-black leading-none tracking-tighter text-left uppercase text-zinc-950 md:text-5xl lg:text-6xl">
            Creator Success Team
          </h2>
          <p className="max-w-md mb-8 font-sans text-base font-medium leading-relaxed text-zinc-800 md:text-lg">
            Our Creator Success team partners with you at every stage of your
            journey, helping you launch, grow, and maximize your revenue on
            Maldolite.
          </p>
          <a href="/signup" className="inline-flex rounded-full cta-primary">
            Talk to Us
          </a>
        </div>

        {/* Right Column — Polaroid Card */}
        <div className="transform polaroid-card md:rotate-2">
          {/* Image Box */}
          <div className="image-placeholder w-full aspect-[4/3] rounded-lg">
            <svg
              className="w-20 h-20 text-zinc-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </div>
          {/* Handwritten Accent Text */}
          <span className="block mt-5 text-2xl italic tracking-normal text-center font-display md:text-3xl text-zinc-900">
            We got your back!
          </span>
        </div>
      </div>
    </section>
  );
}
