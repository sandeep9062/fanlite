import { useState } from "react";

export default function CreatorPage({ creator, content, isSubscriber }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubscribe() {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/subscriptions/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ creatorId: creator._id }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        setLoading(false);
        return;
      }

      // Open Razorpay checkout
      const options = {
        key: data.key,
        subscription_id: data.subscription_id,
        name: data.name,
        description: data.description,
        currency: data.currency,
        amount: data.amount,
        handler: function () {
          // On successful payment the webhook will activate the subscription
          window.location.reload();
        },
        prefill: {
          contact: "",
          email: "",
        },
        theme: {
          color: "#10B981",
        },
        modal: {
          ondismiss: function () {
            setLoading(false);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  if (!creator) {
    return (
      <main className="flex items-center justify-center min-h-screen bg-[#090A0F]">
        <div className="text-center">
          <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#12131A]/70 backdrop-blur-md border border-white/[0.06]">
            <span className="text-2xl">🎭</span>
          </div>
          <p className="text-zinc-400">This creator page doesn't exist.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#090A0F] text-white">
      {/* ===== HEADER PROFILE SECTION ===== */}
      <div className="relative max-w-2xl px-4 pt-16 pb-6 mx-auto">
        {/* Ambient glow behind avatar */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full bg-[#10B981]/[0.08] blur-3xl pointer-events-none" />

        {/* Profile Avatar with gradient ring */}
        <div className="flex flex-col items-center mb-6">
          <div className="relative mb-4">
            {/* Gradient ring indicator */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#10B981] via-[#34D399] to-[#10B981] p-[2px]">
              <div className="w-full h-full rounded-full bg-[#090A0F]" />
            </div>
            <div className="relative flex items-center justify-center w-24 h-24 text-3xl font-bold rounded-full bg-[#12131A] border border-white/[0.06]">
              {creator.username[0].toUpperCase()}
            </div>
          </div>

          <h1 className="text-[22px] font-bold tracking-tight">
            @{creator.username}
          </h1>

          {/* Social statistics */}
          <div className="flex items-center gap-5 mt-3">
            <div className="flex items-center gap-1.5 text-sm text-zinc-400">
              <svg
                className="w-4 h-4 text-[#10B981]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span className="font-medium text-white">
                {creator.subscriberCount}
              </span>
              <span>subscribers</span>
            </div>
            <div className="w-px h-4 bg-white/[0.06]" />
            <div className="flex items-center gap-1.5 text-sm text-zinc-400">
              <svg
                className="w-4 h-4 text-[#10B981]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
              <span className="font-medium text-white">{content.length}</span>
              <span>posts</span>
            </div>
          </div>
        </div>

        {/* Bio */}
        {creator.bio && (
          <p className="max-w-md mx-auto mb-8 text-sm leading-relaxed text-center text-zinc-400">
            {creator.bio}
          </p>
        )}

        {/* ===== LOCKED STATE OVERLAY (Non-subscriber) ===== */}
        {!isSubscriber && (
          <div className="relative mb-10 overflow-hidden rounded-2xl">
            {/* Abstract colorful blurred background */}
            <div className="absolute inset-0">
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[#8B5CF6]/[0.12] blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-[#10B981]/[0.1] blur-3xl" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-[#F59E0B]/[0.06] blur-3xl" />
            </div>

            {/* Glassmorphism overlay */}
            <div className="relative p-8 text-center backdrop-blur-2xl bg-black/40 border border-white/[0.06]">
              {/* Lock icon in micro-border circle */}
              <div className="flex items-center justify-center w-14 h-14 mx-auto mb-4 rounded-full border border-white/[0.1] bg-white/[0.03]">
                <svg
                  className="w-6 h-6 text-zinc-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>

              <p className="text-lg font-bold tracking-tight text-white">
                Exclusive Content
              </p>
              <p className="mt-1 text-sm text-zinc-400">
                Subscribe to unlock all posts & media
              </p>

              {error && (
                <p className="px-3 py-2 mt-4 text-sm text-red-400 border rounded-lg bg-red-900/30 border-red-900/50">
                  {error}
                </p>
              )}

              <button
                onClick={handleSubscribe}
                disabled={loading}
                className="inline-flex items-center gap-2 px-8 py-3.5 mt-5 text-[15px] font-semibold text-white transition-all duration-300 ease-out rounded-xl bg-[#10B981] hover:bg-[#059669] disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(16,185,129,0.25)] hover:shadow-[0_0_32px_rgba(16,185,129,0.4)]"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg
                      className="w-5 h-5 animate-spin"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    Processing...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                    Unlock Feed for ₹{creator.monthlyPrice}/month
                  </span>
                )}
              </button>
            </div>
          </div>
        )}

        {/* ===== MEDIA CONTENT FEED ===== */}
        <h2 className="mb-4 text-xs font-bold tracking-widest uppercase text-zinc-400">
          Posts
        </h2>
        <div className="pb-32 space-y-4">
          {content.length === 0 && (
            <div className="p-10 text-center rounded-2xl bg-[#12131A]/70 backdrop-blur-md border border-white/[0.06]">
              <div className="flex items-center justify-center w-12 h-12 mx-auto mb-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <svg
                  className="w-5 h-5 text-zinc-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                  />
                </svg>
              </div>
              <p className="text-sm text-zinc-500">No posts yet.</p>
            </div>
          )}
          {content.map((item) => (
            <div
              key={item._id}
              className="overflow-hidden rounded-2xl bg-[#12131A]/70 backdrop-blur-md border border-white/[0.06] transition-all duration-300 ease-out hover:border-white/[0.1]"
            >
              {item.caption && (
                <div className="px-5 pt-5 pb-2">
                  <p className="text-sm leading-relaxed text-zinc-200">
                    {item.caption}
                  </p>
                </div>
              )}
              {item.mediaUrl ? (
                <div className="px-5 pb-5">
                  <div className="flex items-center gap-2.5 px-4 py-3 text-xs font-medium rounded-xl bg-[#10B981]/10 border border-[#10B981]/20 text-[#10B981]">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                      />
                    </svg>
                    <span>Media attached</span>
                  </div>
                </div>
              ) : (
                <div className="relative">
                  {/* Frosted glass blur overlay for locked content */}
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 backdrop-blur-xl bg-black/40">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full border border-white/[0.1] bg-white/[0.03]">
                      <svg
                        className="w-5 h-5 text-zinc-300"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                        />
                      </svg>
                    </div>
                    <p className="text-sm font-medium text-zinc-300">
                      Subscribers only
                    </p>
                    {!isSubscriber && (
                      <button
                        onClick={handleSubscribe}
                        disabled={loading}
                        className="px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 ease-out rounded-lg bg-[#10B981] hover:bg-[#059669] shadow-[0_0_16px_rgba(16,185,129,0.2)] disabled:opacity-50"
                      >
                        Unlock for ₹{creator.monthlyPrice}/month
                      </button>
                    )}
                  </div>
                  {/* Placeholder content behind blur */}
                  <div className="h-48 bg-gradient-to-br from-[#1E1F2E] to-[#12131A]" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ===== MOBILE FLOAT ACTION BAR ===== */}
      {!isSubscriber && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-32px)] max-w-md">
          <div className="flex items-center justify-between px-5 py-3.5 rounded-2xl bg-[#161822]/90 backdrop-blur-xl border border-white/[0.08] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.7)]">
            {/* Pricing label */}
            <div>
              <p className="text-lg font-bold tracking-tight text-white">
                ₹{creator.monthlyPrice}
                <span className="text-xs font-medium text-zinc-400">
                  /month
                </span>
              </p>
              <p className="text-[11px] text-zinc-500">
                Unlock all exclusive content
              </p>
            </div>

            {/* Subscribe CTA */}
            <button
              onClick={handleSubscribe}
              disabled={loading}
              className="px-6 py-3 text-sm font-semibold text-white transition-all duration-300 ease-out rounded-xl bg-[#10B981] hover:bg-[#059669] disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_16px_rgba(16,185,129,0.25)]"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Processing
                </span>
              ) : (
                "Subscribe via UPI"
              )}
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export async function getServerSideProps({ params, req }) {
  // Imported inside getServerSideProps so Mongoose stays out of the client
  // bundle — a top-level import makes mongoose.models undefined in the browser.
  const [
    { default: dbConnect },
    { default: Creator },
    { default: Content },
    { default: Subscription },
    { getUserFromRequest },
  ] = await Promise.all([
    import("../lib/dbConnect"),
    import("../models/Creator"),
    import("../models/Content"),
    import("../models/Subscription"),
    import("../lib/auth"),
  ]);

  await dbConnect();

  const creator = await Creator.findOne({ username: params.username }).lean();
  if (!creator) {
    return { props: { creator: null, content: [], isSubscriber: false } };
  }

  const authUser = getUserFromRequest(req);
  let isSubscriber = false;
  if (authUser) {
    const sub = await Subscription.findOne({
      fan: authUser.userId,
      creator: creator._id,
      status: "active",
    }).lean();
    isSubscriber = !!sub;
  }

  const contentDocs = await Content.find({ creator: creator._id })
    .sort({ createdAt: -1 })
    .lean();
  const content = contentDocs.map((item) => ({
    _id: item._id.toString(),
    caption: item.caption,
    type: item.type,
    mediaUrl: item.locked && !isSubscriber ? null : item.mediaUrl,
  }));

  return {
    props: {
      creator: JSON.parse(JSON.stringify(creator)),
      content,
      isSubscriber,
    },
  };
}
