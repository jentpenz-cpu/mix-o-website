/**
 * Mix-O Behind the Bar Section - Homepage Version
 * 
 * Design:
 * - Background: #1a1714 (dark ink)
 * - Section label: BEHIND THE BAR / 吧台陣容
 * - Part 1: The Tools (logo carousel)
 * - Part 2: The Bartenders (3 cards: Jennifer, Midee, Zoe)
 * - Links to /shelf and /bartenders
 */

import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/translations";

const tools = [
  { name: "SurveyCake", logo: "SC" },
  { name: "Caplena", logo: "CA" },
  { name: "Panoplai", logo: "PA" },
  { name: "Timelaps", logo: "TL" },
  { name: "True Stories", logo: "TS" },
];

const bartenders = [
  {
    id: "jennifer",
    name: "Jennifer Liu",
    titleEn: "Chief Strategy Bartender",
    titleZh: "首席策略特調師",
    photo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663114888228/8KCx8h8rEgKg7wjieuhEfv/截圖2026-03-14下午6.24.23_1d75a181.png",
    type: "photo",
  },
  {
    id: "midee",
    name: "Midee Chen（陳淑芬）",
    titleEn: "Light & Salt Consulting",
    titleZh: "光與鹽管理顧問有限公司",
    photo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663114888228/8KCx8h8rEgKg7wjieuhEfv/Midee_136338b4.jpg",
    type: "photo",
  },
  {
    id: "zoe",
    name: "Zoe Liaw",
    titleEn: "BI & Data Strategy Consultant",
    titleZh: "BI 與數據策略顧問",
    photo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663114888228/8KCx8h8rEgKg7wjieuhEfv/Zoe_be2c9b88.jpeg",
    type: "photo",
  },
];

export default function BehindTheBarSection() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section className="section-padding" id="behind-the-bar" style={{ backgroundColor: 'var(--ink)', color: 'var(--warm-white)' }}>
      <div className="container">
        {/* Section Label */}
        <div className="section-label mb-4" style={{ color: 'var(--grey-light)' }}>
          {language === 'zh' ? '吧台陣容' : 'BEHIND THE BAR'}
        </div>

        {/* Headline */}
        <h2 className="text-4xl md:text-5xl font-outfit font-extralight mb-12 leading-tight">
          {language === 'zh' ? "吧台陣容裡有什麼。" : "What's behind the bar."}
        </h2>

        {/* PART 1: THE TOOLS */}
        <div className="mb-16">
          {/* Tools Subheading */}
          <h3 className="text-lg md:text-xl font-outfit font-light mb-8" style={{ color: 'var(--copper)' }}>
            {language === 'zh' ? '工具' : 'THE TOOLS'}
          </h3>

          {/* Logo Row */}
          <div className="flex flex-wrap gap-6 md:gap-8 items-center justify-start mb-8">
            {tools.map((tool) => (
              <div
                key={tool.name}
                className="flex items-center justify-center w-20 h-20 md:w-24 md:h-24 rounded"
                style={{
                  backgroundColor: 'rgba(250, 248, 244, 0.1)',
                  border: '1px solid var(--parchment)',
                }}
                title={tool.name}
              >
                <span className="font-outfit font-light text-lg md:text-xl" style={{ color: 'var(--copper)' }}>
                  {tool.logo}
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

        {/* PART 2: THE BARTENDERS */}
        <div className="border-t" style={{ borderColor: 'rgba(250, 248, 244, 0.1)', paddingTop: '4rem' }}>
          {/* Bartenders Subheading */}
          <h3 className="text-lg md:text-xl font-outfit font-light mb-8" style={{ color: 'var(--copper)' }}>
            {language === 'zh' ? '特調師團隊' : 'THE BARTENDERS'}
          </h3>

          {/* Bartenders Grid - Horizontal Layout */}
          <div className="grid grid-cols-3 gap-8 mb-8">
            {bartenders.map((bartender) => (
              <div
                key={bartender.id}
                className="flex flex-col items-center text-center"
              >
                {/* Photo or Logo */}
                <div
                  className="w-32 h-32 md:w-40 md:h-40 mb-6 flex items-center justify-center"
                  style={{
                    border: '3px solid var(--copper)',
                    borderRadius: bartender.type === 'photo' ? '50%' : '8px',
                    backgroundColor: 'rgba(250, 248, 244, 0.05)',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={bartender.photo}
                    alt={bartender.name}
                    className="w-full h-full object-cover"
                    style={{
                      borderRadius: bartender.type === 'photo' ? '50%' : '0',
                    }}
                  />
                </div>

                {/* Name */}
                <h4 className="text-lg md:text-xl font-outfit font-light mb-2">
                  {bartender.name}
                </h4>

                {/* Title */}
                <p className="text-sm md:text-base font-dm-sans font-light" style={{ color: 'var(--grey-light)' }}>
                  {language === 'zh' ? bartender.titleZh : bartender.titleEn}
                </p>
              </div>
            ))}
          </div>

          {/* Link to Bartenders Page */}
          <a
            href="/bartenders"
            className="font-dm-sans font-light text-base transition-colors inline-block"
            style={{ color: 'var(--copper)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--copper-mid)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--copper)')}
          >
            {language === 'zh' ? '認識特調師團隊 →' : 'Meet the bartenders →'}
          </a>
        </div>
      </div>
    </section>
  );
}
