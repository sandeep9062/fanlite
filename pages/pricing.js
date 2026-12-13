import Head from "next/head";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import PricingHero from "../components/pricing/PricingHero";
import PricingPlansSection from "../components/pricing/PricingPlansSection";
import MoneySplitSection from "../components/pricing/MoneySplitSection";
import FanTiersSection from "../components/pricing/FanTiersSection";
import ComparisonSection from "../components/pricing/ComparisonSection";
import PricingFAQ from "../components/pricing/PricingFAQ";
import PricingCTA from "../components/pricing/PricingCTA";

export default function Pricing({ user }) {
  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#1A1A1A] antialiased overflow-x-hidden">
      <Head>
        <title>Pricing — Creator SaaS</title>
        <meta
          name="description"
          content="One flat platform cut, no setup fees. Start free, set any price between ₹29 and ₹199 a month, and keep 90% of every UPI AutoPay subscription. Drop the cut to 5% or 0% on paid plans."
        />
        <meta property="og:title" content="Pricing — Creator SaaS" />
        <meta
          property="og:description"
          content="One flat platform cut, no setup fees. Start free and keep 90% of every subscription your fans pay."
        />
        <meta property="og:type" content="website" />
      </Head>

      {/* ===== SECTION 1: NAVIGATION ===== */}
      <Header user={user} />

      {/* ===== SECTION 2: PRICING HERO ===== */}
      <PricingHero />

      {/* ===== SECTION 3: CREATOR PLANS (monthly / annual toggle) ===== */}
      <PricingPlansSection />

      {/* ===== SECTION 4: INTERACTIVE FEE BREAKDOWN ===== */}
      <MoneySplitSection />

      {/* ===== SECTION 5: FAN-FACING MICRO-PRICE TIERS ===== */}
      <FanTiersSection />

      {/* ===== SECTION 6: COMPARISON ===== */}
      <ComparisonSection />

      {/* ===== SECTION 7: FAQ ===== */}
      <PricingFAQ />

      {/* ===== SECTION 8: FINAL CTA ===== */}
      <PricingCTA />

      {/* ===== FOOTER ===== */}
      <Footer />
    </main>
  );
}

export async function getServerSideProps({ req }) {
  // Imported inside getServerSideProps so server-only deps (jsonwebtoken)
  // stay out of the client bundle.
  const { getUserFromRequest } = await import("../lib/auth");

  const authUser = getUserFromRequest(req);

  return {
    props: {
      user: authUser ? { role: authUser.role } : null,
    },
  };
}
