/**
 * Mix-O Navigation Component
 * 
 * Design: Sticky on scroll
 * - Logo left
 * - Links + Language Switcher + CTA right
 * - Behind the Bar dropdown menu
 * - Mobile: Responsive layout with smaller gaps and text
 */

import { useState, useEffect } from "react";
import Logo from "./Logo";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/translations";

interface NavigationProps {
  onOrderClick?: () => void;
}

export default function Navigation({ onOrderClick }: NavigationProps) {
  const [isSticky, setIsSticky] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const { language } = useLanguage();
  const t = translations[language];

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: t.nav.theMix, href: "/#the-mix" },
    { label: t.nav.theMenu, href: "/#the-menu" },
    { 
      label: t.nav.behindTheBar, 
      href: "#",
      isDropdown: true,
      submenu: [
        { label: t.nav.theShelf, href: "/shelf" },
        { label: t.nav.theBartenders, href: "/bartenders" },
      ]
    },
    { label: t.nav.workshops, href: "/workshops" },
    { label: t.nav.tastingNotes, href: "/#tasting-notes" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isSticky
          ? "shadow-sm"
          : ""
      }`}
      style={{
        backgroundColor: isSticky ? 'rgba(250, 248, 244, 0.95)' : 'transparent',
        backdropFilter: isSticky ? 'blur(4px)' : 'none',
        borderBottom: isSticky ? '1px solid var(--parchment)' : 'none',
      }}
    >
      <div className="container flex items-center justify-between h-16 md:h-20 px-3 md:px-4">
        {/* Logo */}
        <a href="/" className="flex-shrink-0">
          <Logo />
        </a>

        {/* Links and CTA */}
        <div className="flex items-center gap-2 md:gap-6">
          {/* Navigation Links - Hidden on mobile, visible on tablet+ */}
          <div className="hidden sm:flex items-center gap-3 md:gap-8">
            {navLinks.map((link) => (
              <div key={link.label} className="relative group">
                <a
                  href={link.href}
                  className="font-dm-sans font-light text-xs md:text-sm transition-colors whitespace-nowrap flex items-center gap-1"
                  style={{ color: 'var(--ink)' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--copper)';
                    if (link.isDropdown) setShowDropdown(true);
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--ink)';
                  }}
                  onClick={(e) => {
                    if (link.isDropdown) {
                      e.preventDefault();
                      setShowDropdown(!showDropdown);
                    }
                  }}
                >
                  {link.label}
                  {link.isDropdown && <span className="text-xs">▼</span>}
                </a>

                {/* Dropdown Menu */}
                {link.isDropdown && link.submenu && (
                  <div
                    className="absolute left-0 mt-0 w-48 bg-white rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200"
                    style={{
                      backgroundColor: 'var(--warm-white)',
                      borderTop: '2px solid var(--copper)',
                    }}
                    onMouseEnter={() => setShowDropdown(true)}
                    onMouseLeave={() => setShowDropdown(false)}
                  >
                    {link.submenu.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        className="block px-4 py-3 font-dm-sans font-light text-sm transition-colors"
                        style={{ color: 'var(--ink)' }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--copper)')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--ink)')}
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Language Switcher */}
          <LanguageSwitcher />

          {/* CTA Button */}
          <button
            onClick={onOrderClick}
            className="btn-primary text-xs md:text-sm whitespace-nowrap px-3 md:px-4 py-2"
          >
            {t.nav.orderARound}
          </button>
        </div>
      </div>
    </nav>
  );
}
