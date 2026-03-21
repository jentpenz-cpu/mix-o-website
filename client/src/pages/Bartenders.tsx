/**
 * Mix-O The Bartenders Page
 * 
 * Dedicated page showing Jennifer (main bartender) and guest bartenders
 * - Jennifer Liu: Chief Strategy Bartender
 * - Midee Chen: Leadership & Transformation Coach (Light Salt)
 * - Zoe Liaw: BI & Data Strategy Consultant
 */

import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/translations";

interface GuestBartender {
  name: string;
  titleEn: string;
  titleZh: string;
  company?: string;
  bioEn: string;
  bioZh: string;
  tagsEn?: string;
  tagsZh?: string;
  photo?: string;
  logo?: string;
  website?: string;
  linkedin?: string;
  isPlaceholder?: boolean;
}

export default function Bartenders() {
  const { language } = useLanguage();
  const t = translations[language];

  const guestBartenders: GuestBartender[] = [
    {
      name: "Midee Chen（陳淑芬）",
      titleEn: "Light & Salt Consulting",
      titleZh: "光與鹽管理顧問有限公司",
      company: "Light & Salt Consulting",
      bioEn: "John Maxwell-certified coach, speaker, and trainer — one of the few in the Chinese-speaking world to hold this credential. With 25 years at Fortune 500 companies including Nike, PepsiCo Taiwan, and Dyson, Midee brings deep expertise in leadership development, consumer insight, and strategic growth.",
      bioZh: "約翰‧麥斯威爾認證教練、演說者與訓練師，少數獲得此資格的華人之一。歷任 Nike、台灣百事食品、Dyson 等財星 500 大企業遅 25 年，深耕領導力發展、消費者洛寶與策略成長。",
      tagsEn: "Leadership Development · Team Transformation · Consumer Insight · Strategic Growth",
      tagsZh: "領導力發展 · 約队轉型 · 消費者洛寶 · 策略成長",
      photo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663114888228/8KCx8h8rEgKg7wjieuhEfv/Midee_136338b4.jpg",
      website: "light-salt.tw",
    },
    {
      name: "Zoe Liaw",
      titleEn: "BI & Data Strategy Consultant",
      titleZh: "BI 與數據策略顧問",
      bioEn: "20 years of business analytics experience across Yahoo, Alibaba Group, and Youku Tudou — spanning Taiwan, the US, China, and APAC. Specialises in strategy-driven dashboard design, modular analytics frameworks, and making data accessible to non-technical teams. Fluent in translating data into business language that drives decisions.",
      bioZh: "擁有 20 年商業分析經驗，歷任 Yahoo、阿里巴巴集團、優酷土豆等大型國際企業，涵蓋台灣、美國、中國及亞太市場。專精策略導向的報表設計、模組化分析架構，以及幫助非技術團隊理解並應用數據。擅長「用商業語言說數據」。",
      tagsEn: "BI Strategy · Data Analytics · CRM Planning · Decision Frameworks",
      tagsZh: "BI 策略 · 數據分析 · CRM 規劃 · 決策框架",
      photo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663114888228/8KCx8h8rEgKg7wjieuhEfv/Zoe_be2c9b88.jpeg",
      linkedin: "linkedin.com/in/zoe-yt-liaw/",
    },
    {
      name: language === 'zh' ? "更多夥伴即將加入" : "More coming soon",
      titleEn: "Interested in joining the bar?",
      titleZh: "有興趣合作？",
      bioEn: "We're always looking for exceptional partners who bring unique expertise to our bar. If you're interested in collaborating with Mix-O, let's talk.",
      bioZh: "我們持續尋找能為吧台帶來獨特專業的優秀夥伴。如果您有興趣與 Mix-O 合作，讓我們聊聊。",
      isPlaceholder: true,
    },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--warm-white)', color: 'var(--ink)' }}>
      {/* Header with padding for fixed nav */}
      <div className="h-20 md:h-24"></div>

      <div className="container section-padding">
        {/* Page Title */}
        <div className="mb-16">
          <h1 className="text-5xl md:text-6xl font-outfit font-extralight mb-4 leading-tight">
            {language === 'zh' ? '特調師團隊' : 'The Bartenders'}
          </h1>
          <p className="font-dm-sans font-light text-lg md:text-xl" style={{ color: 'var(--grey)' }}>
            {language === 'zh' ? '策略思想家、創新者和品牌建築師' : 'Strategic thinkers, innovators, and brand builders'}
          </p>
        </div>

        {/* Main Bartender - Jennifer Liu */}
        <div className="mb-24 pb-24 border-b" style={{ borderColor: 'var(--parchment)' }}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
            {/* Photo */}
            <div className="md:col-span-1">
              <div
                className="w-full aspect-square rounded overflow-hidden"
                style={{
                  backgroundColor: 'var(--sand)',
                  backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663114888228/8KCx8h8rEgKg7wjieuhEfv/JenLiu_b9d361a7.webp)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center top',
                }}
              />
            </div>

            {/* Bio */}
            <div className="md:col-span-2">
              <h2 className="text-4xl font-outfit font-light mb-2">
                Jennifer Liu
              </h2>
              <p className="font-dm-sans font-light text-lg mb-6" style={{ color: 'var(--copper)' }}>
                {language === 'zh' ? '首席策略特調師 · Mix-O 創辦人' : 'Chief Strategy Bartender · Founder of Mix-O'}
              </p>
              <p className="font-dm-sans font-light text-base leading-relaxed" style={{ color: 'var(--grey)' }}>
                {language === 'zh'
                  ? '二十年橫跨洞察、策略與創新——Jen 從來不只待在一條跑道上。她是 Mix-O 的創辦人，也是品牌的首席策略特調師：把研究、AI、品牌策略與創新洞察調在一起，讓它變成客戶真正用得上的東西。'
                  : '20 years spanning insight, strategy, and innovation — Jen has never stayed in one lane. She\'s the founder of Mix-O and your brand\'s chief strategy bartender: mixing research, AI, brand strategy, and innovation insights into something your customers can actually use.'}
              </p>
            </div>
          </div>
        </div>

        {/* Guest Bartenders Section */}
        <div>
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-outfit font-light mb-6">
              {language === 'zh' ? '客座特調師' : 'Guest Bartenders'}
            </h2>
            <p className="font-dm-sans font-light text-base leading-relaxed" style={{ color: 'var(--grey)' }}>
              {language === 'zh'
                ? '當專案需要時，我們邀請最適合的人加入。每位客座特調師帶來獨特的專業——一起調出任何一方都無法單獨完成的東西。'
                : 'When the brief calls for it, we bring in the best. Each guest bartender brings a distinct expertise — together we mix something none of us could alone.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {guestBartenders.map((bartender, index) => (
              <div
                key={index}
                className="border-t pt-8"
                style={{
                  borderColor: 'var(--parchment)',
                  borderTopWidth: '2px',
                  borderTopColor: 'var(--copper)',
                }}
              >
                {/* Logo or Photo */}
                {(bartender.logo || bartender.photo) && !bartender.isPlaceholder && (
                  <div className="mb-6">
                    <div
                      className="w-24 h-24 rounded overflow-hidden"
                      style={{
                        backgroundColor: 'rgba(184, 114, 46, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: bartender.photo ? '50%' : '8px',
                        border: '2px solid var(--copper)',
                      }}
                    >
                      <img
                        src={bartender.logo || bartender.photo}
                        alt={bartender.name}
                        className="w-full h-full object-cover"
                        style={{
                          borderRadius: bartender.photo ? '50%' : '0',
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* Name */}
                <h3 className="text-2xl font-outfit font-light mb-2">
                  {bartender.name}
                </h3>

                {/* Title */}
                <p className="font-dm-sans font-light text-base mb-4" style={{ color: 'var(--copper)' }}>
                  {language === 'zh' ? bartender.titleZh : bartender.titleEn}
                </p>

                {/* Company */}
                {bartender.company && (
                  <p className="font-dm-sans font-light text-sm mb-4" style={{ color: 'var(--grey-light)' }}>
                    {bartender.company}
                  </p>
                )}

                {/* Bio */}
                <p className="font-dm-sans font-light text-base leading-relaxed mb-6" style={{ color: 'var(--grey)' }}>
                  {language === 'zh' ? bartender.bioZh : bartender.bioEn}
                </p>

                {/* Tags */}
                {(bartender.tagsEn || bartender.tagsZh) && !bartender.isPlaceholder && (
                  <p className="font-dm-sans font-light text-sm mb-6" style={{ color: 'var(--grey-light)' }}>
                    {language === 'zh' ? bartender.tagsZh : bartender.tagsEn}
                  </p>
                )}

                {/* Links */}
                {(bartender.website || bartender.linkedin) && !bartender.isPlaceholder && (
                  <div className="flex gap-4">
                    {bartender.website && (
                      <a
                        href={`https://${bartender.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-dm-sans font-light text-sm transition-colors"
                        style={{ color: 'var(--copper)' }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--copper-mid)')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--copper)')}
                      >
                        Website →
                      </a>
                    )}
                    {bartender.linkedin && (
                      <a
                        href={`https://${bartender.linkedin}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-dm-sans font-light text-sm transition-colors"
                        style={{ color: 'var(--copper)' }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--copper-mid)')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--copper)')}
                      >
                        LinkedIn →
                      </a>
                    )}
                  </div>
                )}

                {/* Placeholder CTA */}
                {bartender.isPlaceholder && (
                  <a
                    href="/#order-form"
                    className="font-dm-sans font-light text-base transition-colors inline-block"
                    style={{ color: 'var(--copper)' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--copper-mid)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--copper)')}
                  >
                    {language === 'zh' ? '與我們合作 →' : 'Pour with Us →'}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Back to Home */}
        <div className="mt-24 pt-12 border-t" style={{ borderColor: 'var(--parchment)' }}>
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
