/**
 * Mix-O Bartender Page
 * 
 * Design:
 * - Background: #faf8f4 (warm white)
 * - Clean, editorial layout with generous white space
 * - Professional photo of Jennifer Liu
 * - Detailed bio with warm, precise tone
 * - CTA to Order a Round
 */

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useState } from "react";
import OrderFormDialog from "@/components/OrderFormDialog";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/translations";

export default function Bartender() {
  const [isOrderFormOpen, setIsOrderFormOpen] = useState(false);
  const { language } = useLanguage();
  const t = translations[language];

  const handleOrderClick = () => {
    setIsOrderFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsOrderFormOpen(false);
  };

  // English content
  const enContent = {
    backToHome: "← Back to home",
    title: "The Bartender",
    name: "Jennifer Liu",
    titleRole: "Chief Strategy Bartender · Mix-O",
    intro: "Most strategists stop at the recommendation. Jen Liu stays until something actually changes.",
    bio: [
      "Twenty years at the intersection of insight, strategy, and innovation — she has never worked in just one lane. Jen is the founder of Mix-O and its Chief Strategy Bartender: someone who takes research, AI, creative strategy, and cultural intelligence, and mixes them into something that actually gets used.",
      "At Ogilvy & Mather, she spent a decade as Planning Director leading brand and communication strategy across a wide portfolio of local and international brands — helping clients achieve growth, with marketing effectiveness awards to show for it. As Managing Partner at Human8 (formerly InSites Consulting / Answer Global), she worked across Greater China and APAC on brand positioning, consumer segmentation, and go-to-market strategy for some of the world's most recognized brands.",
      "Beyond brand strategy, Jen works at the frontier of AI-enabled transformation — helping organizations navigate how AI changes not just their tools, but their strategy, their workflows, and the way insight gets turned into action. She also partners with SaaS companies looking to expand across Asia, bringing both the market knowledge and the strategic depth to make GTM work in practice, not just on paper.",
      "Good strategy needs the right ingredients. She has spent 20 years learning how to find them — and how to mix them."
    ],
    readyToTalk: "Ready to talk?",
    orderARound: "Order a Round",
    email: "jen@mix-o.com"
  };

  // Chinese content
  const zhContent = {
    backToHome: "← 返回首頁",
    title: "策略特調師",
    name: "劉靜鈴",
    titleRole: "首席策略特調師 · Mix-O",
    intro: "策略的價值，在落地的那一刻才開始。",
    bio: [
      "二十年橫跨洞察、策略與創新——Jen 從來不只待在一條跑道上。她是 Mix-O 的創辦人，也是品牌的首席策略特調師：把研究、AI、品牌策略與創新洞察調在一起，讓它變成客戶真正用得上的東西。",
      "在奧美廣告，她從策略規劃一路做到策略總監，在奧美深耕十年——橫跨本土與國際品牌的完整策略操盤，協助客戶實現業務成長，並以行銷有效獎為證。此後，她以 Managing Partner 身份在 Human8（前身為 InSites Consulting / Answer Global）深耕亞太市場，為全球知名品牌提供品牌定位、消費者區隔與進市場策略服務。",
      "Jen 也是資深的創新工作坊主持者——她曾赴紐約、東京、上海的國際品牌全球研發中心，帶領跨職能跨地區的團隊從洞察出發，發展未來的概念方向。她同時深耕 AI 驅動的企業轉型，協助組織思考 AI 如何改變的不只是工具，而是策略本身、工作流程，以及洞察轉化為行動的整個過程。她也與尋求拓展亞洲市場的 SaaS 公司合作，結合市場深度與策略高度，讓 GTM 真正落地，而不只是停在紙上。",
      "好的策略，需要對的原料。她花了二十年學習如何找到它們——以及如何把它們調在一起。"
    ],
    readyToTalk: "準備好聊聊嗎？",
    orderARound: "預約一輪",
    email: "jen@mix-o.com"
  };

  const content = language === "zh" ? zhContent : enContent;

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--warm-white)' }}>
      {/* Navigation */}
      <Navigation onOrderClick={handleOrderClick} />

      {/* Main Content */}
      <main>
        {/* Bartender Section */}
        <section className="section-padding pt-32 md:pt-40" style={{ backgroundColor: 'var(--warm-white)', color: 'var(--ink)' }}>
          <div className="container">
            <div className="max-w-3xl mx-auto">
              {/* Back Link */}
              <a
                href="/"
                className="inline-flex items-center gap-2 mb-12 font-dm-sans font-light text-base transition-colors"
                style={{ color: 'var(--copper)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--copper-mid)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--copper)')}
              >
                {content.backToHome}
              </a>

              {/* Page Title */}
              <h1 className="text-5xl md:text-6xl font-outfit font-extralight mb-16 leading-tight">
                {content.title}
              </h1>

              {/* Photo */}
              <div className="mb-16 flex justify-center">
                <div className="w-full max-w-sm overflow-hidden">
                  <img
                    src="https://d2xsxph8kpxj0f.cloudfront.net/310519663114888228/8KCx8h8rEgKg7wjieuhEfv/JenLiu_946429cf.webp"
                    alt="Jennifer Liu"
                    className="w-full h-auto object-cover"
                    style={{ objectPosition: 'center 20%' }}
                  />
                </div>
              </div>

              {/* Name and Title */}
              <div className="mb-12 border-t pt-8" style={{ borderColor: 'var(--parchment)' }}>
                <h2 className="text-3xl md:text-4xl font-outfit font-light mb-2">
                  {content.name}
                </h2>
                <p className="font-dm-sans font-light text-lg" style={{ color: 'var(--grey)' }}>
                  {content.titleRole}
                </p>
              </div>

              {/* Bio Section */}
              <div className="space-y-6 mb-16 border-t pt-8" style={{ borderColor: 'var(--parchment)' }}>
                <p className="font-dm-sans font-light text-lg leading-relaxed" style={{ color: 'var(--ink)' }}>
                  {content.intro}
                </p>

                {content.bio.map((paragraph, index) => (
                  <p key={index} className="font-dm-sans font-light text-base leading-relaxed" style={{ color: 'var(--grey)' }}>
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* CTA Section */}
              <div className="border-t pt-12" style={{ borderColor: 'var(--parchment)' }}>
                <p className="font-dm-sans font-light text-lg mb-6" style={{ color: 'var(--ink)' }}>
                  {content.readyToTalk}
                </p>
                <button
                  onClick={handleOrderClick}
                  className="px-8 py-4 font-dm-sans font-light text-base transition-all mb-6"
                  style={{
                    backgroundColor: 'var(--copper)',
                    color: 'var(--warm-white)',
                    border: 'none',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--copper-mid)')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--copper)')}
                >
                  {content.orderARound}
                </button>
                <p className="font-dm-sans font-light text-base">
                  <a
                    href="mailto:jen@mix-o.com"
                    className="transition-colors"
                    style={{ color: 'var(--copper)' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--copper-mid)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--copper)')}
                  >
                    {content.email}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer onOrderClick={handleOrderClick} />

      {/* Order Form Dialog */}
      <OrderFormDialog isOpen={isOrderFormOpen} onClose={handleCloseForm} />
    </div>
  );
}
