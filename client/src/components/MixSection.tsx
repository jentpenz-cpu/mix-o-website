/**
 * Mix-O The Mix Section (Method)
 * 
 * Design:
 * - Background: #f0ebe0 (sand)
 * - Section label: The Mix
 * - Headline: Your strategic bartender.
 * - Intro text + 4 steps + formula
 */

import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/translations";

export default function MixSection() {
  const { language } = useLanguage();
  const t = translations[language];
  
  const steps = [
    {
      number: "01",
      title: t.mix.step1Title,
      description: t.mix.step1Desc,
    },
    {
      number: "02",
      title: t.mix.step2Title,
      description: t.mix.step2Desc,
    },
    {
      number: "03",
      title: t.mix.step3Title,
      description: t.mix.step3Desc,
    },
    {
      number: "04",
      title: t.mix.step4Title,
      description: t.mix.step4Desc,
    },
  ];

  return (
    <section className="section-padding" id="the-mix" style={{ backgroundColor: 'var(--sand)', color: 'var(--ink)' }}>
      <div className="container">
        {/* Section Label */}
        <div className="section-label mb-4">{t.mix.label}</div>

        {/* Headline */}
        <h2 className="text-4xl md:text-5xl font-outfit font-extralight mb-6 leading-tight">
          {t.mix.title}
        </h2>

        {/* Intro */}
        <p className="font-dm-sans font-light text-base md:text-lg leading-relaxed mb-16 max-w-2xl" style={{ color: 'var(--grey)' }}>
          {t.mix.description}
        </p>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
          {steps.map((step) => (
            <div key={step.number} className="border-t" style={{ borderColor: 'var(--parchment)' }}>
              <div className="pt-8">
                {/* Step Number */}
                <div className="text-4xl font-outfit font-extralight mb-4" style={{ color: 'var(--copper)' }}>
                  {step.number}
                </div>

                {/* Step Title */}
                <h3 className="text-xl font-outfit font-light mb-3">
                  {step.title}
                </h3>

                {/* Step Description */}
                <p className="font-dm-sans font-light text-base leading-relaxed" style={{ color: 'var(--grey)' }}>
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Formula */}
        <div className="text-center py-16 border-t" style={{ borderColor: 'var(--parchment)' }}>
          <p className="font-outfit font-extralight text-2xl md:text-4xl leading-relaxed">
            <span style={{ color: 'var(--ink)' }}>
              {language === 'zh' ? '工具 + 方法論 + 對的人 × 槓桿 = ' : 'Tools + Methodology + The Right People × Leverage = '}
            </span>
            <span style={{ color: 'var(--copper)' }}>
              {language === 'zh' ? '真正的價值交付' : 'Real Value Delivered'}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
