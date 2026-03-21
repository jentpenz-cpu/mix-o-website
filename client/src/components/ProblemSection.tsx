/**
 * Mix-O The Problem Section
 * 
 * Design:
 * - Background: #faf8f4 (warm white)
 * - Section label: The Problem
 * - Headline: Most brands are over-served and under-equipped.
 * - Two-column layout: Problem statement + Key insights
 * - Visual hierarchy with copper accents
 */

import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/translations";

export default function ProblemSection() {
  const { language } = useLanguage();
  const t = translations[language];
  
  const painPoints = [
    t.problem.pain1,
    t.problem.pain2,
    t.problem.pain3,
  ];

  return (
    <section className="section-padding" style={{ backgroundColor: 'var(--warm-white)', color: 'var(--ink)' }}>
      <div className="container">
        {/* Section Label */}
        <div className="section-label mb-4" style={{ color: 'var(--grey)' }}>{t.problem.label}</div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column: Headline + Problem Statement */}
          <div>
            {/* Headline */}
            <h2 className="text-3xl md:text-4xl font-outfit font-extralight mb-8 leading-tight" style={{ color: 'var(--ink)', whiteSpace: 'pre-line' }}>
              {t.problem.title}
            </h2>

            {/* Problem Statement */}
            <p className="font-dm-sans font-light text-base md:text-lg leading-relaxed" style={{ color: 'var(--grey)' }}>
              {t.problem.description}
            </p>
          </div>

          {/* Right Column: Key Insights */}
          <div>
            {/* Insights Title */}
            <h3 className="text-lg font-outfit font-light mb-8" style={{ color: 'var(--copper)' }}>
              {language === 'zh' ? '核心問題' : 'The Real Gap'}
            </h3>

            {/* Pain Points - Vertical Stack with Copper Accents */}
            <div className="space-y-6">
              {painPoints.map((point, index) => (
                <div key={index} className="flex gap-4 items-start">
                  {/* Copper accent line */}
                  <div 
                    className="w-1 flex-shrink-0 mt-1" 
                    style={{ 
                      backgroundColor: 'var(--copper)',
                      height: '100%',
                      minHeight: '3rem'
                    }}
                  ></div>
                  
                  {/* Point Text */}
                  <div>
                    <p className="font-dm-sans font-light text-base md:text-lg leading-relaxed" style={{ color: 'var(--ink)' }}>
                      {point}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
