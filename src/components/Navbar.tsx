"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const TELEMETRY_MESSAGES = [
  "CAAP ATO NO. 120-21 • LAOAG RPLC",
  "FLIGHT STATUS: NOMINAL • CAVOK",
  "DGCA BATCH 2025 • ADMISSIONS OPEN",
  "DUAL BASES • 320+ CLEAR FLYING DAYS",
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [tickerIndex, setTickerIndex] = useState(0);

  // Scroll tracking for navbar elevation & bottom progress bar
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

  // Rotating telemetry ticker text every 3.5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % TELEMETRY_MESSAGES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  // Exactly 4 clean, focused options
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1) ${
        scrolled ? "py-2.5 px-4 sm:px-6 lg:px-8" : "py-4 sm:py-5 px-4 sm:px-6 lg:px-8"
      }`}
    >
      <div
        className={`max-w-6xl mx-auto flex items-center justify-between px-5 sm:px-7 rounded-2xl relative transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1) overflow-hidden ${
          scrolled
            ? "h-16 bg-[#fcf9f0]/90 backdrop-blur-2xl shadow-[0_12px_40px_-10px_rgba(2,14,37,0.14)] border border-secondary/20"
            : "h-20 bg-[#fcf9f0]/75 backdrop-blur-md shadow-[0_4px_24px_-4px_rgba(2,14,37,0.06)] border border-primary/10"
        }`}
      >
        {/* Subtle Ambient Radial Glow inside Navbar */}
        <div className="absolute top-0 left-1/4 w-1/2 h-full bg-gradient-to-r from-transparent via-secondary/5 to-transparent pointer-events-none"></div>

        {/* Brand Logo & Animated Shimmer Text */}
        <Link href="/" className="flex items-center gap-3.5 group shrink-0 relative z-10">
          <div className="relative overflow-hidden rounded-xl p-1 bg-surface-container/60 border border-secondary/15 transition-all duration-500 group-hover:scale-105 group-hover:border-secondary/40 shadow-sm">
            <img
              alt="IP Aviation Solutions"
              className="h-8 w-auto object-contain transition-transform duration-500 group-hover:rotate-1"
              src="https://lh3.googleusercontent.com/aida/ALJJyrABR1bpNhbST3BbWlBcOu8SIYesvxjOC_hFmfHR9nOgnqW0Gj18CWhqxpZTz2WjDtwHwcqqUNXczEw4h10uMWZK8zPjs5xXiLYwu59x50F76P8D--HpkfD1yts5hdCnybM-TELUPDn9mJBhZfiJQK6sQu5WM2SuBh_ylNIHjHVT6TsD_5wRJjY3yqsLHVWIP-oKtiIPrQIZDh87VS-859GuxrTLHH_S1spRpnNZ6kQZ"
            />
          </div>

          <div className="flex flex-col">
            {/* Shimmering Animated Brand Title */}
            <span className="font-headline-sm text-base sm:text-lg font-bold tracking-wider leading-tight animate-shimmer-gold">
              IP AVIATION
            </span>

            {/* Rotating Telemetry Micro-Ticker */}
            <div className="flex items-center gap-1.5 h-4 overflow-hidden">
              <span className="relative flex h-2 w-2">
                <span className="animate-radar-wave absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
              </span>
              <span
                key={tickerIndex}
                className="text-[9px] sm:text-[10px] text-secondary font-bold tracking-widest uppercase transition-all duration-500 transform animate-fadeIn whitespace-nowrap"
              >
                {TELEMETRY_MESSAGES[tickerIndex]}
              </span>
            </div>
          </div>
        </Link>

        {/* Desktop Navigation - 4 Clean Options with Floating Sliding Hover Pill */}
        <nav
          className="hidden md:flex items-center gap-1 bg-surface-container/70 p-1.5 rounded-full border border-surface-container-high/90 relative shadow-inner"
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
                className={`relative px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ease-out z-10 flex items-center gap-1.5 ${
                  active
                    ? "text-on-primary font-bold shadow-sm"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {/* Active link gold radar dot */}
                {active && (
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed animate-pulse shrink-0"></span>
                )}
                <span>{link.label}</span>

                {/* Animated active pill background */}
                {active && (
                  <span className="absolute inset-0 bg-primary rounded-full -z-10 shadow-sm transition-all duration-300"></span>
                )}

                {/* Hover subtle pill background */}
                {!active && isHovered && (
                  <span className="absolute inset-0 bg-surface-container-high/80 rounded-full -z-10 transition-all duration-200"></span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA with Animated Sweep Shine & Mobile Menu */}
        <div className="flex items-center gap-3 relative z-10">
          <Link
            href="/admissions"
            className="hidden sm:inline-flex relative items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-white text-xs font-bold tracking-wider uppercase overflow-hidden shadow-sm hover:shadow-lg transition-all duration-500 hover:-translate-y-0.5 active:translate-y-0 group border border-secondary/30"
          >
            {/* Shimmer Light Sweep Effect passing across button */}
            <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 animate-sweep-shine pointer-events-none"></span>

            <span className="relative z-10">Apply Now</span>
            <span className="material-symbols-outlined text-[15px] relative z-10 transition-transform duration-300 group-hover:translate-x-1 text-secondary">
              arrow_forward
            </span>
          </Link>

          {/* Mobile Menu Button with Rotation Animation */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 rounded-xl bg-surface-container/90 flex items-center justify-center text-primary hover:bg-surface-container-high transition-colors shadow-sm"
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

        {/* Scroll Progress Micro-Bar (attached to bottom edge of navbar capsule) */}
        <div
          className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-secondary/40 via-secondary to-secondary/80 transition-all duration-150 ease-out pointer-events-none rounded-full shadow-[0_0_8px_rgba(185,154,85,0.6)]"
          style={{ width: `${scrollProgress}%` }}
        ></div>
      </div>

      {/* Mobile Drawer with Staggered Slide-In Animation */}
      <div
        className={`md:hidden max-w-6xl mx-auto mt-2 transition-all duration-400 ease-out overflow-hidden ${
          mobileMenuOpen
            ? "max-h-96 opacity-100 scale-100"
            : "max-h-0 opacity-0 scale-95 pointer-events-none"
        }`}
      >
        <div className="p-4 bg-surface/95 backdrop-blur-2xl rounded-2xl shadow-2xl border border-secondary/20 flex flex-col gap-1.5">
          {navLinks.map((link, i) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              style={{ animationDelay: `${i * 60}ms` }}
              className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-between ${
                isActive(link.href)
                  ? "bg-primary text-white shadow-sm"
                  : "text-on-surface hover:bg-surface-container"
              }`}
            >
              <span>{link.label}</span>
              {isActive(link.href) && (
                <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
              )}
            </Link>
          ))}
          <div className="pt-2 mt-1 border-t border-surface-container">
            <Link
              href="/admissions"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-secondary text-white text-xs font-bold uppercase tracking-wider shadow-sm hover:brightness-110 transition-all"
            >
              <span>Apply for 2025 Cadet Cohorts</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
