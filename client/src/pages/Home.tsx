/**
 * Mix-O Home Page
 * 
 * Complete landing page with all sections:
 * 1. Navigation (sticky)
 * 2. Hero
 * 3. The Problem
 * 4. The Mix
 * 5. The Menu
 * 6. The Shelf
 * 7. Three Seats
 * 8. Tasting Notes
 * 9. Footer
 * + Order Form Dialog
 */

import { useState } from "react";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import MixSection from "@/components/MixSection";
import MenuSection from "@/components/MenuSection";
import BehindTheBarSection from "@/components/BehindTheBarSection";
import ThreeSeatsSection from "@/components/ThreeSeatsSection";
import TastingNotesSection from "@/components/TastingNotesSection";
import Footer from "@/components/Footer";
import OrderFormDialog from "@/components/OrderFormDialog";
import PourWithUsDialog from "@/components/PourWithUsDialog";
import PartnerFormDialog from "@/components/PartnerFormDialog";

export default function Home() {
  const [isOrderFormOpen, setIsOrderFormOpen] = useState(false);
  const [isPourFormOpen, setIsPourFormOpen] = useState(false);
  const [isPartnerFormOpen, setIsPartnerFormOpen] = useState(false);

  const handleOrderClick = () => { setIsOrderFormOpen(true); };
  const handleCloseForm = () => { setIsOrderFormOpen(false); };
  const handlePourClick = () => { setIsPourFormOpen(true); };
  const handlePartnerClick = () => { setIsPartnerFormOpen(true); };

  return (
    <div className="min-h-screen bg-warm-white">
      {/* Navigation */}
      <Navigation onOrderClick={handleOrderClick} />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <HeroSection
          onOrderClick={handleOrderClick}
          onPourClick={handlePourClick}
        />

        {/* The Problem Section */}
        <ProblemSection />

        {/* The Mix Section */}
        <MixSection />

        {/* The Menu Section */}
        <MenuSection />

        {/* Behind the Bar Section */}
        <BehindTheBarSection />

        {/* Three Seats Section */}
        <ThreeSeatsSection
          onOrderClick={handleOrderClick}
          onPourClick={handlePourClick}
          onPartnerClick={handlePartnerClick}
        />

        {/* Tasting Notes Section */}
        <TastingNotesSection />

        {/* Footer */}
        <Footer onOrderClick={handleOrderClick} />
      </main>

      {/* Order Form Dialog */}
      <OrderFormDialog isOpen={isOrderFormOpen} onClose={handleCloseForm} />
      {/* Pour with Us Dialog */}
      <PourWithUsDialog isOpen={isPourFormOpen} onClose={() => setIsPourFormOpen(false)} />
      {/* Partner with Mix-O Dialog */}
      <PartnerFormDialog isOpen={isPartnerFormOpen} onClose={() => setIsPartnerFormOpen(false)} />
    </div>
  );
}
