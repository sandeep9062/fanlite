export default function KeepEarningsSection() {
  return (
    <section className="relative px-6 py-24 bg-gradient-to-br from-[#F3E2F5] via-[#FAF7F0] to-[#F3E2F5] overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full bg-[#8B5CF6]/[0.04] blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#E8A33D]/[0.03] blur-[80px] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center min-h-[500px] md:min-h-[600px] gap-8 md:gap-0">
        {/* LAYER 1: THE RETRO PHOTO FRAME (Left Base Layer) */}
        <div className="relative z-10 w-full max-w-md transform polaroid-card md:-translate-x-12">
          {/* Image Box */}
          <div className="image-placeholder w-full aspect-[4/4] rounded-xl">
            <svg
              className="w-24 h-24 text-zinc-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
              />
            </svg>
          </div>
          {/* Script Typography — Handwritten quote */}
          <span className="block mt-6 text-2xl italic leading-tight tracking-normal text-center font-display md:text-3xl text-zinc-900">
            &ldquo;Maldolite is my primary source of income&rdquo;
          </span>
        </div>

        {/* LAYER 2: THE CONVERSION BLOCK (Right Overlapping Layer) */}
        <div className="relative z-30 w-full max-w-sm conversion-block md:absolute md:right-4 md:bottom-20">
          <h3 className="mb-6 font-sans text-3xl font-black leading-none tracking-tighter uppercase text-zinc-950 md:text-4xl">
            Keep What You Earn
          </h3>
          <a
            href="/signup"
            className="block w-full py-4 font-sans text-xs font-bold tracking-tight text-center text-white uppercase transition-all cursor-pointer rounded-2xl bg-zinc-950 hover:bg-zinc-800 hover:-translate-y-0.5 active:translate-y-0"
          >
            Apply Now
          </a>
        </div>

        {/* LAYER 3: THE CIRCULAR TRUST STAMP (Top Overlapping Badge) */}
        <div className="absolute z-40 trust-stamp -top-10 left-6 -rotate-12 hover:rotate-0">
          <div className="flex flex-col items-center justify-center leading-tight">
            <span className="text-[5px] font-bold tracking-[0.08em] text-zinc-500 uppercase block leading-none">
              &bull; Creators
            </span>
            <span className="text-[5px] font-bold tracking-[0.08em] text-zinc-500 uppercase block leading-none">
              Keep &bull;
            </span>
            <div className="w-4 h-4 rounded-full bg-zinc-950 flex items-center justify-center mt-0.5 mb-0.5">
              <svg
                className="w-2.5 h-2.5 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={3}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <span className="text-[5px] font-bold tracking-[0.08em] text-zinc-500 uppercase block leading-none">
              90% of
            </span>
            <span className="text-[5px] font-bold tracking-[0.08em] text-zinc-500 uppercase block leading-none">
              Earnings
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
