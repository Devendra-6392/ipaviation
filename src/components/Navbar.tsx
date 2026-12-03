"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { openEnquiryModal } from "@/components/EnquiryModal";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
      setScrolled(winScroll > 15);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Clean layman-friendly navigation options
  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Courses & Fleet", href: "/#programmes" },
    { label: "Gallery", href: "/campus-life" },
    { label: "Fees & Admissions", href: "/admissions" },
    { label: "Contact Us", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/" && pathname === "/") return true;
    if (href !== "/" && !href.startsWith("/#") && pathname === href) return true;
    return false;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${scrolled
          ? "py-0.5 px-3 sm:px-5 lg:px-8 bg-[#f7f4ed]/92 backdrop-blur-xl border-b border-[#d8d4ca]/80 shadow-[0_6px_24px_-8px_rgba(2,14,37,0.08)]"
          : "py-1 px-3 sm:px-5 lg:px-8 bg-[#f7f4ed]/85 backdrop-blur-md border-b border-transparent"
        }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 relative">
        {/* Left: Direct Logo (No Border, Seamless Blend) */}
        <Link href="/" className="flex items-center p-0 m-0 border-0 group shrink-0">
          <img
            alt="IP Aviation Solutions Inc."
            className="h-[52px] sm:h-[58px] lg:h-[70px] w-auto object-contain p-0 m-0 border-0 mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.03]"
            src="/images/logo.jpg"
          />
        </Link>

        {/* Center: Floating Warm-Stone Pill Nav (4 Options) */}
        <nav
          className="hidden lg:flex items-center gap-1 bg-[#eee8dd] p-1 rounded-full border border-[#dfd7ca] relative"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          {navLinks.map((link, idx) => {
            const active = isActive(link.href);
            const isHovered = hoveredIdx === idx;

            return (
              <Link
                key={link.label}
                href={link.href}
                onMouseEnter={() => setHoveredIdx(idx)}
                className={`relative lg:px-3 xl:px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ease-out z-10 flex items-center gap-1.5 whitespace-nowrap ${active
                    ? "text-white font-bold"
                    : "text-[#090909]/75 hover:text-[#090909]"
                  }`}
              >
                {active && (
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed animate-pulse shrink-0"></span>
                )}
                <span>{link.label}</span>

                {active && (
                  <span className="absolute inset-0 bg-primary rounded-full -z-10 shadow-sm transition-all duration-300"></span>
                )}

                {!active && isHovered && (
                  <span className="absolute inset-0 bg-[#f7f4ed] rounded-full -z-10 transition-all duration-200 shadow-xs"></span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Tactile Hard-Offset Pill CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={openEnquiryModal}
            className="hidden sm:inline-flex items-center gap-2.5 pl-5 pr-2 py-1.5 rounded-full bg-[#e4a83b] text-[#020e25] text-xs font-bold tracking-wide border border-[#020e25] tactile-shadow whitespace-nowrap group cursor-pointer"
          >
            <span>Apply Now</span>
            <span className="w-7 h-7 rounded-full bg-[#020e25] text-white flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
              <span className="material-symbols-outlined text-[15px]">north_east</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-10 h-10 rounded-xl bg-[#eee8dd] border border-[#dfd7ca] flex items-center justify-center text-primary hover:bg-[#e5dfd3] transition-colors"
            aria-label="Toggle Navigation"
          >
            <span
              className={`material-symbols-outlined text-[22px] transition-transform duration-300 ${mobileMenuOpen ? "rotate-90 text-secondary" : "rotate-0"
                }`}
            >
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Slide Drawer */}
      <div
        className={`lg:hidden max-w-6xl mx-auto mt-2 transition-all duration-400 ease-out overflow-hidden ${mobileMenuOpen
            ? "max-h-96 opacity-100 scale-100"
            : "max-h-0 opacity-0 scale-95 pointer-events-none"
          }`}
      >
        <div className="p-4 bg-[#f7f4ed]/98 backdrop-blur-2xl rounded-2xl shadow-2xl border border-[#d8d4ca] flex flex-col gap-1.5">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-between ${isActive(link.href)
                  ? "bg-primary text-white"
                  : "text-[#090909] hover:bg-[#eee8dd]"
                }`}
            >
              <span>{link.label}</span>
              {isActive(link.href) && (
                <span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed"></span>
              )}
            </Link>
          ))}
          <div className="pt-2 mt-1 border-t border-[#d8d4ca]">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openEnquiryModal();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#e4a83b] text-[#020e25] border border-[#020e25] text-xs font-bold uppercase tracking-wider tactile-shadow cursor-pointer"
            >
              <span>Apply Now</span>
              <span className="material-symbols-outlined text-[16px]">north_east</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
