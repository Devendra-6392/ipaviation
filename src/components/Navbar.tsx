"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const TELEMETRY_MESSAGES = [
  "CAAP ACCREDITED • DGCA COMPLIANT",
  "3 RUNWAY BASES: LAOAG • MAMBURAO • SUBIC BAY",
  "9–12 MONTHS CPL + IR • 2,000+ GRADUATES",
  "HOTLINE: +1 800-FLY-HIGH",
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [tickerIndex, setTickerIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolledPct = height > 0 ? (winScroll / height) * 100 : 0;
      setScrollProgress(scrolledPct);
      setScrolled(winScroll > 15);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % TELEMETRY_MESSAGES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  // Exactly 4 clean options
  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Training & Fleet", href: "/#programmes" },
    { label: "Campus Life", href: "/campus-life" },
    { label: "Tuition & Admissions", href: "/admissions" },
  ];

  const isActive = (href: string) => {
    if (href === "/" && pathname === "/") return true;
    if (href !== "/" && !href.startsWith("/#") && pathname === href) return true;
    return false;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        scrolled
          ? "py-2 px-3 sm:px-5 lg:px-8 bg-[#f7f4ed]/92 backdrop-blur-xl border-b border-[#d8d4ca]/80 shadow-[0_6px_24px_-8px_rgba(2,14,37,0.08)]"
          : "py-3 sm:py-4 px-3 sm:px-5 lg:px-8 bg-[#f7f4ed]/80 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 relative">
        {/* Left: Brand Mark + Wordmark + Telemetry Ticker */}
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0 shrink-0">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center p-1.5 border border-primary transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-2 shadow-sm shrink-0">
            <img
              alt="IP Aviation Solutions"
              className="h-full w-full object-contain brightness-125"
              src="https://lh3.googleusercontent.com/aida/ALJJyrABR1bpNhbST3BbWlBcOu8SIYesvxjOC_hFmfHR9nOgnqW0Gj18CWhqxpZTz2WjDtwHwcqqUNXczEw4h10uMWZK8zPjs5xXiLYwu59x50F76P8D--HpkfD1yts5hdCnybM-TELUPDn9mJBhZfiJQK6sQu5WM2SuBh_ylNIHjHVT6TsD_5wRJjY3yqsLHVWIP-oKtiIPrQIZDh87VS-859GuxrTLHH_S1spRpnNZ6kQZ"
            />
          </div>

          <div className="flex flex-col min-w-0">
            <span className="font-headline-sm text-base sm:text-lg font-bold tracking-tight leading-tight">
              <span className="text-secondary">IP </span>
              <span className="text-primary">AVIATION</span>
            </span>

            <div className="flex items-center gap-1.5 h-4 overflow-hidden">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-radar-wave absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
              </span>
              <span
                key={tickerIndex}
                className="text-[9px] sm:text-[10px] text-[#62615d] font-semibold tracking-wider uppercase animate-fadeIn whitespace-nowrap truncate max-w-[150px] sm:max-w-[230px] lg:max-w-[190px] xl:max-w-none"
              >
                {TELEMETRY_MESSAGES[tickerIndex]}
              </span>
            </div>
          </div>
        </Link>

        {/* Center: Floating Warm-Stone Pill Nav (4 Options) */}
        <nav
          className="hidden lg:flex items-center gap-1 bg-[#eee8dd] p-1.5 rounded-full border border-[#dfd7ca] relative"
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
                className={`relative lg:px-3.5 xl:px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ease-out z-10 flex items-center gap-1.5 whitespace-nowrap ${
                  active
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
          <Link
            href="/admissions"
            className="hidden sm:inline-flex items-center gap-2.5 pl-5 pr-2 py-1.5 rounded-full bg-[#e4a83b] text-[#020e25] text-xs font-bold tracking-wide border border-[#020e25] tactile-shadow whitespace-nowrap group"
          >
            <span>Apply Now</span>
            <span className="w-7 h-7 rounded-full bg-[#020e25] text-white flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
              <span className="material-symbols-outlined text-[15px]">north_east</span>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-10 h-10 rounded-xl bg-[#eee8dd] border border-[#dfd7ca] flex items-center justify-center text-primary hover:bg-[#e5dfd3] transition-colors"
            aria-label="Toggle Navigation"
          >
            <span
              className={`material-symbols-outlined text-[22px] transition-transform duration-300 ${
                mobileMenuOpen ? "rotate-90 text-secondary" : "rotate-0"
              }`}
            >
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Bottom Scroll Progress Micro-Bar */}
      <div
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-secondary/50 via-secondary to-primary transition-all duration-150 ease-out pointer-events-none"
        style={{ width: `${scrollProgress}%` }}
      ></div>

      {/* Mobile & Tablet Slide Drawer */}
      <div
        className={`lg:hidden max-w-6xl mx-auto mt-2 transition-all duration-400 ease-out overflow-hidden ${
          mobileMenuOpen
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
              className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-between ${
                isActive(link.href)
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
            <Link
              href="/admissions"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#e4a83b] text-[#020e25] border border-[#020e25] text-xs font-bold uppercase tracking-wider tactile-shadow"
            >
              <span>Apply for 2025 Cadet Cohorts</span>
              <span className="material-symbols-outlined text-[16px]">north_east</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
