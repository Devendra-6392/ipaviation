"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/#about" },
    { label: "Training", href: "/#programmes" },
    { label: "Fleet", href: "/#fleet" },
    { label: "Locations", href: "/#locations" },
    { label: "Routes & Airspace", href: "/routes" },
    { label: "Campus Life", href: "/campus-life" },
    { label: "Tuition Estimator", href: "/admissions" },
    { label: "Contact", href: "/#contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/" && pathname === "/") return true;
    if (href !== "/" && !href.startsWith("/#") && pathname === href) return true;
    return false;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-gutter-mobile lg:px-gutter pt-space-xs">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-space-md lg:px-space-lg h-20 bg-surface/90 backdrop-blur-xl shadow-[0_12px_32px_-12px_rgba(23,36,59,0.06)] rounded-lg transition-all border border-surface-container-highest/40">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-space-md">
          <Link className="flex items-center gap-space-sm group" href="/">
            <img
              alt="IP Aviation Solutions Logo"
              className="h-8 w-auto object-contain transition-transform group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida/ALJJyrABR1bpNhbST3BbWlBcOu8SIYesvxjOC_hFmfHR9nOgnqW0Gj18CWhqxpZTz2WjDtwHwcqqUNXczEw4h10uMWZK8zPjs5xXiLYwu59x50F76P8D--HpkfD1yts5hdCnybM-TELUPDn9mJBhZfiJQK6sQu5WM2SuBh_ylNIHjHVT6TsD_5wRJjY3yqsLHVWIP-oKtiIPrQIZDh87VS-859GuxrTLHH_S1spRpnNZ6kQZ"
            />
            <span className="flex flex-col">
              <span className="font-title-md text-title-md tracking-tight text-primary font-semibold">
                IP AVIATION
              </span>
              <span className="font-label-caps text-label-caps text-secondary tracking-widest uppercase">
                Academy Solutions
              </span>
            </span>
          </Link>
          <div className="hidden 2xl:flex items-center pl-space-md">
            <span className="inline-flex items-center gap-1.5 px-space-sm py-0.5 rounded-full bg-secondary-container/40 text-secondary font-label-caps text-label-caps">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span>
              CAAP ATO No. 120-21 • +63 (2) 8800 2345
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-space-md lg:gap-space-lg">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                className={
                  active
                    ? "transition-colors text-primary font-semibold border-b-2 border-secondary pb-1 text-body-sm font-body-sm"
                    : "font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors pb-1 border-b-2 border-transparent"
                }
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Controls & Mobile Toggle */}
        <div className="flex items-center gap-space-sm lg:gap-space-md">
          <Link
            href="/admissions"
            className="inline-flex items-center justify-center px-space-md py-space-sm rounded-lg bg-primary text-on-primary font-label-md text-label-md tracking-wide shadow-sm hover:bg-primary-container hover:text-secondary-fixed transition-all"
          >
            Apply Now
          </Link>

          <Link
            href="/admissions"
            title="Candidate Portal"
            className="w-8 h-8 rounded-full bg-primary flex items-center justify-center transition-transform hover:scale-105"
          >
            <span className="material-symbols-outlined text-on-primary text-[18px]">
              person
            </span>
          </Link>

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary hover:bg-surface-container-high transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            <span className="material-symbols-outlined text-[20px]">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden max-w-7xl mx-auto mt-2 p-space-md bg-surface/95 backdrop-blur-2xl rounded-xl shadow-xl border border-surface-container-highest flex flex-col gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-lg font-body-sm text-body-sm transition-colors ${
                isActive(link.href)
                  ? "bg-primary text-on-primary font-semibold"
                  : "text-on-surface-variant hover:bg-surface-container hover:text-primary"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-surface-container text-xs text-secondary font-label-caps flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-secondary"></span>
            CAAP ATO No. 120-21 • +63 (2) 8800 2345
          </div>
        </div>
      )}
    </header>
  );
}
