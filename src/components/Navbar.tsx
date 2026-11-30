"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Exactly 4 clean, focused navbar items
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
          ? "py-2 px-4 lg:px-8"
          : "py-4 px-4 lg:px-8"
      }`}
    >
      <div
        className={`max-w-6xl mx-auto flex items-center justify-between px-6 transition-all duration-500 ease-out rounded-2xl ${
          scrolled
            ? "h-16 bg-surface/90 backdrop-blur-xl shadow-[0_10px_35px_-10px_rgba(2,14,37,0.12)] border border-primary/10"
            : "h-20 bg-surface/80 backdrop-blur-md shadow-[0_4px_20px_-5px_rgba(2,14,37,0.05)] border border-primary/5"
        }`}
      >
        {/* Brand Logo & Name */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative overflow-hidden rounded-lg p-1 transition-transform duration-300 group-hover:scale-105">
            <img
              alt="IP Aviation Solutions"
              className="h-8 w-auto object-contain"
              src="https://lh3.googleusercontent.com/aida/ALJJyrABR1bpNhbST3BbWlBcOu8SIYesvxjOC_hFmfHR9nOgnqW0Gj18CWhqxpZTz2WjDtwHwcqqUNXczEw4h10uMWZK8zPjs5xXiLYwu59x50F76P8D--HpkfD1yts5hdCnybM-TELUPDn9mJBhZfiJQK6sQu5WM2SuBh_ylNIHjHVT6TsD_5wRJjY3yqsLHVWIP-oKtiIPrQIZDh87VS-859GuxrTLHH_S1spRpnNZ6kQZ"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-headline-sm text-base tracking-wider text-primary font-bold leading-tight group-hover:text-secondary transition-colors duration-300">
              IP AVIATION
            </span>
            <span className="text-[10px] text-secondary font-semibold tracking-widest uppercase">
              Flight Academy
            </span>
          </div>
        </Link>

        {/* Desktop Navigation - EXACTLY 4 Options */}
        <nav className="hidden md:flex items-center gap-1 bg-surface-container/60 p-1.5 rounded-full border border-surface-container-high/80">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`relative px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ease-out ${
                  active
                    ? "bg-primary text-on-primary shadow-sm scale-100"
                    : "text-on-surface-variant hover:text-primary hover:bg-surface-container-high/70"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA Button & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/admissions"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary hover:bg-primary-container text-on-primary text-xs font-semibold tracking-wider uppercase transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Apply Now</span>
            <span className="material-symbols-outlined text-[15px] transition-transform duration-300 group-hover:translate-x-0.5">
              arrow_forward
            </span>
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-primary hover:bg-surface-container-high transition-colors"
            aria-label="Toggle Navigation"
          >
            <span className="material-symbols-outlined text-[22px] transition-transform duration-300">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer with Smooth Fade & Slide */}
      <div
        className={`md:hidden max-w-6xl mx-auto mt-2 transition-all duration-300 ease-out overflow-hidden ${
          mobileMenuOpen
            ? "max-h-96 opacity-100 scale-100"
            : "max-h-0 opacity-0 scale-95 pointer-events-none"
        }`}
      >
        <div className="p-4 bg-surface/95 backdrop-blur-2xl rounded-2xl shadow-xl border border-primary/10 flex flex-col gap-1.5">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                isActive(link.href)
                  ? "bg-primary text-on-primary"
                  : "text-on-surface hover:bg-surface-container"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 mt-1 border-t border-surface-container">
            <Link
              href="/admissions"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-secondary text-on-primary text-xs font-bold uppercase tracking-wider shadow-sm"
            >
              Apply for Cadet Batch 2025
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
