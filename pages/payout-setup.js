import { useState } from "react";
import { useRouter } from "next/router";

export default function PayoutSetup() {
  const router = useRouter();
  const [form, setForm] = useState({
    legalName: "",
    panCard: "",
    ifscCode: "",
    accountNumber: "",
  });
  const [confirmAccount, setConfirmAccount] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [saving, setSaving] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function maskAccountNumber(num) {
    if (num.length <= 4) return num;
    return "XXXX" + num.slice(-4);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    // Validation
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (!panRegex.test(form.panCard.toUpperCase())) {
      setError("PAN Card must be in valid format (e.g., ABCDE1234F)");
      return;
    }

    const ifscRegex = /^[A-Z]{4}0[A-Z0-9]{6}$/;
    if (!ifscRegex.test(form.ifscCode.toUpperCase())) {
      setError("IFSC Code must be a valid 11-character code");
      return;
    }

    if (form.accountNumber.length < 9 || form.accountNumber.length > 18) {
      setError("Account number must be between 9 and 18 digits");
      return;
    }

    if (form.accountNumber !== confirmAccount) {
      setError("Account numbers do not match");
      return;
    }

    setSaving(true);

    try {
      const res = await fetch("/api/creators/payout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          panCard: form.panCard.toUpperCase(),
          ifscCode: form.ifscCode.toUpperCase(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to save payout details");
        setSaving(false);
        return;
      }

      setSuccess(true);
      setSaving(false);
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setSaving(false);
    }
  }

  if (success) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4 bg-[#0D0E12] text-white">
        <div className="w-full max-w-md p-10 text-center rounded-2xl bg-[#12131A]/70 backdrop-blur-md border border-white/[0.06]">
          <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 rounded-2xl bg-[#10B981]/10 border border-[#10B981]/20">
            <svg
              className="w-8 h-8 text-[#10B981]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-bold tracking-tight">
            Payout details saved
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Your banking information has been securely stored. Payouts will be
            processed to your registered account.
          </p>
          <div className="p-4 mt-6 rounded-xl bg-[#0D0E12] border border-white/[0.06]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-zinc-500">Account</span>
              <span className="text-sm font-medium text-zinc-200">
                {maskAccountNumber(form.accountNumber)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-500">IFSC</span>
              <span className="text-sm font-medium text-zinc-200">
                {form.ifscCode.toUpperCase()}
              </span>
            </div>
          </div>
          <button
            onClick={() => router.push("/dashboard")}
            className="w-full py-3.5 mt-8 text-[15px] font-semibold text-white transition-all duration-300 ease-out rounded-xl bg-[#10B981] hover:bg-[#059669] shadow-[0_0_20px_rgba(16,185,129,0.25)]"
          >
            Return to dashboard
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-4 py-12 mx-auto max-w-lg bg-[#0D0E12] text-white">
      {/* Ambient glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#10B981]/[0.015] blur-3xl pointer-events-none" />

      <div className="relative">
        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#10B981]/10 border border-[#10B981]/20">
            <svg
              className="w-5 h-5 text-[#10B981]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Payout setup</h1>
            <p className="text-sm text-zinc-400">
              Add your banking details to receive payments
            </p>
          </div>
        </div>

        {/* Security Notice */}
        <div className="flex items-start gap-3 p-4 mt-6 mb-8 rounded-xl border border-amber-500/20 bg-amber-500/[0.03]">
          <svg
            className="w-5 h-5 mt-0.5 text-amber-400 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 15v2m0 0v2m0-2h2m-2 0H10m9.364-9.364A9 9 0 1112 3a9 9 0 017.364 4.636z"
            />
          </svg>
          <p className="text-xs leading-relaxed text-amber-300/80">
            Your banking details are encrypted end-to-end. We use PCI-DSS
            compliant storage and never display full account numbers. Please
            ensure all information matches your KYC records exactly.
          </p>
        </div>

        {/* Payout Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Legal Entity / Individual Name */}
          <div>
            <label className="block mb-1.5 text-xs font-bold tracking-widest text-zinc-400 uppercase">
              Legal Entity / Individual Name
            </label>
            <input
              type="text"
              name="legalName"
              required
              placeholder="Enter name as per bank records"
              className="w-full px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 rounded-xl bg-[#12131A]/70 backdrop-blur-md border border-white/[0.06] focus:border-[#10B981]/40 transition-all duration-300 ease-out"
              value={form.legalName}
              onChange={handleChange}
            />
            <p className="mt-1.5 text-[11px] text-zinc-500">
              Must match your PAN card and bank account holder name exactly
            </p>
          </div>

          {/* PAN Card */}
          <div>
            <label className="block mb-1.5 text-xs font-bold tracking-widest text-zinc-400 uppercase">
              PAN Card
            </label>
            <div className="relative">
              <input
                type="text"
                name="panCard"
                required
                maxLength={10}
                placeholder="ABCDE1234F"
                className="w-full px-3.5 py-2.5 pr-10 text-sm text-white placeholder-zinc-500 tracking-[0.25em] uppercase rounded-xl bg-[#12131A]/70 backdrop-blur-md border border-white/[0.06] focus:border-[#10B981]/40 transition-all duration-300 ease-out"
                value={form.panCard}
                onChange={handleChange}
              />
              <svg
                className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500"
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
            </div>
            <p className="mt-1.5 text-[11px] text-zinc-500">
              Enter exactly as printed on your PAN card (auto-capitalized)
            </p>
          </div>

          {/* IFSC Code */}
          <div>
            <label className="block mb-1.5 text-xs font-bold tracking-widest text-zinc-400 uppercase">
              IFSC Code
            </label>
            <input
              type="text"
              name="ifscCode"
              required
              maxLength={11}
              placeholder="HDFC0001234"
              className="w-full px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 tracking-[0.15em] uppercase rounded-xl bg-[#12131A]/70 backdrop-blur-md border border-white/[0.06] focus:border-[#10B981]/40 transition-all duration-300 ease-out"
              value={form.ifscCode}
              onChange={handleChange}
            />
          </div>

          {/* Account Number */}
          <div>
            <label className="block mb-1.5 text-xs font-bold tracking-widest text-zinc-400 uppercase">
              Account Number
            </label>
            <input
              type="text"
              name="accountNumber"
              required
              inputMode="numeric"
              pattern="[0-9]*"
              placeholder="Enter your bank account number"
              className="w-full px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 rounded-xl bg-[#12131A]/70 backdrop-blur-md border border-white/[0.06] focus:border-[#10B981]/40 transition-all duration-300 ease-out"
              value={form.accountNumber}
              onChange={(e) => {
                const digits = e.target.value.replace(/\D/g, "");
                setForm((prev) => ({ ...prev, accountNumber: digits }));
              }}
            />
          </div>

          {/* Confirm Account Number */}
          <div>
            <label className="block mb-1.5 text-xs font-bold tracking-widest text-zinc-400 uppercase">
              Confirm Account Number
            </label>
            <input
              type="text"
              required
              inputMode="numeric"
              pattern="[0-9]*"
              placeholder="Re-enter your account number"
              className="w-full px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 rounded-xl bg-[#12131A]/70 backdrop-blur-md border border-white/[0.06] focus:border-[#10B981]/40 transition-all duration-300 ease-out"
              value={confirmAccount}
              onChange={(e) => {
                const digits = e.target.value.replace(/\D/g, "");
                setConfirmAccount(digits);
              }}
            />
            {confirmAccount.length > 0 &&
              form.accountNumber !== confirmAccount && (
                <p className="mt-1.5 text-[11px] text-red-400">
                  Account numbers do not match
                </p>
              )}
          </div>

          {error && (
            <p className="px-3 py-2 text-sm text-red-400 border rounded-lg bg-red-900/30 border-red-900/50">
              {error}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={saving}
            className="w-full py-3.5 text-[15px] font-semibold text-white transition-all duration-300 ease-out rounded-xl bg-[#10B981] hover:bg-[#059669] disabled:opacity-40 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(16,185,129,0.25)]"
          >
            {saving ? (
              <span className="flex items-center justify-center gap-2">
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
                Saving securely...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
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
                Save payout details
              </span>
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-10">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/[0.06]" />
          </div>
          <div className="relative flex justify-center">
            <span className="px-4 text-[11px] text-zinc-500 bg-[#0D0E12]">
              Secured with 256-bit encryption
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
