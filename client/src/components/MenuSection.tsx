/**
 * Mix-O The Menu Section (Solutions)
 * 
 * Design:
 * - Background: #faf8f4 (warm white)
 * - Section label: The Menu
 * - Headline: What we mix for you.
 * - 4 solution cards
 * 
 * Version Control:
 * - Version 1: Shows only solutions 1 and 4 (hides Voice to Insight and Digital Twin)
 * - Version 2: Shows all 4 solutions (requires password authentication)
 */

import { useLanguage } from "@/contexts/LanguageContext";
import { useVersion } from "@/contexts/VersionContext";
import { translations } from "@/lib/translations";

interface Solution {
  title: string;
  description: string;
  benefits: string[];
  poweredBy: string;
}

export default function MenuSection() {
  const { language } = useLanguage();
  const { isVersion2 } = useVersion();
  const t = translations[language];

  const allSolutions: Solution[] = [
    {
      title: t.menu.solution1Title,
      description: t.menu.solution1Desc,
      benefits: t.menu.solution1Benefits.split("\n"),
      poweredBy: t.menu.solution1Powered,
    },
    {
      title: t.menu.solution2Title,
      description: t.menu.solution2Desc,
      benefits: t.menu.solution2Benefits.split("\n"),
      poweredBy: t.menu.solution2Powered,
    },
    {
      title: t.menu.solution3Title,
      description: t.menu.solution3Desc,
      benefits: t.menu.solution3Benefits.split("\n"),
      poweredBy: t.menu.solution3Powered,
    },
    {
      title: t.menu.solution4Title,
      description: t.menu.solution4Desc,
      benefits: t.menu.solution4Benefits.split("\n"),
      poweredBy: t.menu.solution4Powered,
    },
  ];

  // Filter solutions based on version
  const solutions = isVersion2 ? allSolutions : [allSolutions[0], allSolutions[3]];

  return (
    <section className="section-padding" id="the-menu" style={{ backgroundColor: 'var(--warm-white)', color: 'var(--ink)' }}>
      <div className="container">
        {/* Section Label */}
        <div className="section-label mb-4" style={{ color: 'var(--grey)' }}>
          {t.menu.label}
        </div>

        {/* Headline */}
        <h2 className="text-4xl md:text-5xl font-outfit font-extralight mb-6 leading-tight">
          {t.menu.title}
        </h2>

        {/* Intro */}
        <p className="font-dm-sans font-light text-base md:text-lg leading-relaxed mb-16 max-w-2xl" style={{ color: 'var(--grey)' }}>
          {t.menu.description}
        </p>

        {/* Solutions Grid */}
        <div className="space-y-12">
          {solutions.map((solution, displayIndex) => {
            // Get the original index for color mapping
            const originalIndex = isVersion2 ? displayIndex : (displayIndex === 0 ? 0 : 3);
            return (
              <div
                key={displayIndex}
                className="p-8 md:p-12 transition-all duration-300 ease-out cursor-pointer"
                style={{
                  backgroundColor: originalIndex === 0 ? 'var(--parchment)' : originalIndex === 3 ? 'var(--copper)' : 'var(--sand)',
                  color: originalIndex === 3 ? 'var(--warm-white)' : 'var(--ink)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.02) translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 12px 24px rgba(0, 0, 0, 0.12)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1) translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {/* Solution Title */}
                <h3 className="text-2xl font-outfit font-light mb-4 transition-all duration-300">
                  {solution.title}
                </h3>

                {/* Solution Description */}
                <p className="font-dm-sans font-light text-base md:text-lg leading-relaxed mb-8 transition-all duration-300" style={{ opacity: 0.9 }}>
                  {solution.description}
                </p>

                {/* Benefits */}
                <div className="mb-8">
                  <p className="font-dm-sans font-light text-sm mb-4" style={{ opacity: 0.7 }}>
                    {language === 'zh' ? '您將獲得：' : 'What you get:'}
                  </p>
                  <ul className="space-y-2">
                    {solution.benefits.map((benefit, bIndex) => (
                      <li key={bIndex} className="font-dm-sans font-light text-base flex gap-3">
                        <span style={{ opacity: 0.5 }}>·</span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Powered By */}
                <p className="font-dm-sans font-light text-sm" style={{ opacity: 0.7 }}>
                  {solution.poweredBy}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
