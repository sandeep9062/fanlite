import { useState } from "react";
import { useRouter } from "next/router";
import AuthLayout from "../components/auth/AuthLayout";
import AuthField from "../components/auth/AuthField";

/* ===== ICONS ===== */
function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden="true">
      <path
        d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.1a7.5 7.5 0 0 1 15 0v.15a1.5 1.5 0 0 1-1.5 1.5H6a1.5 1.5 0 0 1-1.5-1.5v-.15Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden="true">
      <path
        d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden="true">
      <path
        d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function EyeIcon({ off = false }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden="true">
      {off ? (
        <path
          d="M3 3l18 18M10.6 5.2A9.5 9.5 0 0 1 12 5c5 0 9 4.5 9 7 0 .8-.5 1.9-1.4 3M6.3 6.8C3.9 8.4 3 10.6 3 12c0 2.5 4 7 9 7 1.5 0 2.9-.4 4.1-1.1M9.9 9.9a3 3 0 0 0 4.2 4.2"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Zm9.5 2.75a2.75 2.75 0 1 0 0-5.5 2.75 2.75 0 0 0 0 5.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden="true">
      <path
        d="M12 20.25s-7.5-4.5-7.5-9.75A4.5 4.5 0 0 1 12 7.5a4.5 4.5 0 0 1 7.5 3c0 5.25-7.5 9.75-7.5 9.75Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden="true">
      <path
        d="M12 3l1.9 4.85L18.75 9.75 13.9 11.65 12 16.5l-1.9-4.85L5.25 9.75l4.85-1.9L12 3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4 mt-px shrink-0" aria-hidden="true">
      <circle cx="10" cy="10" r="8.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 6v5M10 13.75v.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/* ===== PASSWORD STRENGTH ===== */
const STRENGTH_STEPS = [
  { label: "Too short", color: "#EF4444", filled: 0 },
  { label: "Weak", color: "#F97316", filled: 1 },
  { label: "Fair", color: "#EAB308", filled: 2 },
  { label: "Strong", color: "#10B981", filled: 3 },
  { label: "Excellent", color: "#059669", filled: 4 },
];

function getPasswordScore(password) {
  if (!password) return 0;
  let score = 0;
  if (password.length >= 6) score += 1;
  if (password.length >= 10) score += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  return Math.min(score, 4);
}

export default function Signup() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "fan",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const strength = STRENGTH_STEPS[getPasswordScore(form.password)];

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setLoading(false);

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        return;
      }

      router.push(form.role === "creator" ? "/dashboard" : "/");
    } catch (err) {
      setLoading(false);
      setError("Network error — please check your connection and try again.");
    }
  }

  const roleOptions = [
    { value: "fan", label: "I'm a fan", Icon: HeartIcon },
    { value: "creator", label: "I'm a creator", Icon: SparkleIcon },
  ];

  return (
    <AuthLayout
      variant="signup"
      badge="Get started"
      title="Create your account"
      subtitle="Join as a fan to support your favourites, or launch your own creator page."
      footer={
        <p className="font-sans text-sm text-[#6B7280]">
          Already have an account?{" "}
          <a href="/login" className="auth-link">
            Log in
          </a>
        </p>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Role selector */}
        <div>
          <span className="auth-label">I&apos;m joining as</span>
          <div className="auth-role" role="group" aria-label="Account type">
            {roleOptions.map(({ value, label, Icon }) => {
              const active = form.role === value;
              return (
                <button
                  key={value}
                  type="button"
                  data-active={active}
                  aria-pressed={active}
                  onClick={() => setForm({ ...form, role: value })}
                  className="auth-role-item"
                >
                  <Icon />
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <AuthField
          label="Full name"
          htmlFor="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Aarav Sharma"
          icon={<UserIcon />}
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <AuthField
          label="Email address"
          htmlFor="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          icon={<MailIcon />}
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <div>
          <AuthField
            label="Password"
            htmlFor="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="At least 6 characters"
            icon={<LockIcon />}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
            trailing={
              <button
                type="button"
                className="auth-eye"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
              >
                <EyeIcon off={showPassword} />
              </button>
            }
          />

          {/* Strength meter */}
          <div className="mt-3">
            <div className="flex items-center gap-1.5">
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className="h-1 flex-1 rounded-full transition-colors duration-300"
                  style={{
                    backgroundColor:
                      i < strength.filled ? strength.color : "rgba(19,20,15,0.08)",
                  }}
                />
              ))}
            </div>
            <p className="mt-2 font-sans text-[11.5px] font-medium text-[#6B7280]">
              Password strength:{" "}
              <span style={{ color: strength.color }}>{strength.label}</span>
            </p>
          </div>
        </div>

        {error && (
          <div className="auth-alert" role="alert">
            <AlertIcon />
            <span>{error}</span>
          </div>
        )}

        <button type="submit" disabled={loading} className="auth-btn">
          {loading ? (
            <>
              <span className="auth-spinner" />
              Creating account…
            </>
          ) : (
            "Create my account"
          )}
        </button>

        <p className="font-sans text-[11.5px] leading-relaxed text-center text-[#9CA3AF]">
          By creating an account you agree to our{" "}
          <a href="/legal/terms" className="auth-link">
            Terms
          </a>{" "}
          and{" "}
          <a href="/legal/privacy" className="auth-link">
            Privacy Policy
          </a>
          .
        </p>
      </form>
    </AuthLayout>
  );
}

