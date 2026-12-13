import { useState, useEffect } from "react";
import { useRouter } from "next/router";

export default function Subscriptions() {
  const router = useRouter();
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  async function fetchSubscriptions() {
    try {
      const res = await fetch("/api/subscriptions/my-subscriptions");
      const data = await res.json();
      if (res.ok) {
        setSubscriptions(data.subscriptions || []);
      } else {
        setError(data.error || "Failed to load subscriptions");
      }
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function handleCancel(subscriptionId) {
    setCancellingId(subscriptionId);
    setError("");

    try {
      const res = await fetch("/api/subscriptions/cancel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subscriptionId }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to cancel subscription");
        setCancellingId(null);
        return;
      }

      // Update local state
      setSubscriptions((prev) =>
        prev.map((sub) =>
          sub._id === subscriptionId ? { ...sub, status: "cancelled" } : sub,
        ),
      );
      setCancellingId(null);
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setCancellingId(null);
    }
  }

  function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  function getStatusBadge(status) {
    switch (status) {
      case "active":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase rounded-full bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20">
            <span className="w-1.5 h-1.5 bg-[#10B981] rounded-full" />
            Active
          </span>
        );
      case "cancelled":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase rounded-full bg-red-900/30 text-red-400 border border-red-900/50">
            <span className="w-1.5 h-1.5 bg-red-400 rounded-full" />
            Cancelled
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase rounded-full bg-zinc-800/50 text-zinc-400 border border-white/[0.06]">
            {status}
          </span>
        );
    }
  }

  return (
    <main className="min-h-screen px-4 py-12 mx-auto max-w-2xl bg-[#090A0F] text-white">
      {/* Ambient glow */}
      <div className="fixed top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#8B5CF6]/[0.02] blur-3xl pointer-events-none" />

      <div className="relative">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={() => router.back()}
            className="flex items-center justify-center w-10 h-10 rounded-xl border border-white/[0.06] bg-[#12131A]/70 backdrop-blur-md hover:border-white/[0.12] transition-all duration-300 ease-out"
          >
            <svg
              className="w-5 h-5 text-zinc-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <div>
            <h1 className="text-xl font-bold tracking-tight">
              Your subscriptions
            </h1>
            <p className="text-sm text-zinc-400">
              Manage your premium channel memberships
            </p>
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2.5 p-4 mb-6 text-sm text-red-400 border rounded-xl bg-red-900/30 border-red-900/50">
            <svg
              className="w-5 h-5 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            {error}
          </div>
        )}

        {/* Subscriptions List */}
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="p-6 rounded-2xl border border-white/[0.06] bg-[#12131A]/70 animate-pulse"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-white/[0.05]" />
                  <div className="flex-1 space-y-2.5">
                    <div className="w-40 h-4 bg-white/[0.05] rounded" />
                    <div className="w-28 h-3 bg-white/[0.03] rounded" />
                  </div>
                  <div className="w-24 h-8 bg-white/[0.05] rounded-lg" />
                </div>
              </div>
            ))}
          </div>
        ) : subscriptions.length === 0 ? (
          <div className="p-16 text-center rounded-2xl border border-white/[0.06] bg-[#12131A]/70 backdrop-blur-md">
            <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
              <svg
                className="w-7 h-7 text-zinc-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-zinc-200">
              No active subscriptions
            </h3>
            <p className="mt-1.5 text-sm text-zinc-500">
              You haven't subscribed to any creators yet. Explore and support
              your favourite creators!
            </p>
            <button
              onClick={() => router.push("/")}
              className="px-6 py-3 mt-6 text-sm font-semibold text-white transition-all duration-300 ease-out rounded-xl bg-[#10B981] hover:bg-[#059669] shadow-[0_0_20px_rgba(16,185,129,0.2)]"
            >
              Browse creators
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {subscriptions.map((sub) => (
              <div
                key={sub._id}
                className="relative p-6 overflow-hidden rounded-2xl border border-white/[0.06] bg-[#12131A]/70 backdrop-blur-md transition-all duration-300 ease-out hover:border-white/[0.1]"
              >
                {/* Glass shine */}
                <div className="absolute top-0 right-0 w-48 h-48 translate-x-16 -translate-y-16 rounded-full bg-white/[0.015]" />

                <div className="relative">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      {/* Creator avatar placeholder */}
                      <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-[#10B981]/10 to-[#10B981]/5 border border-[#10B981]/20">
                        <span className="text-xl font-bold text-[#10B981]">
                          {sub.creatorName
                            ? sub.creatorName.charAt(0).toUpperCase()
                            : "?"}
                        </span>
                      </div>

                      <div>
                        <div className="flex items-center gap-2.5 mb-1">
                          <h3 className="text-base font-bold text-white">
                            {sub.creatorName || "Unknown Creator"}
                          </h3>
                          {getStatusBadge(sub.status)}
                        </div>
                        <p className="text-sm text-zinc-400">
                          @{sub.creatorUsername || "creator"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Subscription details */}
                  <div className="grid grid-cols-2 gap-4 mt-5">
                    <div className="p-3.5 rounded-xl bg-[#0D0E12] border border-white/[0.04]">
                      <p className="text-[10px] font-bold tracking-widest uppercase text-zinc-500">
                        Plan
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        {sub.planName || "Monthly Premium"}
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#0D0E12] border border-white/[0.04]">
                      <p className="text-[10px] font-bold tracking-widest uppercase text-zinc-500">
                        Amount
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#10B981]">
                        ₹{sub.amount || 0}/mo
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#0D0E12] border border-white/[0.04]">
                      <p className="text-[10px] font-bold tracking-widest uppercase text-zinc-500">
                        Next renewal
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        {sub.nextBillingDate
                          ? formatDate(sub.nextBillingDate)
                          : "—"}
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#0D0E12] border border-white/[0.04]">
                      <p className="text-[10px] font-bold tracking-widest uppercase text-zinc-500">
                        Subscribed on
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        {sub.createdAt ? formatDate(sub.createdAt) : "—"}
                      </p>
                    </div>
                  </div>

                  {/* Payment method indicator */}
                  {sub.paymentMethod && (
                    <div className="flex items-center gap-2 mt-4 text-[11px] text-zinc-500">
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        />
                      </svg>
                      {sub.paymentMethod === "upi" ? "UPI AutoPay" : "Card"} •{" "}
                      {sub.status === "active"
                        ? "Mandate active"
                        : "Mandate inactive"}
                    </div>
                  )}

                  {/* Cancel button */}
                  {sub.status === "active" && (
                    <div className="flex justify-end mt-5 pt-4 border-t border-white/[0.06]">
                      <button
                        onClick={() => handleCancel(sub._id)}
                        disabled={cancellingId === sub._id}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-red-400 transition-all duration-300 ease-out rounded-xl border border-red-900/50 bg-red-900/20 hover:bg-red-900/40 hover:border-red-500/50 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        {cancellingId === sub._id ? (
                          <>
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
                            Cancelling...
                          </>
                        ) : (
                          <>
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
                                d="M6 18L18 6M6 6l12 12"
                              />
                            </svg>
                            Cancel Subscription
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  {/* Cancelled info */}
                  {sub.status === "cancelled" && (
                    <div className="flex items-center gap-2 px-4 py-3 mt-4 text-[11px] text-zinc-500 rounded-xl bg-[#0D0E12] border border-white/[0.04]">
                      <svg
                        className="w-4 h-4 text-zinc-500 shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      {sub.cancelledAt
                        ? `Cancelled on ${formatDate(sub.cancelledAt)}`
                        : "Subscription cancelled"}
                      . Access will remain active until the end of the current
                      billing period.
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Help section */}
        <div className="p-5 mt-8 rounded-2xl border border-white/[0.06] bg-[#12131A]/70 backdrop-blur-md">
          <div className="flex items-start gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-white/[0.03] border border-white/[0.06] shrink-0">
              <svg
                className="w-4 h-4 text-zinc-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-zinc-200">
                Need help with your subscription?
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                If you're having trouble with payments or cancellations, please
                contact our support team. All recurring payments are processed
                securely via UPI AutoPay / Razorpay mandates.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
