/**
 * AuthField — a labeled text input used across the auth pages.
 *
 * Renders an optional leading icon, an optional trailing control
 * (e.g. a password visibility toggle) and forwards all remaining
 * props straight to the underlying <input>.
 */
export default function AuthField({
  label,
  htmlFor,
  icon,
  trailing,
  className = "",
  ...props
}) {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={htmlFor} className="auth-label">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {icon && (
          <span
            className="pointer-events-none absolute left-3.5 flex text-[#9CA3AF]"
            aria-hidden="true"
          >
            {icon}
          </span>
        )}
        <input
          id={htmlFor}
          className={`auth-input ${icon ? "pl-11" : ""} ${
            trailing ? "pr-12" : ""
          } ${className}`}
          {...props}
        />
        {trailing && (
          <span className="absolute right-1.5 flex items-center">{trailing}</span>
        )}
      </div>
    </div>
  );
}
