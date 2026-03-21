/**
 * Mix-O Tasting Notes Section (Blog)
 * 
 * Design:
 * - Background: #faf8f4 (warm white)
 * - Section label: Tasting Notes
 * - Subhead: Observations on AI, insight, and leading with intention
 * - 3 article preview cards
 * - CTA: See all notes →
 */

import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/translations";

export default function TastingNotesSection() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section className="section-padding" id="tasting-notes" style={{ backgroundColor: 'var(--warm-white)', color: 'var(--ink)' }}>
      <div className="container">
        {/* Section Label */}
        <div className="section-label mb-4">{t.tastingNotes.label}</div>

        {/* Subhead */}
        <p className="text-xl md:text-2xl font-outfit font-light mb-4 max-w-2xl" style={{ color: 'var(--grey)' }}>
          {t.tastingNotes.title}
        </p>

        {/* Description */}
        <p className="font-dm-sans font-light text-base mb-16 max-w-2xl" style={{ color: 'var(--grey)' }}>
          {t.tastingNotes.description}
        </p>

        {/* Articles Grid - Placeholder */}
        <div className="mb-12">
          {/* Articles will be loaded from Medium RSS feed on the Blog page */}
        </div>

        {/* See All Notes Link */}
        <div className="border-t pt-8" style={{ borderColor: 'var(--parchment)' }}>
          <a
            href="/blog"
            className="font-dm-sans font-light text-base inline-flex items-center gap-2 transition-colors"
            style={{ color: 'var(--copper)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--copper-mid)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--copper)')}
          >
            {t.tastingNotes.seeAllNotes}
          </a>
        </div>
      </div>
    </section>
  );
}
