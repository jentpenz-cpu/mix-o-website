/**
 * Mix-O Footer
 * 
 * Design:
 * - Background: #b8722e (copper)
 * - All text: #faf8f4 (warm white)
 * - Large wordmark: Mixologic
 * - Tagline + CTA + contact info
 */

import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/translations";

interface FooterProps {
  onOrderClick?: () => void;
}

export default function Footer({ onOrderClick }: FooterProps) {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <footer className="section-padding" style={{ backgroundColor: 'var(--copper)', color: 'var(--warm-white)' }}>
      <div className="container text-center">
        {/* Wordmark */}
        <h2 className="text-5xl md:text-6xl font-outfit font-extralight mb-6">
          Mixologic
        </h2>

        {/* Tagline */}
        <p className="font-dm-sans font-light text-base md:text-lg mb-3" style={{ color: 'rgba(250, 248, 244, 0.9)' }}>
          {t.hero.subtitle}
        </p>

        {/* Secondary Tagline */}
        <p className="font-dm-sans font-light text-base md:text-lg mb-12" style={{ color: 'rgba(250, 248, 244, 0.8)' }}>
          {language === "en" ? "Strategy by design, not by default." : "策略由設計驅動，而非默認。"}
        </p>

        {/* CTA Button */}
            <button
              onClick={onOrderClick}
              className="px-8 py-4 font-dm-sans font-light text-base transition-all"
              style={{
                backgroundColor: 'var(--copper)',
                color: 'var(--warm-white)',
                border: 'none',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--copper-mid)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--copper)')}
            >
              {t.footer.orderARound}
            </button>

        {/* Contact Info */}
        <div className="border-t pt-8" style={{ borderColor: 'rgba(250, 248, 244, 0.2)' }}>
          <p className="font-dm-sans font-light text-sm" style={{ color: 'rgba(250, 248, 244, 0.8)' }}>
            mix-o.com · <a href="/workshops" style={{ color: 'inherit', textDecoration: 'underline' }}>{t.nav.workshops}</a> · {t.footer.hello} · Jennifer Liu {language === 'en' ? '— Strategic Bartender' : '— 策略特調師'} · {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
