import { useState, useCallback } from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import HeroSection from "../components/sections/HeroSection";
import StatsDeckSection from "../components/sections/StatsDeckSection";
import HowItWorksSection from "../components/sections/HowItWorksSection";
import PayoutEstimatorSection from "../components/sections/PayoutEstimatorSection";
import TestimonialsSection from "../components/sections/TestimonialsSection";
import FeaturesSection from "../components/sections/FeaturesSection";
import PremiumFeaturesSection from "../components/sections/PremiumFeaturesSection";
import CreatorSuccessSection from "../components/sections/CreatorSuccessSection";
import KeepEarningsSection from "../components/sections/KeepEarningsSection";
import FinalCTASection from "../components/sections/FinalCTASection";

export default function Home({ user }) {
  /* Cursor glow */
  const [cursorPos, setCursorPos] = useState({ x: -999, y: -999 });
  const handleMouseMove = useCallback(
    (e) => setCursorPos({ x: e.clientX, y: e.clientY }),
    [],
  );

  return (
    <main
      className="min-h-screen bg-[#FAF8F5] text-[#1A1A1A] antialiased overflow-x-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Cursor glow orb */}
      <div
        className="hidden cursor-glow md:block"
        style={{ left: cursorPos.x, top: cursorPos.y }}
      />

      {/* ===== SECTION 1: GLOBAL NAVIGATION ===== */}
      <Header user={user} />

      {/* ===== SECTION 2: THE EDITORIAL HERO HEADER ===== */}
      <HeroSection />

      {/* ===== SECTION 3: THE COMPONENT DECK (Tilted Cards) ===== */}
      <StatsDeckSection />

      {/* ===== SECTION 4: HOW IT WORKS ===== */}
      <HowItWorksSection />

      {/* ===== SECTION 5: INTERACTIVE PAYOUT ESTIMATOR ===== */}
      <PayoutEstimatorSection />

      {/* ===== SECTION 6: TESTIMONIALS ===== */}
      <TestimonialsSection />

      {/* ===== SECTION 7: TECHNICAL VALUE PROPOSITION ===== */}
      <FeaturesSection />

      {/* ===== SECTION 8: PREMIUM FEATURE SHOWCASE (Dark Canvas) ===== */}
      <PremiumFeaturesSection />

      {/* ===== SECTION 9: CREATOR SUCCESS TEAM ===== */}
      <CreatorSuccessSection />

      {/* ===== SECTION 10: KEEP WHAT YOU EARN (Layered Conversion Block) ===== */}
      <KeepEarningsSection />

      {/* ===== FINAL CTA SECTION ===== */}
      <FinalCTASection />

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
