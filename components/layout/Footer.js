export default function Footer() {
  return (
    <footer className="px-6 py-12 bg-white border-t border-[#1A1A1A]/6">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <a href="/" className="group">
              <span className="font-sans text-xl font-bold tracking-tight text-[#1A1A1A] group-hover:text-[#0E7C5A] transition-colors duration-200">
                Fanlite.
              </span>
            </a>
            <p className="font-sans mt-3 text-sm text-[#9CA3AF] max-w-xs leading-relaxed">
              The salary platform for Indian entertainment creators. Monetize
              your biggest fans through seamless UPI subscriptions.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-mono mb-4 text-[10px] font-bold tracking-[0.15em] uppercase text-[#6B7280]">
              Product
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="/signup"
                  className="font-sans text-sm text-[#9CA3AF] hover:text-[#1A1A1A] transition-colors duration-200"
                >
                  Sign Up
                </a>
              </li>
              <li>
                <a
                  href="/login"
                  className="font-sans text-sm text-[#9CA3AF] hover:text-[#1A1A1A] transition-colors duration-200"
                >
                  Log In
                </a>
              </li>
              <li>
                <a
                  href="/pricing"
                  className="font-sans text-sm text-[#9CA3AF] hover:text-[#1A1A1A] transition-colors duration-200"
                >
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-mono mb-4 text-[10px] font-bold tracking-[0.15em] uppercase text-[#6B7280]">
              Legal
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="/legal/terms"
                  className="font-sans text-sm text-[#9CA3AF] hover:text-[#1A1A1A] transition-colors duration-200"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="/legal/privacy"
                  className="font-sans text-sm text-[#9CA3AF] hover:text-[#1A1A1A] transition-colors duration-200"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/legal/content-policy"
                  className="font-sans text-sm text-[#9CA3AF] hover:text-[#1A1A1A] transition-colors duration-200"
                >
                  Content Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 mt-8 border-t border-[#1A1A1A]/6 md:flex-row">
          <p className="font-sans text-sm text-[#9CA3AF]">
            &copy; {new Date().getFullYear()} Fanlite — Built for Indian
            Entertainment Creators
          </p>
          <div className="flex items-center gap-6">
            <a
              href="/login"
              className="font-sans text-sm text-[#9CA3AF] hover:text-[#1A1A1A] transition-colors duration-200"
            >
              Log in
            </a>
            <a
              href="/signup"
              className="btn-shine font-sans px-5 py-2.5 text-[11px] font-bold tracking-[0.08em] uppercase text-white bg-[#1A1A1A] rounded-full hover:bg-[#333] transition-all duration-200 hover:-translate-y-0.5 shadow-sm hover:shadow-md"
            >
              Sign up free
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
