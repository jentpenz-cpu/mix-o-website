/**
 * Mix-O Three Seats Section
 * 
 * Three audience types: Brands, Partners, Tech
 */

import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/translations";

interface ThreeSeatsSectionProps {
  onOrderClick?: () => void;
  onPourClick?: () => void;
  onPartnerClick?: () => void;
}

export default function ThreeSeatsSection({ onOrderClick, onPourClick, onPartnerClick }: ThreeSeatsSectionProps) {
  const { language } = useLanguage();
  const t = translations[language];

  const seats = [
    {
      label: t.threeSeats.forBrands,
      description: t.threeSeats.forBrandsDesc,
      cta: t.footer.orderARound,
      onClick: onOrderClick,
    },
    {
      label: t.threeSeats.forPartners,
      description: t.threeSeats.forPartnersDesc,
      cta: t.footer.pourWithUs,
      onClick: onPourClick,
    },
    {
      label: t.threeSeats.forTech,
      description: t.threeSeats.forTechDesc,
      cta: t.footer.partnerWithMixO,
      onClick: onPartnerClick,
    },
  ];

  return (
    <section id="who" className="section-padding" style={{ backgroundColor: 'var(--warm-white)' }}>
      <div className="container">
        {/* Label */}
        <p className="font-dm-sans text-xs tracking-widest uppercase mb-4" style={{ color: 'var(--copper)' }}>
          {t.threeSeats.label}
        </p>

        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-outfit font-extralight mb-16" style={{ color: 'var(--ink)' }}>
          {t.threeSeats.title}
        </h2>

        {/* Three Seats Grid */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {seats.map((seat) => (
            <div key={seat.label} className="border-t pt-8" style={{ borderColor: 'var(--parchment)' }}>
              <h3 className="text-xl font-outfit font-light mb-4" style={{ color: 'var(--ink)' }}>
                {seat.label}
              </h3>
              <p className="font-dm-sans font-light text-sm leading-relaxed mb-8" style={{ color: 'var(--ink-light, rgba(26,23,20,0.7))' }}>
                {seat.description}
              </p>
              <button
                onClick={seat.onClick}
                className="font-dm-sans font-light text-sm underline transition-opacity hover:opacity-70"
                style={{ color: 'var(--copper)' }}
              >
                {seat.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
