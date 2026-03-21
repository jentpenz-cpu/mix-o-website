/**
 * Mix-O The Shelf Page
 * 
 * Dedicated page showing all partner tools with full descriptions
 */

import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/translations";

interface Partner {
  name: string;
  description: string;
  website: string;
}

export default function Shelf() {
  const { language } = useLanguage();
  const t = translations[language];

  const allPartners: Partner[] = [
    {
      name: "SurveyCake",
      description:
        language === 'zh'
          ? "為需要速度和靈活性的品牌提供調查基礎設施。為亞洲市場而生——快速部署、易於管理、設計用於從快速脈衝檢查到大規模定量研究的一切。"
          : "Survey infrastructure for brands that need speed and flexibility. Built for Asian markets — fast to deploy, easy to manage, designed for everything from quick pulse checks to large-scale quantitative studies.",
      website: "surveycake.com",
    },
    {
      name: "Caplena",
      description:
        language === 'zh'
          ? "AI 文本分析，將開放式問卷轉化為洞察。瑞士製造、SOC2 認證、支持 100+ 語言。超越詞雲，提供結構化主題、情感和您數據背後的「為什麼」。被 200+ 全球品牌使用。"
          : "AI text analytics that turns open-ends into insight. Swiss-built, SOC2-certified, 100+ languages. Goes beyond word clouds to deliver structured themes, sentiment, and the \"why\" behind your data. Used by 200+ global brands.",
      website: "caplena.com",
    },
    {
      name: "Panoplai",
      description:
        language === 'zh'
          ? "消費者洞察的數字孿生平台。將您現有的研究和數據轉化為活的、可查詢的消費者模型。被 HubSpot、Alphabet 和 Diageo 使用。"
          : "The digital twin platform for consumer insight. Turn your existing research and data into a living, queryable model of your consumer. Used by HubSpot, Alphabet, and Diageo.",
      website: "panoplai.com",
    },
    {
      name: "Timelaps",
      description:
        language === 'zh'
          ? "由研究人員構建的始終在線品牌追蹤。研究級方法論、AI 驅動的洞察，成本僅為傳統追蹤器的一小部分。"
          : "Always-on brand tracking, built by researchers. Research-grade methodology, AI-powered insights, at a fraction of traditional tracker costs.",
      website: "timelaps.io",
    },
    {
      name: "True Stories",
      description:
        language === 'zh'
          ? "定性研究的 AI 分析——由洞察專業人士構建。使用 140+ 營銷框架和消費者心理學理論分析文本。多語言、快速、客戶就緒的輸出。"
          : "AI analysis for qualitative research — built by insight professionals. Analyses transcripts using 140+ marketing frameworks and consumer psychology theories. Multilingual, fast, client-ready outputs.",
      website: "truestories.earth",
    },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--warm-white)', color: 'var(--ink)' }}>
      {/* Header with padding for fixed nav */}
      <div className="h-20 md:h-24"></div>

      <div className="container section-padding">
        {/* Page Title */}
        <div className="mb-12">
          <h1 className="text-5xl md:text-6xl font-outfit font-extralight mb-4 leading-tight">
            {t.shelf.title}
          </h1>
          <p className="font-dm-sans font-light text-lg md:text-xl" style={{ color: 'var(--grey)' }}>
            {t.shelf.description}
          </p>
        </div>

        {/* Partners List */}
        <div className="space-y-12">
          {allPartners.map((partner, index) => (
            <div
              key={index}
              className="border-t pt-12"
              style={{ borderColor: 'var(--parchment)' }}
            >
              {/* Partner Name */}
              <h2 className="text-3xl font-outfit font-light mb-4">
                {partner.name}
              </h2>

              {/* Partner Description */}
              <p className="font-dm-sans font-light text-base md:text-lg leading-relaxed mb-6" style={{ color: 'var(--grey)' }}>
                {partner.description}
              </p>

              {/* Website Link */}
              <a
                href={`https://${partner.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-dm-sans font-light text-sm transition-colors inline-block"
                style={{ color: 'var(--copper)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--copper-mid)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--copper)')}
              >
                {partner.website}
              </a>
            </div>
          ))}
        </div>

        {/* Back to Home */}
        <div className="mt-16 pt-12 border-t" style={{ borderColor: 'var(--parchment)' }}>
          <a
            href="/"
            className="font-dm-sans font-light text-sm transition-colors inline-block"
            style={{ color: 'var(--copper)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--copper-mid)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--copper)')}
          >
            {language === 'zh' ? '← 返回首頁' : '← Back to Home'}
          </a>
        </div>
      </div>
    </div>
  );
}
