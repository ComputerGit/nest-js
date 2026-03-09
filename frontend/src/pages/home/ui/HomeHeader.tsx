import React, { useState, useEffect } from "react";
import { Button } from "../../../shared/ui/Button";

export const HomeHeader: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Detect scroll to add the subtle shadow
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Primary Nav Items
  const primaryLinks = ["Design Ideas", "Projects", "Store Locator", "More"];

  // Secondary Ribbon Items
  const secondaryLinks = [
    "How it works",
    "Price Calculators",
    "The Modular Journey",
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 bg-gray-300 ${
        isScrolled ? "shadow-md" : "border-b border-gray-100"
      }`}
    >
      {/* Tier 1: Main Navigation */}
      <div className="w-full px-6 lg:px-6">
        <div className="flex justify-between items-center h-20">
          {/* One-of-a-Kind Emerald Renaissance Logo */}
          <a
            href="/"
            className="flex items-center gap-4 cursor-pointer group relative py-2"
          >
            {/* Logo Image & Aura */}
            <div className="relative">
              <img
                src="/jc-logo.png"
                alt="JC Interiors Logo"
                // Adjusted to valid Tailwind heights: h-16 (4rem), md:h-20 (5rem)
                className="h-16 md:h-20 w-auto object-contain transition-all duration-700 ease-out transform drop-shadow-[0_4px_6px_rgba(19,80,59,0.15)] group-hover:-translate-y-1 group-hover:scale-105 group-hover:drop-shadow-[0_10px_20px_rgba(19,80,59,0.3)] z-10 relative"
              />
              {/* Expanding 'Divine Backlight' effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#13503B] to-[#C5A059] opacity-0 group-hover:opacity-20 blur-2xl rounded-full transition-all duration-1000 ease-out pointer-events-none scale-50 group-hover:scale-150 -z-10"></div>
            </div>

            {/* Brand Typography with Architectural Divider */}
            <div className="flex flex-col justify-center border-l-[1px] border-[#13503B]/20 pl-4 py-1 transition-colors duration-700 group-hover:border-[#C5A059]">
              {/* Main Title: Deep Emerald */}
              <span
                className="text-3xl md:text-4xl font-bold tracking-[0.1em] text-[#13503B] transition-all duration-1000 ease-out group-hover:tracking-[0.25em]"
                style={{ fontFamily: "'Cinzel', serif" }}
              >
                JC
              </span>

              {/* Subtext: Antique Gold turning to Emerald */}
              <span
                className="text-xs md:text-sm font-semibold tracking-[0.4em] text-[#C5A059] transition-all duration-1000 ease-out group-hover:tracking-[0.6em] group-hover:text-[#13503B] mt-0.5"
                style={{ fontFamily: "'Cinzel', serif" }}
              >
                INTERIORS
              </span>
            </div>
          </a>

          {/* Desktop Primary Nav - Emerald Renaissance Edition */}
          <nav className="hidden lg:flex items-center space-x-10 xl:space-x-12">
            {primaryLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(" ", "-")}`}
                className="group relative py-2 text-[#13503B] uppercase text-xs xl:text-sm font-semibold tracking-[0.15em] transition-all duration-1000 ease-out hover:text-[#C5A059] hover:tracking-[0.25em]"
                style={{ fontFamily: "'Cinzel', serif" }}
              >
                {link}

                {/* Subtle central expanding gold line */}
                <span className="absolute left-1/2 bottom-0 h-[1px] w-0 -translate-x-1/2 bg-[#C5A059] opacity-0 transition-all duration-1000 ease-out group-hover:w-full group-hover:opacity-100"></span>
              </a>
            ))}
          </nav>

          {/* Desktop CTA - Emerald Renaissance Edition */}
          <div className="hidden lg:flex items-center">
            <button
              className="
              relative group overflow-hidden
              px-8 py-3.5 
              border border-[#13503B] 
              bg-transparent
              text-[#13503B] font-serif uppercase tracking-[0.2em] text-xs font-semibold
              transition-all duration-700 ease-in-out
              hover:bg-[#13503B] hover:text-[#F4F0EA] hover:border-[#13503B]
              hover:shadow-[0_0_20px_rgba(19,80,59,0.5)]
            "
            >
              <span className="relative z-10 flex items-center gap-2">
                {/* Subtle classic star/sparkle icon */}
                <svg
                  className="w-3.5 h-3.5 opacity-80"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2L14.39 9.61L22 12L14.39 14.39L12 22L9.61 14.39L2 12L9.61 9.61L12 2Z" />
                </svg>
                Consult Online Now
              </span>

              {/* Elegant sweeping glass/shine effect on hover */}
              <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[45deg] transition-all duration-1000 group-hover:left-[200%] z-0"></div>
            </button>
          </div>

          {/* Mobile Menu Button (Hamburger) */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 hover:text-black focus:outline-none"
              aria-label="Toggle menu"
            >
              <svg
                className="h-7 w-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Tier 2: Secondary Ribbon (Desktop Only) */}
      <div className="hidden lg:block bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 py-3">
            {secondaryLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(" ", "-")}`}
                className="text-gray-600 hover:text-gray-900 text-sm font-semibold uppercase tracking-wider transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer (Combines both tiers) */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-white shadow-xl transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? "max-h-[80vh] border-t border-gray-100" : "max-h-0"
        }`}
      >
        <div className="px-4 py-6 space-y-6 overflow-y-auto max-h-[80vh]">
          {/* Mobile Primary Links */}
          <div className="space-y-4">
            {primaryLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(" ", "-")}`}
                className="block text-lg font-medium text-gray-900"
              >
                {link}
              </a>
            ))}
          </div>

          <hr className="border-gray-100" />

          {/* Mobile Secondary Links */}
          <div className="space-y-4">
            {secondaryLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(" ", "-")}`}
                className="block text-sm font-medium text-gray-500"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Mobile CTA */}
          <div className="pt-4">
            <Button variant="primary" size="lg" className="w-full rounded-sm">
              Consult Online Now
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
