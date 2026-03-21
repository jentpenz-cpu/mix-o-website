/**
 * Mix-O About Page
 * 
 * Design: Minimal, clean
 * - Hero section with Jennifer's full intro
 * - Background: #faf8f4
 * - Typography: Outfit for titles, DM Sans for body
 */

import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/translations";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function About() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#faf8f4' }}>
      <Navigation />
      
      <main className="flex-1 pt-32 pb-24">
        <div className="container max-w-4xl mx-auto px-4">
          {/* Page Title */}
          <div className="mb-16">
            <h1 
              className="font-outfit font-thin text-5xl md:text-6xl mb-6"
              style={{ color: 'var(--ink)' }}
            >
              {language === 'en' ? 'About Jennifer' : '關於 Jennifer'}
            </h1>
            <div 
              className="w-1 h-16"
              style={{ backgroundColor: 'var(--copper)' }}
            />
          </div>

          {/* Jennifer Bio */}
          <div className="grid md:grid-cols-3 gap-12 items-start">
            {/* Photo */}
            <div className="md:col-span-1">
              <div 
                className="w-full aspect-square rounded-full overflow-hidden"
                style={{ backgroundColor: '#e8e4dc' }}
              >
                <img
                  src="https://cdn.manus.im/webdev/JenLiu.webp"
                  alt="Jennifer Liu"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            {/* Bio Text */}
            <div className="md:col-span-2">
              <div className="font-dm-sans font-light text-lg leading-relaxed" style={{ color: 'var(--ink)' }}>
                {language === 'en' ? (
                  <>
                    <p className="mb-6">
                      <span className="font-outfit font-light text-2xl">Jennifer Liu</span>
                      <br />
                      <span className="text-base" style={{ color: 'var(--copper)' }}>Chief Strategy Bartender</span>
                    </p>
                    <p className="mb-6">
                      20 years at Ogilvy, Human8, and across APAC — turning research, AI, innovation, and strategy into something brands can actually use.
                    </p>
                    <p className="mb-8">
                      Jennifer believes the best work happens when you combine the right tools, the right partners, and someone who knows how to mix them together. She's spent two decades helping brands ask better questions, find better answers, and actually do something with what they learn.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="mb-6">
                      <span className="font-outfit font-light text-2xl">劉靜鈴</span>
                      <br />
                      <span className="text-base" style={{ color: 'var(--copper)' }}>首席策略特調師</span>
                    </p>
                    <p className="mb-6">
                      二十年橫跨奧美、Human8 與亞太市場——把研究、AI、創新與策略，調成品牌真正用得上的東西。
                    </p>
                    <p className="mb-8">
                      Jennifer 相信最好的工作發生在你整合了正確的工具、正確的夥伴，以及懂得如何把它們混合在一起的人。她花了二十年幫助品牌提出更好的問題、找到更好的答案，以及真正去執行他們學到的東西。
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
