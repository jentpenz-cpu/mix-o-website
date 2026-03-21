/**
 * Mix-O The Shelf Section (Partners & Tools) - Homepage Version
 * 
 * Design:
 * - Background: #1a1714 (dark ink)
 * - Section label: The Shelf / 工具架
 * - Logo carousel/row only - no descriptions
 * - Link to /shelf for full details
 */

import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/translations";

const partners = [
  { name: "SurveyCake", logo: "SC" },
  { name: "Caplena", logo: "CA" },
  { name: "Panoplai", logo: "PA" },
  { name: "Timelaps", logo: "TL" },
  { name: "True Stories", logo: "TS" },
];

export default function ShelfSection() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section className="section-padding" id="the-shelf" style={{ backgroundColor: 'var(--ink)', color: 'var(--warm-white)' }}>
      <div className="container">
        {/* Section Label */}
        <div className="section-label mb-4" style={{ color: 'var(--grey-light)' }}>
          {t.shelf.label}
        </div>

        {/* Headline */}
        <h2 className="text-4xl md:text-5xl font-outfit font-extralight mb-12 leading-tight">
          {t.shelf.title}
        </h2>

        {/* Logo Row */}
        <div className="flex flex-wrap gap-6 md:gap-8 items-center justify-start mb-12">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="flex items-center justify-center w-20 h-20 md:w-24 md:h-24 rounded"
              style={{
                backgroundColor: 'rgba(250, 248, 244, 0.1)',
                border: '1px solid var(--parchment)',
              }}
              title={partner.name}
            >
              <span className="font-outfit font-light text-lg md:text-xl" style={{ color: 'var(--copper)' }}>
                {partner.logo}
              </span>
            </div>
          ))}
        </div>

        {/* Link to Full Shelf */}
        <a
          href="/shelf"
          className="font-dm-sans font-light text-base transition-colors inline-block"
          style={{ color: 'var(--copper)' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--copper-mid)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--copper)')}
        >
          {language === 'zh' ? '查看完整工具架 →' : 'See the full shelf →'}
        </a>
      </div>
    </section>
  );
}
