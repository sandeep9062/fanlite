# Creator SaaS — Fan Club Platform for India

A subscription platform that lets entertainment creators (comedians, meme pages,
gaming streamers, podcasters) earn recurring income directly from their fans —
built specifically for how India pays, prices, and regulates this kind of platform.

Think: **Patreon, but built for India, and for entertainment creators specifically
rather than experts/coaches.**

---

## 1. The Problem

India's creator economy is large and growing fast, but every existing Indian
monetization tool (Topmate, ClassPlus, TagMango, Superprofile) is built around
**"sell your expertise"** — 1:1 calls, courses, mentoring, consultations.

Nobody has built a clean, India-priced tool for creators who aren't selling
advice or knowledge — just closer access to their content and personality.
Comedians, meme-page runners, gaming streamers, and podcasters with real
followings currently have no good way to convert that following into recurring
income, beyond brand deals.

**That gap is what this product fills.**

---

## 2. Who It's For

| | |
|---|---|
| **Creators** (our paying customers) | Comedians, meme pages, gaming streamers, podcasters, dancers — people with an existing Instagram/YouTube audience but no monetization tool beyond sponsorships |
| **Fans** (the creator's customers) | People who already follow the creator and want closer access — exclusive posts, early content, private chat |

---

## 3. How the Business Model Works

This is a two-layer subscription system:

1. **Fan → Creator:** a fan pays the creator a monthly fee (e.g. ₹99/month) for
   access to locked content on the creator's page
2. **Platform → takes a cut:** every time that payment happens, the platform
   automatically takes a small commission (e.g. 10%) — this is our revenue

```
Fan pays ₹99/month
   → Razorpay processes the payment via UPI AutoPay
      → Creator receives ₹89.10 (after our 10% cut + payment processing fee)
      → Platform receives ₹9.90
```

This income is **recurring** — once a fan subscribes, they keep getting charged
automatically every month until they cancel, with no manual work required from
the creator or the platform.

---

## 4. Why This Isn't a Direct Copy of Patreon/Fanfix

| | US model (Patreon/Fanfix) | India model (this project) |
|---|---|---|
| Payment method | Credit card | UPI AutoPay (most Indians don't use credit cards) |
| Currency | USD | INR |
| Typical price | $5–$50/month | ₹49–₹299/month (lower buying power) |
| Content policy | Some platforms allow adult content | **Strictly SFW / family-friendly only** — Indian payment processors (Razorpay, UPI) refuse to process adult content, and India's IT Act (Sections 67, 67A) makes hosting obscene content a criminal offense, not just a ToS violation |
| Recurring payment setup | Card saved silently | Fan approves a UPI mandate once via PIN/OTP, then it auto-charges (under India's 2026 RBI e-mandate rules, payments up to ₹15,000 don't need OTP every cycle once the mandate is set) |

**The content policy point is non-negotiable for this project** — it's not a
style choice, it's a legal requirement to operate in India at all.

---

## 5. Market Validation

As of this writing, no dedicated Indian platform was found serving SFW
entertainment creators specifically — existing players (Topmate, ClassPlus,
TagMango, Superprofile) all serve the "expert monetization" niche instead.
Instagram itself added creator subscriptions in India in 2026, but there's no
independent platform purpose-built for this audience yet.

This should be re-validated periodically — competitive landscapes shift fast.

---

## 6. Tech Stack

- **Frontend:** Next.js (pages router)
- **Backend:** Next.js API routes (Node.js)
- **Database:** MongoDB via Mongoose
- **Auth:** JWT, stored in an HttpOnly cookie
- **Payments:** Razorpay (Subscriptions API + UPI AutoPay)
- **File storage:** AWS S3 (signed URLs for locked content)
- **Styling:** Tailwind CSS
- **Hosting target:** AWS

---

## 7. Project Structure

```
/models          → Mongoose schemas: User, Creator, Subscription, Content
/lib
  dbConnect.js    → cached MongoDB connection
  auth.js         → JWT sign/verify helpers
  razorpay.js     → Razorpay client setup (TODO)
/pages
  index.js        → landing page
  signup.js       → account creation (fan or creator)
  login.js        → login
  dashboard.js    → creator's page setup + content upload + stats
  [username].js   → public creator page (the core product page)
  /api
    /auth         → register, login
    /creators     → create/fetch creator profiles
    /subscriptions → Razorpay subscription creation (TODO)
    /webhooks     → Razorpay payment webhook (TODO)
    /content      → content upload (TODO)
```

---

## 8. Feature Status

### Built
- [x] Signup / login (JWT cookie-based auth)
- [x] Creator profile setup (username, bio, price)
- [x] Public creator page with content locking logic (hides `mediaUrl` from
      non-subscribers)
- [x] Core data models

### In progress / not yet built
- [ ] Razorpay subscription creation + checkout flow
- [ ] Razorpay webhook to activate subscriptions on successful payment
- [ ] Content upload to S3 (creator side)
- [ ] Dashboard stats (subscriber count, earnings)
- [ ] Email/password reset flow
- [ ] Production deployment (AWS)

---

## 9. Revenue Model & Realistic Projections

Revenue = 10% × (number of active creators) × (avg. paying fans per creator) ×
(avg. monthly price)

| Stage | Active creators | Avg. fans/creator | Platform's monthly income |
|---|---|---|---|
| Month 3–4 (early) | 10 | 15 | ~₹1,500 |
| Month 8–10 (growing) | 50 | 25 | ~₹12,000 |
| Year 2 (solid traction) | 200 | 30 | ~₹72,000 |

Getting past these numbers into "huge money" territory requires changing the
growth model itself (agency/MCN partnerships, creator referral loops,
additional revenue streams beyond subscriptions, and eventually outside
funding) — manual one-by-one creator outreach alone won't scale that far.
See Section 11 for what that path looks like.

---

## 10. Build Roadmap

**Phase 0 — Validate (before/alongside building):** talk to 15-20 real
entertainment creators, confirm genuine interest before investing more time.

**Phase 1 — MVP (in progress):** auth, creator page, payments, content
locking, basic dashboard. This is what exists in this repo today.

**Phase 2 — Soft launch:** onboard the first 10 creators personally, help
them post their first content, get real fans subscribing.

**Phase 3 — Iterate:** fix what creators complain about, watch churn and
payment failures closely.

**Phase 4 — Scale:** agency/MCN partnerships, referral programs, regional
language support, additional monetization features (pay-per-view, tipping,
brand-sponsorship marketplace).

---

## 11. Path to Larger Scale (Beyond Solo/Bootstrapped)

A solo founder working part-time realistically caps out around steady side
income (Section 9). To go further:

1. **Partner with talent management agencies/MCNs** that already manage
   dozens of creators — one deal replaces months of individual outreach
2. **Build a creator referral loop** — give existing creators a small cut for
   bringing in other creators
3. **Add revenue streams beyond subscriptions** — pay-per-view posts,
   tipping, a brand-sponsorship marketplace
4. **Raise funding once there's real traction** (e.g. 50-100 active, earning
   creators) to hire and fund faster growth

---

## 12. Legal & Compliance Checklist

- [ ] Content policy explicitly bans adult/NSFW content — enforced, not just written
- [ ] Use an RBI-licensed payment aggregator (Razorpay or equivalent) — never
      build custom payment handling
- [ ] Register for GST once past the threshold (confirm with a CA)
- [ ] Follow India's Digital Personal Data Protection (DPDP) Act — collect and
      store only the data actually needed
- [ ] Creator payout KYC handled via Razorpay's onboarding
- [ ] Terms of Service and refund policy live before accepting real payments

*(This is not legal advice — confirm specifics with a CA/lawyer before launch.)*

---

## 13. Getting Started (Local Development)

```bash
npm install
cp .env.example .env.local   # fill in MONGODB_URI and JWT_SECRET at minimum
npm run dev
```

Visit `http://localhost:3000`. Sign up as a creator, claim a username from
`/dashboard`, then visit your own public page at `/yourusername`.

A free MongoDB Atlas cluster (atlas.mongodb.com) is enough to get started —
no paid infrastructure needed yet.

---

## 14. What NOT to Build Yet

Deliberately out of scope until there's real creator traction:
- Mobile app
- Comments/likes/social feed features
- Multiple pricing tiers per creator
- Live streaming
- A discovery/explore feed (creators bring their own fans — no algorithm needed)

Every hour spent on these before Phase 2 is an hour not spent talking to real
creators, which is the part that actually determines if this works.