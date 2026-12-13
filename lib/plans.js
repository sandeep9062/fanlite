/* ===== PRICING CONFIGURATION =====
 * Single source of truth for every number rendered on /pricing.
 *
 * Economics follow the business model in README §3/§4:
 *   Fan pays the creator a monthly fee via UPI AutoPay
 *   Platform keeps a flat cut of that fee — that cut is our revenue
 *
 * Amounts are in INR. Fees are percentages of a single fan's payment,
 * matching the maths in PayoutEstimatorSection (0.9 / 0.1 split).
 */

/* The cut applied on every subscription by default (README §3). */
export const DEFAULT_PLATFORM_FEE = 10;

/* Minimum monthly balance before a payout is released — matches
 * Terms of Service §4.2. */
export const PAYOUT_THRESHOLD = 500;

/* The micro-pricing sweetspots the product is built around (README §4:
 * "₹49–₹299/month" is the Indian buying-power band). */
export const FAN_TIERS = [
  {
    price: 29,
    name: "Chai",
    blurb: "Casual weekly drops and shout-outs. Lowest barrier to a first subscription.",
  },
  {
    price: 49,
    name: "Regular",
    blurb: "The everyday tier. Enough exclusivity to keep a monthly habit going.",
  },
  {
    price: 99,
    name: "Sweet Spot",
    blurb: "What most creators land on — premium access without the price anxiety.",
    featured: true,
  },
  {
    price: 149,
    name: "Inner Circle",
    blurb: "For fans who want everything, including early access and 1:1 replies.",
  },
  {
    price: 199,
    name: "Backstage",
    blurb: "The top of the band. Sold as an all-access pass, not a paywall.",
  },
];

/* Creator platform plans. The paid tiers exist to buy down the platform
 * cut — the same model Stripe/Shopify use, and it never costs a creator
 * more than they already pay. */
export const PLANS = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For creators landing their first paying fans.",
    monthlyPrice: 0,
    yearlyPrice: 0,
    platformFee: 10,
    cta: { label: "Start free", href: "/signup" },
    features: [
      "1 creator page with a custom handle",
      "Unlimited locked posts, photos & drops",
      "UPI AutoPay subscriptions",
      "Monthly NEFT / IMPS payouts",
      "Subscriber count on your public page",
      "Email support",
    ],
    unavailable: ["Custom domain", "Revenue analytics"],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "For creators turning a following into a salary.",
    monthlyPrice: 299,
    yearlyPrice: 2990,
    platformFee: 5,
    cta: { label: "Go Pro", href: "/signup" },
    highlight: "Most creators pick this",
    features: [
      "Everything in Starter",
      "Platform cut drops from 10% to 5%",
      "Custom domain (yourbrand.com/page)",
      "Full revenue & churn analytics",
      "Chat packs and 1:1 DMs",
      "Remove the “powered by” badge",
      "Priority support",
    ],
    unavailable: ["Team seats", "API access"],
  },
  {
    id: "studio",
    name: "Studio",
    tagline: "For talent managers running several creator pages.",
    monthlyPrice: 999,
    yearlyPrice: 9990,
    platformFee: 0,
    cta: { label: "Talk to us", href: "/signup" },
    features: [
      "Everything in Pro",
      "0% platform cut — you keep 100%",
      "Up to 10 creator pages",
      "5 team seats with roles",
      "Bulk payouts and CSV exports",
      "Read-only API access",
      "Dedicated onboarding manager",
    ],
    unavailable: [],
  },
];

/* Quick lookup used by the interactive fee-breakdown section.
 * Falls back to the entry-level plan so callers never get undefined. */
export const getPlan = (id) =>
  PLANS.find((plan) => plan.id === id) || PLANS[0];


/* Row model for the "how we compare" table. `ours` is the column we
 * highlight; the rest describes the generic Western/global model
 * (Patreon / Fanfix / card-based platforms) per README §4. */
export const COMPARISON_ROWS = [
  {
    label: "How fans pay",
    ours: "UPI AutoPay — GPay, PhonePe, PayTM",
    theirs: "Credit or debit card",
  },
  {
    label: "Currency",
    ours: "INR, priced in rupees",
    theirs: "USD, converted at checkout",
  },
  {
    label: "Typical monthly price",
    ours: "₹29 to ₹199",
    theirs: "$5 to $50",
  },
  {
    label: "Setup for a fan",
    ours: "Approve one mandate with a UPI PIN",
    theirs: "Save a card, then 3-D Secure every cycle",
  },
  {
    label: "Platform cut",
    ours: "10% — or 5% on Pro, 0% on Studio",
    theirs: "5–20% on top of payment processing",
  },
  {
    label: "Content policy",
    ours: "Strictly SFW / family-friendly",
    theirs: "Often permits adult content",
  },
];

export const FAQS = [
  {
    q: "Is there really a free plan?",
    a: "Yes. Starter costs ₹0 forever and is not a trial — it does not expire and it does not ask for a card. You get a full creator page, unlimited locked posts and UPI AutoPay subscriptions. We simply keep 10% of what your fans pay you, which is the same cut every platform in this category takes.",
  },
  {
    q: "How does the 10% platform cut actually work?",
    a: "When a fan pays ₹99 for a month, ₹89.10 lands in your next payout and ₹9.90 goes to us. There is no separate processing charge, no per-post fee and no monthly bill. Razorpay's UPI processing is already covered inside that 10%, so what you see in the split is what you receive.",
  },
  {
    q: "Should I pay a subscription to reduce the cut?",
    a: "Only if the analytics, custom domain or 1:1 DMs are worth something to you. On Pro, the 5% cut pays for itself after roughly ₹6,000 in monthly fan revenue, and the 1:1 chats usually earn that back in a single month. On Starter you can run the page indefinitely and never pay us a rupee of fixed cost.",
  },
  {
    q: "Can I change the price my fans pay?",
    a: "Anywhere between ₹29 and ₹199 per month, and you can change it whenever you like. Existing subscribers keep the price they signed up at until they cancel, so experimenting with a higher tier never breaks a promise you already made.",
  },
  {
    q: "How and when do I get paid?",
    a: "Payouts run monthly over NEFT or IMPS to your registered bank account, once your balance crosses ₹500. Razorpay handles the UPI collection, the mandate management and the compliance paperwork — you do not invoice anyone by hand.",
  },
  {
    q: "What happens if a fan's payment fails?",
    a: "Razorpay retries the mandate and emails the fan. If the mandate finally fails, their subscription lapses and their access to locked content is switched off automatically. You are never charged for a failed collection, and the retry window is handled on our side.",
  },
  {
    q: "Do I need a credit card to sign up?",
    a: "No. You only need a phone number for OTP and a bank account for payouts. UPI AutoPay under the 2026 RBI e-mandate rules processes mandates up to ₹15,000 without re-authentication on every cycle, so your fans are not typing a PIN every month either.",
  },
  {
    q: "What can I post?",
    a: "Strictly SFW, family-friendly content — that is a legal requirement in India, not a style choice. Indian payment processors refuse to process adult content, and hosting obscene material is an offence under the IT Act. It also means Razorpay keeps your account healthy.",
  },
];
