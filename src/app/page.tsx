"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function HomePage() {
  const [programmeTab, setProgrammeTab] = useState<"core" | "advanced">("core");
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="flex flex-col w-full selection:bg-secondary-container selection:text-on-secondary-container">
      {/* ==========================================
          HERO SECTION (Clean, Airy & Impactful)
          ========================================== */}
      <section className="relative w-full pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-24 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Pill Status */}
          <div className="flex items-center gap-2 mb-5 sm:mb-6">
            <span className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 rounded-full bg-secondary-container/50 text-secondary text-[10px] sm:text-xs font-semibold tracking-wider uppercase border border-secondary/20">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse shrink-0"></span>
              <span>CAAP ATO NO. 120-21 • ICAO ACCREDITED</span>
            </span>
          </div>

          {/* Headline & Subtitle */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
            <div className="lg:col-span-8">
              <h1 className="font-headline-lg text-4xl sm:text-5xl lg:text-6xl text-primary font-normal tracking-tight leading-[1.1] mb-4">
                Your Journey to{" "}
                <span className="italic font-normal text-secondary">the Skies.</span>
              </h1>
              <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
                Professional flight training in the Philippines with uncompromising Swiss instructional precision, modern Garmin glass-cockpit fleets, and dual coastal-to-ILS aerodromes.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link
                href="#programmes"
                className="inline-flex items-center justify-between px-6 py-3.5 bg-primary text-on-primary rounded-xl text-xs font-semibold uppercase tracking-wider hover:bg-primary-container transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 group"
              >
                <span>Explore Licences</span>
                <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </Link>
              <Link
                href="/admissions"
                className="inline-flex items-center justify-between px-6 py-3.5 bg-surface-container-lowest text-primary border border-surface-container-highest rounded-xl text-xs font-semibold uppercase tracking-wider hover:bg-surface-container transition-all group"
              >
                <span>Tuition Calculator</span>
                <span className="material-symbols-outlined text-[18px] text-secondary group-hover:rotate-45 transition-transform">
                  north_east
                </span>
              </Link>
            </div>
          </div>

          {/* Hero Banner Visual */}
          <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl bg-surface-container-low border border-primary/10">
            <div className="relative aspect-[16/9] lg:aspect-[21/9] w-full overflow-hidden">
              <img
                alt="IP Aviation aircraft soaring over Philippine tropical waters"
                className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBaNEegGlwXC9glsuhmxozibjXEC3cz7D8Z0eGDTpAEfelOxns-yEoHyYAfkCzuk543DM0nkjmlMRxZ2i0Kak3JkCBH6GCT51OjBG7CTUiiqzNI24_6t4tYH32S_5Q86bUS2bQ39AdIlJN6xsh9lnD-Qp8YAQdSV_3bZ4ogL_KBKByszSsXYlbWqLFTH5n3RODL9hap-GjPYIJth5-6pzYeVMuKzqJ0SLFluCq0alI"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent pointer-events-none"></div>

              {/* Minimal floating telemetry pill */}
              <div className="absolute top-3 left-3 sm:top-6 sm:left-6 max-w-[calc(100%-1.5rem)] bg-surface/90 backdrop-blur-md px-3 sm:px-4 py-1 sm:py-1.5 rounded-full shadow-sm flex items-center gap-2 text-primary text-[10px] sm:text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-secondary shrink-0"></span>
                <span className="truncate">Laoag Hub (RPLC) • Mamburao (RPUM) • VFR CAVOK</span>
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6 right-3 sm:right-6 flex items-end justify-between text-white">
                <div>
                  <span className="text-secondary text-[10px] sm:text-xs uppercase tracking-widest font-bold">
                    Primary Sector
                  </span>
                  <p className="font-headline-sm text-base sm:text-xl lg:text-2xl font-normal text-white leading-snug">
                    North Luzon Coastal Approaches & Island Routes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          STATS SECTION (Clean 4 Cards)
          ========================================== */}
      <section className="w-full py-10 sm:py-12 bg-surface-bright border-y border-surface-container">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="p-6 bg-surface-container-lowest rounded-2xl shadow-sm border border-surface-container flex flex-col justify-between">
              <span className="text-secondary text-xs font-bold uppercase tracking-wider">
                Alumni in Cockpits
              </span>
              <div className="font-headline-lg text-4xl lg:text-5xl text-primary my-2 font-normal">
                2,000<span className="text-secondary font-light">+</span>
              </div>
              <p className="text-xs text-on-surface-variant">
                Graduated pilots flying worldwide with airline placements.
              </p>
            </div>

            <div className="p-6 bg-surface-container-lowest rounded-2xl shadow-sm border border-surface-container flex flex-col justify-between">
              <span className="text-secondary text-xs font-bold uppercase tracking-wider">
                Accreditations
              </span>
              <div className="font-headline-md text-2xl lg:text-3xl text-primary my-2 font-semibold">
                CAAP & ICAO
              </div>
              <p className="text-xs text-on-surface-variant">
                Full Civil Aviation certification with DGCA bilateral alignment.
              </p>
            </div>

            <div className="p-6 bg-surface-container-lowest rounded-2xl shadow-sm border border-surface-container flex flex-col justify-between">
              <span className="text-secondary text-xs font-bold uppercase tracking-wider">
                Cadet Velocity
              </span>
              <div className="font-headline-md text-2xl lg:text-3xl text-primary my-2 font-semibold">
                9–12 Months
              </div>
              <p className="text-xs text-on-surface-variant">
                Fast-track CPL + IR intensive airline training continuum.
              </p>
            </div>

            <div className="p-6 bg-surface-container-lowest rounded-2xl shadow-sm border border-surface-container flex flex-col justify-between">
              <span className="text-secondary text-xs font-bold uppercase tracking-wider">
                Flight Bases
              </span>
              <div className="font-headline-md text-2xl lg:text-3xl text-primary my-2 font-semibold">
                Dual Bases
              </div>
              <p className="text-xs text-on-surface-variant">
                Laoag ILS International & Mamburao Coastal Runway.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          ABOUT SECTION (Clean & Editorial)
          ========================================== */}
      <section className="w-full py-20 lg:py-28 bg-surface" id="about">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visual */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-surface-container-highest">
                <img
                  alt="Cadet in cockpit with Garmin G1000"
                  className="w-full aspect-[4/3] object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5JbatVyap-e9EvqJ5OvxciNU29rZ0uNfpaUMuLSbpzzx0P1ntj9Bwnb0w-lglxA4sHZdMOdpFe6CbJbGm5d5lAAgLtxnb7yYIQuvrzq-AInjyhqmptHiC8NWkVM5zT_T9DjJ83nzvYl32aL3Vh7un--RSvnti70i8_fQQkFYfkZx_w0jnLP-f2rgRFd6U8ZHCOzA979-kpr5Mdb7s_3hQUaCEHbKqC-2qUIrmla0"
                />
                <div className="absolute bottom-4 right-4 bg-surface/90 backdrop-blur px-3 py-1 rounded-lg text-primary text-xs font-semibold">
                  Garmin Glass Cockpit • RPLC Base
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div>
                <span className="text-secondary text-xs font-bold uppercase tracking-widest block mb-2">
                  About IP Aviation
                </span>
                <h2 className="font-headline-lg text-3xl sm:text-4xl text-primary leading-tight font-normal">
                  Where Ambition Takes Flight with Purpose and Precision.
                </h2>
              </div>
              <p className="text-on-surface-variant leading-relaxed text-sm sm:text-base">
                Headquartered in the Philippines, IP Aviation Solutions blends European instructional rigor with the rich microclimates and expansive airspace of the archipelago. We train pilots to think like captains from day one.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-surface-container-lowest border border-surface-container">
                  <div className="flex items-center gap-2 text-secondary mb-1">
                    <span className="material-symbols-outlined text-[20px]">visibility</span>
                    <span className="text-xs font-bold uppercase text-primary">Our Vision</span>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    To be Southeast Asia’s foremost flight academy, graduating elite aviators grounded in airmanship.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-surface-container-lowest border border-surface-container">
                  <div className="flex items-center gap-2 text-secondary mb-1">
                    <span className="material-symbols-outlined text-[20px]">target</span>
                    <span className="text-xs font-bold uppercase text-primary">Our Mission</span>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Delivering world-class standards with glass-cockpit fleets and seamless DGCA license conversions.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/campus-life"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-secondary transition-colors"
                >
                  <span>Tour Cadet Campus & Housing</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          TRAINING BASES (Dual Base Visual)
          ========================================== */}
      <section className="w-full py-16 bg-surface-bright border-y border-surface-container" id="locations">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-secondary text-xs font-bold uppercase tracking-widest block mb-1">
                Strategic Aerodromes
              </span>
              <h2 className="font-headline-lg text-3xl sm:text-4xl text-primary font-normal">
                Dual Bases for Real Airline Readiness.
              </h2>
            </div>
            <Link
              href="/routes"
              className="text-xs font-bold text-secondary uppercase tracking-wider flex items-center gap-1 hover:text-primary transition-colors"
            >
              <span>View Archipelago Airspace Map</span>
              <span className="material-symbols-outlined text-[16px]">map</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Base 1 */}
            <div className="p-8 bg-surface-container-lowest rounded-2xl shadow-sm border border-surface-container flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full bg-primary text-white text-[11px] font-bold uppercase tracking-wider">
                    Northern Base
                  </span>
                  <span className="text-xs text-secondary font-mono font-semibold">RPLC</span>
                </div>
                <h3 className="font-headline-sm text-2xl text-primary mb-2">
                  Laoag International Airport
                </h3>
                <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
                  Full commercial international airport giving cadets daily hands-on exposure to air traffic control, radar approaches, and wide-body airline operations.
                </p>
                <div className="grid grid-cols-2 gap-3 p-4 bg-surface-container-low rounded-xl text-xs">
                  <div>
                    <span className="text-[#8c92a4] block">Runway Length</span>
                    <span className="font-semibold text-primary">2,784 m (Concrete)</span>
                  </div>
                  <div>
                    <span className="text-[#8c92a4] block">Approach Aids</span>
                    <span className="font-semibold text-primary">ILS, VOR, RNAV</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Base 2 */}
            <div className="p-8 bg-surface-container-lowest rounded-2xl shadow-sm border border-surface-container flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full bg-secondary text-white text-[11px] font-bold uppercase tracking-wider">
                    Coastal Nursery
                  </span>
                  <span className="text-xs text-secondary font-mono font-semibold">RPUM</span>
                </div>
                <h3 className="font-headline-sm text-2xl text-primary mb-2">
                  Mamburao Coastal Airport
                </h3>
                <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
                  Uncongested seaside airstrip on Mindoro Island. Zero holding delays enable cadets to maximize engine time on circuits and rapid solo milestones.
                </p>
                <div className="grid grid-cols-2 gap-3 p-4 bg-surface-container-low rounded-xl text-xs">
                  <div>
                    <span className="text-[#8c92a4] block">Runway Length</span>
                    <span className="font-semibold text-primary">1,400 m (Asphalt)</span>
                  </div>
                  <div>
                    <span className="text-[#8c92a4] block">Flying Weather</span>
                    <span className="font-semibold text-primary">320+ Clear Days</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          PROGRAMMES (Simplified 3+1 Layout)
          ========================================== */}
      <section className="w-full py-20 lg:py-28 bg-surface" id="programmes">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-secondary text-xs font-bold uppercase tracking-widest block mb-1">
                Flight Syllabi
              </span>
              <h2 className="font-headline-lg text-3xl sm:text-4xl text-primary font-normal">
                Curricula Engineered for Airlines.
              </h2>
            </div>
            {/* Tab buttons */}
            <div className="flex items-center gap-1.5 p-1 bg-surface-container rounded-full text-xs font-semibold">
              <button
                type="button"
                onClick={() => setProgrammeTab("core")}
                className={`px-5 py-2 rounded-full transition-all ${
                  programmeTab === "core"
                    ? "bg-primary text-white shadow-sm"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                Core Licences
              </button>
              <button
                type="button"
                onClick={() => setProgrammeTab("advanced")}
                className={`px-5 py-2 rounded-full transition-all ${
                  programmeTab === "advanced"
                    ? "bg-primary text-white shadow-sm"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                Advanced & Simulators
              </button>
            </div>
          </div>

          {/* Core Licences */}
          {programmeTab === "core" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
              {/* CPL */}
              <div className="p-6 bg-surface-container-lowest rounded-2xl border-2 border-secondary/40 shadow-md flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-secondary text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider">
                  Most Popular
                </div>
                <div>
                  <span className="text-secondary text-xs font-bold uppercase">Airline Track</span>
                  <h3 className="font-headline-sm text-xl text-primary mt-1 mb-2">
                    Commercial Pilot (CPL + IR)
                  </h3>
                  <p className="text-xs text-on-surface-variant mb-6 leading-relaxed">
                    200-hour comprehensive syllabus qualifying you as a First Officer with Instrument and Multi-Engine ratings.
                  </p>
                  <div className="space-y-2 py-3 border-y border-surface-container text-xs">
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">Flight Hours:</span>
                      <span className="font-bold text-primary">200 Hours</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">Duration:</span>
                      <span className="font-bold text-primary">10–12 Months</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">Cockpit:</span>
                      <span className="font-bold text-primary">Garmin G1000 Glass</span>
                    </div>
                  </div>
                </div>
                <div className="pt-6">
                  <Link
                    href="/admissions"
                    className="w-full flex items-center justify-center py-3 bg-primary hover:bg-primary-container text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-sm"
                  >
                    View Tuition Breakdown
                  </Link>
                </div>
              </div>

              {/* PPL */}
              <div className="p-6 bg-surface-container-lowest rounded-2xl border border-surface-container shadow-sm flex flex-col justify-between">
                <div>
                  <span className="text-secondary text-xs font-bold uppercase">Foundation</span>
                  <h3 className="font-headline-sm text-xl text-primary mt-1 mb-2">
                    Private Pilot License (PPL)
                  </h3>
                  <p className="text-xs text-on-surface-variant mb-6 leading-relaxed">
                    The essential bedrock of airmanship. Basic aerodynamics, navigation, radio procedures, and your historic first solo flight.
                  </p>
                  <div className="space-y-2 py-3 border-y border-surface-container text-xs">
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">Flight Hours:</span>
                      <span className="font-bold text-primary">45 Hours</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">Duration:</span>
                      <span className="font-bold text-primary">2–3 Months</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">Prerequisite:</span>
                      <span className="font-bold text-primary">17+ Years Old</span>
                    </div>
                  </div>
                </div>
                <div className="pt-6">
                  <Link
                    href="/admissions"
                    className="w-full flex items-center justify-center py-3 bg-surface-container hover:bg-surface-container-high text-primary text-xs font-bold uppercase tracking-wider rounded-xl transition-all"
                  >
                    Configure PPL Course
                  </Link>
                </div>
              </div>

              {/* DGCA Fasttrack */}
              <div className="p-6 bg-surface-container-lowest rounded-2xl border border-surface-container shadow-sm flex flex-col justify-between">
                <div>
                  <span className="text-secondary text-xs font-bold uppercase">India Cadets</span>
                  <h3 className="font-headline-sm text-xl text-primary mt-1 mb-2">
                    DGCA Conversion Pathway
                  </h3>
                  <p className="text-xs text-on-surface-variant mb-6 leading-relaxed">
                    Designed specifically for Indian cadets with DGCA cross-country sortie requirements, night flying, and bilateral conversion liaison.
                  </p>
                  <div className="space-y-2 py-3 border-y border-surface-container text-xs">
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">Flight Hours:</span>
                      <span className="font-bold text-primary">200 Hours</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">DGCA Cross-Country:</span>
                      <span className="font-bold text-primary">Pre-Approved</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">Liaison Support:</span>
                      <span className="font-bold text-primary">Delhi Office</span>
                    </div>
                  </div>
                </div>
                <div className="pt-6">
                  <Link
                    href="/admissions"
                    className="w-full flex items-center justify-center py-3 bg-surface-container hover:bg-surface-container-high text-primary text-xs font-bold uppercase tracking-wider rounded-xl transition-all"
                  >
                    View DGCA Details
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Advanced Licences */}
          {programmeTab === "advanced" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
              <div className="p-6 bg-surface-container-lowest rounded-2xl border border-surface-container shadow-sm">
                <span className="text-secondary text-xs font-bold uppercase">Twin Engine</span>
                <h3 className="font-headline-sm text-xl text-primary mt-1 mb-2">
                  Multi-Engine Rating (MER)
                </h3>
                <p className="text-xs text-on-surface-variant mb-4 leading-relaxed">
                  Master asymmetric thrust, engine-out emergency procedures, and complex systems on Piper Seneca twin-engine aircraft.
                </p>
                <div className="text-xs text-primary font-semibold mb-6">
                  Duration: 3–4 Weeks • 15–20 Flight Hours
                </div>
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 text-xs font-bold text-secondary uppercase tracking-wider hover:text-primary"
                >
                  <span>Enquire for MER Course</span>
                  <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                </Link>
              </div>

              <div className="p-6 bg-surface-container-lowest rounded-2xl border border-surface-container shadow-sm">
                <span className="text-secondary text-xs font-bold uppercase">Instructor Path</span>
                <h3 className="font-headline-sm text-xl text-primary mt-1 mb-2">
                  Certified Flight Instructor (CFI / CFII)
                </h3>
                <p className="text-xs text-on-surface-variant mb-4 leading-relaxed">
                  Fast-track hour building with cadet instructor appointment opportunities directly within the IP Aviation Academy.
                </p>
                <div className="text-xs text-primary font-semibold mb-6">
                  Full Pedagogy & Threat-and-Error Management Training
                </div>
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 text-xs font-bold text-secondary uppercase tracking-wider hover:text-primary"
                >
                  <span>Enquire for CFI Rating</span>
                  <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ==========================================
          CAMPUS & HOUSING TEASER
          ========================================== */}
      <section className="w-full py-16 bg-surface-bright border-y border-surface-container">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span className="text-secondary text-xs font-bold uppercase tracking-widest">
                Cadet Sanctuary
              </span>
              <h2 className="font-headline-lg text-3xl sm:text-4xl text-primary font-normal">
                Rest, Nutrition & Focus in Tropical Comfort.
              </h2>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Aviation demands deep mental clarity. Our dedicated student accommodation offers air-conditioned private and shared suites, chef-prepared dining halls, quiet study library, and beachside wellness centers.
              </p>
              <div className="pt-2">
                <Link
                  href="/campus-life"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary hover:bg-primary-container text-white text-xs font-bold uppercase tracking-wider transition-all shadow-sm"
                >
                  <span>View Suites & Campus Facilities</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden shadow-sm aspect-square">
                <img
                  alt="Cadet residence bedroom"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAz65thYC3HnnOlLCLEoRQ4O8idT_S1aLeeUbUsvLwEWQvFSu-gejSchu7gmuY_eVdQxg"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-sm aspect-square">
                <img
                  alt="Cadet dining and pool recreation"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDensEGGkZAmAui0NzBK2qFAKiI-c5APP4raW0uyAZN5gwhLdiItxlDMpdqxaecP6a8ZG"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          STREAMLINED ADMISSIONS CTA / APPLICATION FORM
          ========================================== */}
      <section className="w-full py-14 sm:py-20 lg:py-24 bg-surface" id="contact">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-surface-container-lowest p-5 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-lg border border-surface-container">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-secondary text-xs font-bold uppercase tracking-widest block mb-1">
                Direct Cadet Intake
              </span>
              <h2 className="font-headline-lg text-3xl sm:text-4xl text-primary font-normal">
                Apply for 2025–2026 Batches
              </h2>
              <p className="text-xs sm:text-sm text-on-surface-variant mt-2">
                Begin your initial cadet evaluation. An authorized Flight Operations desk representative will review your qualifications within 24 hours.
              </p>
            </div>

            {formSubmitted ? (
              <div className="p-8 bg-secondary-container/40 rounded-2xl border border-secondary/30 text-center animate-fadeIn">
                <span className="material-symbols-outlined text-secondary text-4xl mb-2">
                  check_circle
                </span>
                <h3 className="font-headline-sm text-2xl text-primary mb-1">
                  Application Dossier Received
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant max-w-md mx-auto">
                  Thank you. Your preliminary evaluation file has been dispatched to the Admissions Board. A flight advisor will contact you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleQuickSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-primary uppercase mb-1">
                      Full Legal Name
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-4 py-3 rounded-xl bg-surface-container-low border border-surface-container font-body-sm text-sm text-primary focus:outline-none focus:ring-1 focus:ring-secondary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-primary uppercase mb-1">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="cadet@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-surface-container-low border border-surface-container font-body-sm text-sm text-primary focus:outline-none focus:ring-1 focus:ring-secondary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-primary uppercase mb-1">
                      Phone Number (WhatsApp)
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl bg-surface-container-low border border-surface-container font-body-sm text-sm text-primary focus:outline-none focus:ring-1 focus:ring-secondary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-primary uppercase mb-1">
                      Target Course Track
                    </label>
                    <select className="w-full px-4 py-3 rounded-xl bg-surface-container-low border border-surface-container font-body-sm text-sm text-primary focus:outline-none focus:ring-1 focus:ring-secondary">
                      <option>Commercial Pilot (CPL + IR) - Airline Track</option>
                      <option>Private Pilot License (PPL)</option>
                      <option>DGCA India Conversion Track</option>
                      <option>Flight Instructor (CFI/CFII)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-primary hover:bg-primary-container text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-lg"
                  >
                    Submit Preliminary Cadet Evaluation
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
