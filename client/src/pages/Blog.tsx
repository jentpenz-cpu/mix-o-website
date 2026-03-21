/**
 * Mix-O Blog Page
 * 
 * Integrated with Medium RSS feed
 * Design: Color block layout with improved typography
 */

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useState } from "react";
import OrderFormDialog from "@/components/OrderFormDialog";
import { useMediumFeed } from "@/hooks/useMediumFeed";

export default function Blog() {
  const [isOrderFormOpen, setIsOrderFormOpen] = useState(false);
  const { articles, loading, error } = useMediumFeed('jenliu.mixo');

  const handleOrderClick = () => {
    setIsOrderFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsOrderFormOpen(false);
  };

  // Format date
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
    } catch {
      return dateString;
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--warm-white)' }}>
      {/* Navigation */}
      <Navigation onOrderClick={handleOrderClick} />

      {/* Main Content */}
      <main>
        {/* Blog Header Section */}
        <section className="section-padding pt-32 md:pt-40" style={{ backgroundColor: 'var(--ink)', color: 'var(--warm-white)' }}>
          <div className="container">
            <div className="max-w-3xl">
              {/* Section Label */}
              <div className="section-label mb-6" style={{ color: 'var(--copper)' }}>Tasting Notes</div>
              
              {/* Main Heading */}
              <h1 className="text-5xl md:text-6xl font-outfit font-extralight mb-8 leading-tight">
                Observations on AI, insight, and leading with intention
              </h1>
              
              {/* Subheading */}
              <p className="font-dm-sans font-light text-lg md:text-xl leading-relaxed" style={{ color: 'var(--grey-light)' }}>
                From someone who's spent time on both sides of the table.
              </p>
            </div>
          </div>
        </section>

        {/* Color Block Section */}
        <section className="section-padding" style={{ backgroundColor: 'var(--warm-white)', color: 'var(--ink)' }}>
          <div className="container">
            {/* Color Blocks */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              {/* Block 1 - Parchment */}
              <div className="p-8 md:p-10 flex flex-col justify-between min-h-48" style={{ backgroundColor: 'var(--parchment)' }}>
                <div>
                  <p className="section-label mb-4">Insights</p>
                  <p className="font-dm-sans font-light text-base leading-relaxed">
                    Deep dives into AI, consumer behavior, and the intersection of strategy and technology.
                  </p>
                </div>
              </div>

              {/* Block 2 - Warm White with Border */}
              <div className="p-8 md:p-10 flex flex-col justify-between min-h-48 border-2" style={{ borderColor: 'var(--copper)', backgroundColor: 'var(--warm-white)' }}>
                <div>
                  <p className="section-label mb-4">Perspectives</p>
                  <p className="font-dm-sans font-light text-base leading-relaxed">
                    Lessons learned from building, consulting, and thinking about what comes next.
                  </p>
                </div>
              </div>

              {/* Block 3 - Copper */}
              <div className="p-8 md:p-10 flex flex-col justify-between min-h-48" style={{ backgroundColor: 'var(--copper)', color: 'var(--warm-white)' }}>
                <div>
                  <p className="section-label mb-4" style={{ color: 'var(--warm-white)' }}>Updates</p>
                  <p className="font-dm-sans font-light text-base leading-relaxed">
                    Latest thinking on brand strategy, research, and the tools that make it all possible.
                  </p>
                </div>
              </div>
            </div>

            {/* Articles Section */}
            <div className="border-t pt-16" style={{ borderColor: 'var(--parchment)' }}>
              <h2 className="text-3xl md:text-4xl font-outfit font-light mb-12">Latest Articles</h2>

              {loading && (
                <div className="text-center py-12">
                  <p className="font-dm-sans font-light text-lg" style={{ color: 'var(--grey)' }}>
                    Loading articles...
                  </p>
                </div>
              )}

              {error && (
                <div className="text-center py-12">
                  <p className="font-dm-sans font-light text-lg" style={{ color: 'var(--copper)' }}>
                    Unable to load articles. Please try again later.
                  </p>
                </div>
              )}

              {!loading && !error && articles.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  {articles.map((article, index) => (
                    <a
                      key={article.id}
                      href={article.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group border-t pt-8 pb-6 transition-all hover:opacity-70"
                      style={{ borderColor: 'var(--parchment)' }}
                    >
                      {/* Article Title */}
                      <h3 className="text-xl md:text-2xl font-outfit font-light mb-4 leading-tight group-hover:text-copper transition-colors" style={{ color: 'var(--ink)' }}>
                        {article.title}
                      </h3>

                      {/* Article Description */}
                      <p className="font-dm-sans font-light text-base mb-6 leading-relaxed" style={{ color: 'var(--grey)' }}>
                        {article.description}
                      </p>

                      {/* Meta Information */}
                      <div className="flex items-center justify-between">
                        <p className="section-label text-xs">
                          {formatDate(article.pubDate)}
                        </p>
                        <p className="font-dm-sans font-light text-sm" style={{ color: 'var(--copper)' }}>
                          Read →
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              )}

              {!loading && !error && articles.length === 0 && (
                <div className="text-center py-12">
                  <p className="font-dm-sans font-light text-lg" style={{ color: 'var(--grey)' }}>
                    No articles found. Check back soon!
                  </p>
                </div>
              )}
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
