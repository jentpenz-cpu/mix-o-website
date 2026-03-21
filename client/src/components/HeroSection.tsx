/**
 * Mix-O Hero Section
 * 
 * Design:
 * - Background: #1a1714 (dark ink)
 * - Headline: Mix. Close the O.
 * - Subhead: The right blend, built for your brand.
 * - Body text with two CTAs: Order a Round (primary) + Pour with Us (secondary)
 */

import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/translations";

interface HeroSectionProps {
  onOrderClick?: () => void;
  onPourClick?: () => void;
}

export default function HeroSection({ onOrderClick, onPourClick }: HeroSectionProps) {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section className="section-padding pt-32 md:pt-40" style={{ backgroundColor: 'var(--ink)', color: 'var(--warm-white)' }}>
      <div className="container max-w-2xl mx-auto text-center">
        {/* Headline */}
        <h1 className="text-5xl md:text-6xl font-outfit font-extralight mb-6 leading-tight">
          {t.hero.title}
        </h1>

        {/* Subhead */}
        <p className="text-xl md:text-2xl font-outfit font-light mb-8" style={{ color: 'rgba(250, 248, 244, 0.9)' }}>
          {t.hero.subtitle}
        </p>

        {/* Body */}
        <p className="font-dm-sans font-light text-base md:text-lg leading-relaxed mb-12 max-w-xl mx-auto" style={{ color: 'rgba(250, 248, 244, 0.8)' }}>
          {t.hero.description}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onOrderClick}
            className="px-8 py-3 font-outfit font-light transition-colors"
            style={{ backgroundColor: 'var(--copper)', color: 'var(--warm-white)', cursor: 'pointer' }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--copper-mid)')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--copper)')}
          >
            {t.hero.orderARound}
          </button>
          <button
            onClick={onPourClick}
            className="border px-8 py-3 font-outfit font-light transition-colors"
            style={{ borderColor: 'var(--warm-white)', color: 'var(--warm-white)', cursor: 'pointer' }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(250, 248, 244, 0.1)')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
          >
            {t.hero.pourWithUs}
          </button>
        </div>
      </div>
    </section>
  );
}
