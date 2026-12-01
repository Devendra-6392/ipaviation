"use client";

import React, { useState } from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";

const CAMPUS_METRICS = [
  {
    id: "housing",
    tag: "01 / ACCOMMODATION",
    stat: "100%",
    title: "Air-Conditioned Rooms",
    desc: "Guaranteed on-campus residential suites and twin-share cadet rooms minutes from the flight line.",
  },
  {
    id: "dining",
    tag: "02 / NUTRITION",
    stat: "3× Daily",
    title: "Chef-Prepared Dining",
    desc: "Balanced international & Indian vegetarian/non-veg meals fueling high-focus flight and ground days.",
  },
  {
    id: "terrace",
    tag: "03 / COASTAL CALM",
    stat: "Ocean-View",
    title: "Lounge & Terrace",
    desc: "Open-air sea-breeze lounge area and ocean-view terrace for post-sortie debriefs and recovery.",
  },
  {
    id: "connectivity",
    tag: "04 / BRIEFING TECH",
    stat: "250 Mbps",
    title: "Starlink & Simulators",
    desc: "High-speed connectivity across study rooms, ground classes, and Cessna / Redbird simulator bays.",
  },
];

const GALLERY_ITEMS = [
  {
    id: "suites",
    category: "suites",
    tag: "01 / STUDENT ROOMS",
    badge: "Air-Conditioned Suites",
    title: "Officer Residential Suites & Twin Dorms",
    desc: "Minimalist, quiet sleeping quarters with acoustic insulation, dedicated study desks, and daily housekeeping.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDensEGGkZAmAui0NzBK2qFAKiI-c5APP4raW0uyAZN5gwhLdiItxlDMpdqxaecP6a8ZGdhumlU-CANBka1eAFHmsBXqAS2PN6uKcXbmipR_q3yvQxWnxlTo3YCjlEcYALKl4SbpPO1mBeu0jh-yMoP0oY71TFoCpZiwA1jxWhJusDB4Q3BmhKNvVG62Cb9mzz8baEJGSGF-V4DaLdo1LOLzJVv6i7XCm8mmOHvDhQ",
    surface: "bg-[#e4e2f5] text-[#020e25]",
    descColor: "text-[#3c3b46]",
  },
  {
    id: "recreation",
    category: "recreation",
    tag: "02 / OCEAN-VIEW TERRACE",
    badge: "Coastal Wellness",
    title: "Seaside Pool, Lounge & Terrace",
    desc: "Relax after flight hours at the coastal recreation pool, open lounge area, and fitness center.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAz65thYC3HnnOlLCLEoRQ4O8idT_S1aLeeUbUsvLwEWQvFSu-gejSchu7gmuY_eVdQxgI1p29w_qQ2J7zL9_hE4k2Z2cR1v7Y2l3bM5k1g3Y8s5q4h6b7Z9o1e4t3r2w1a9p8s7d6f5g4h3j2k1l0m",
    fallbackImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAz65thYC3HnnOlLCLEoRQ4O8idT_S1aLeeUbUsvLwEWQvFSu-gejSchu7gmuY_eVdQxg",
    surface: "bg-[#fbe2c4] text-[#020e25]",
    descColor: "text-[#4a3a28]",
  },
  {
    id: "dining",
    category: "dining",
    tag: "03 / DINING HALL",
    badge: "3 Daily Meals",
    title: "Aviators Bistro & Nutritional Mess",
    desc: "Bright architectural dining space serving Indian, Filipino, and continental menus tailored for cadets.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC6M_tP1lb1QE4M8ypDJ_m8hcvZ1dowHAicAdc8vNmGhNnJFq-aZ6s6pafostkHnzPcyvx5BKrjsYMHaXNIsJfvQzijQGBSP0i76WD91yL5pIRCx_ycUZkDcGliQw6Wqk2tZAOUcEMyp92P9vl96Lz72Fh1iXWeLwBZEQd6ZgeLDnJj1oZUTvhpKJAABMDa-cSLrgI7AbaPK84XDIaKm-l9ARLhpeF1uSwE9tF83qc",
    surface: "bg-[#090e1a] text-white",
    descColor: "text-[#a5aab8]",
  },
  {
    id: "study",
    category: "study",
    tag: "04 / GROUND & BRIEFING",
    badge: "24/7 Access",
    title: "Ground Class & Flight Planning Library",
    desc: "Charting tables, Jeppesen airways charts, METAR/TAF displays, and Cessna/Redbird simulator briefing rooms.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB4jrAN7C0eTBGhPaWMvTIYLaoKC8gCHQ7_CMjzA-v462qypnjqseb2KDEXpYu75ZaxDz2BkmZzWE0AW20GfpkgM9dlshYdI-NOL-hxTligtgNU_2lGxb9exqltRsQAqGQHbNH7B2sLUhzVWLKKe45nRCw5Ndkhffu-2hIqYNDbvK6SMGnq6KUjW6MpwWGmGF0kFAtNzL7F1DlJBYbJOw3aCsGdEduPwI_6G1pBdmE",
    surface: "bg-white text-[#020e25]",
    descColor: "text-[#62615d]",
  },
];

const SUITE_HOTSPOTS = [
  {
    id: "desk",
    step: "SPEC 01",
    title: "Ergonomic Flight Planning Workstation",
    badge: "MIL-STD-1472G Certified",
    desc: "Broad solid-oak drafting tables capable of holding 1:500,000 WAC and sectional charts simultaneously, with dual 100W USB-C charging ports for iPad EFBs.",
    bullets: [
      "Dual-device EFB fast charging & headset dock",
      "Anti-glare warm task lighting for night chart study",
    ],
  },
  {
    id: "glass",
    step: "SPEC 02",
    title: "Acoustic Soundproofing Glass Barrier",
    badge: "Rw 42dB Attenuation",
    desc: "Multi-layer laminated acoustic glazing ensures engine run-ups and ground service vehicles never disrupt essential cadet rest cycles.",
    bullets: [
      "Blackout thermal drapes for post-night-flying sleep",
      "Natural tropical daylight with UV heat rejection",
    ],
  },
  {
    id: "locker",
    step: "SPEC 03",
    title: "Aviation Uniform & Flight Bag Locker",
    badge: "Biometric RFID Access",
    desc: "Ventilated full-height storage engineered for pilot epaulet shirts, high-visibility vests, Bose/David Clark headsets, and navigation cases.",
    bullets: [
      "Dedicated dehumidified headset compartment",
      "Personal secure vault for passports & logbooks",
    ],
  },
  {
    id: "ac",
    step: "SPEC 04",
    title: "Ultra-Quiet Inverter Climate Control",
    badge: "19dB Ultra-Quiet Run",
    desc: "Commercial variable-refrigerant inverter cooling maintaining a constant 22°C ambient temperature with HEPA PM2.5 air filtration.",
    bullets: [
      "Whisper-quiet sleep mode for early 05:00 dispatches",
      "Continuous fresh-air filtration across all rooms",
    ],
  },
];

export default function CampusLifePage() {
  const [activeMetric, setActiveMetric] = useState("housing");
  const [category, setCategory] = useState("all");
  const [activeHotspot, setActiveHotspot] = useState(0);

  const visibleGallery =
    category === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  return (
    <div className="flex flex-col w-full bg-[#f7f4ed] text-[#090909]">
      {/* ==========================================
          01. ASYMMETRIC TACTILE HERO
          ========================================== */}
      <section className="w-full pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col items-start">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#eee8dd] border border-[#d8d4ca] text-[11px] font-bold tracking-wider uppercase text-[#020e25] mb-6">
                <span className="w-2 h-2 rounded-full bg-[#e4a83b] animate-pulse"></span>
                Residential Sanctuary • Laoag &amp; Mamburao
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold tracking-[-0.035em] leading-[1.08] text-[#020e25] mb-4">
                Living &amp; thriving
                <span className="block mt-1 font-headline-lg italic font-normal text-[#b98222] tracking-normal">
                  above the horizon.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#62615d] leading-relaxed max-w-xl mb-6">
                Air-conditioned cadet suites, ocean-view terraces, chef-prepared dining, and dedicated ground &amp; simulator briefing rooms built for deep aeronautical focus.
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#d8d4ca] text-xs font-semibold text-[#020e25]">
                  Air-Conditioned Rooms
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#d8d4ca] text-xs font-semibold text-[#020e25]">
                  Indian &amp; Int&apos;l Dining
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#d8d4ca] text-xs font-semibold text-[#020e25]">
                  Ocean-View Terrace
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 w-full sm:w-auto">
                <Link
                  href="#gallery"
                  className="inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-full bg-[#020e25] text-white text-sm font-bold tracking-wide border border-[#020e25] tactile-shadow group"
                >
                  <span>Explore Campus Gallery</span>
                  <span className="material-symbols-outlined text-[18px] text-[#e4a83b] transition-transform duration-300 group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </Link>
                <Link
                  href="/admissions"
                  className="text-xs font-bold text-[#020e25] underline underline-offset-4 hover:text-[#b98222] transition-colors"
                >
                  View Residential Fee Packages ↗
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl bg-[#e4e8f0] border border-[#d8d4ca] p-3 sm:p-4 tactile-card">
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#020e25]/10">
                  <img
                    alt="Cadet study desk and officer bedroom suite"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDensEGGkZAmAui0NzBK2qFAKiI-c5APP4raW0uyAZN5gwhLdiItxlDMpdqxaecP6a8ZGdhumlU-CANBka1eAFHmsBXqAS2PN6uKcXbmipR_q3yvQxWnxlTo3YCjlEcYALKl4SbpPO1mBeu0jh-yMoP0oY71TFoCpZiwA1jxWhJusDB4Q3BmhKNvVG62Cb9mzz8baEJGSGF-V4DaLdo1LOLzJVv6i7XCm8mmOHvDhQ"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020e25]/60 via-transparent to-transparent pointer-events-none"></div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Officer Suite • Acoustic Pod
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#e4a83b] text-[#020e25] text-[11px] font-bold">
                      100% On-Campus
                    </span>
                  </div>
                </div>

                <div className="hidden sm:block absolute -top-4 -left-3 bg-[#f9ea78] text-[#090909] px-4 py-2.5 rounded-lg border border-[#090909] shadow-[3px_4px_0_#090909] animate-float-slow font-headline-sm italic text-base font-medium">
                  built for focus &amp; rest.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          02. FULL-BLEED DARK BREAK: CAMPUS METRICS
          ========================================== */}
      <section className="w-full bg-[#090e1a] text-[#fffaf3] py-16 sm:py-20 border-y border-[#020e25]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="text-[#e4a83b] text-xs font-bold uppercase tracking-widest block mb-2">
              Complete Cadet Welfare
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.03em] leading-[1.08] text-white">
              Life at{" "}
              <span className="font-headline-lg italic font-normal text-[#e4a83b]">
                IP Aviation.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CAMPUS_METRICS.map((item) => {
              const isSelected = activeMetric === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveMetric(item.id)}
                  className={`text-left p-6 rounded-xl transition-all duration-300 flex flex-col justify-between min-h-[200px] cursor-pointer ${
                    isSelected
                      ? "bg-[#e4a83b] text-[#090909] -translate-y-1 -rotate-1 shadow-[4px_5px_0_#fffaf3] border border-[#090909]"
                      : "bg-[#151b2b] text-[#fffaf3] border border-white/15 hover:border-[#e4a83b]/50 hover:-translate-y-0.5"
                  }`}
                >
                  <div>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-widest block mb-3 ${
                        isSelected ? "text-[#090909]/80" : "text-[#e4a83b]"
                      }`}
                    >
                      {item.tag}
                    </span>
                    <div className="text-3xl sm:text-4xl font-bold tracking-tight mb-1">
                      {item.stat}
                    </div>
                    <h3 className="text-base font-bold mb-2">{item.title}</h3>
                  </div>
                  <p
                    className={`text-xs leading-relaxed ${
                      isSelected ? "text-[#090909]/85 font-medium" : "text-[#a5aab8]"
                    }`}
                  >
                    {item.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==========================================
          03. GOLD MARQUEE STRIP
          ========================================== */}
      <div className="w-full bg-[#e4a83b] text-[#020e25] py-3.5 border-b border-[#020e25] overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 text-xs sm:text-sm font-bold uppercase tracking-wider whitespace-nowrap">
          <span>Air-Conditioned Student Rooms</span>
          <span>✳</span>
          <span>Ocean-View Terrace &amp; Lounge</span>
          <span>✳</span>
          <span>Ground Training &amp; Briefing Classrooms</span>
          <span>✳</span>
          <span>Cessna &amp; Redbird Simulators</span>
          <span>✳</span>
          <span>3× Daily Nutritional Meals</span>
          <span>✳</span>
          <span>Air-Conditioned Student Rooms</span>
          <span>✳</span>
          <span>Ocean-View Terrace &amp; Lounge</span>
          <span>✳</span>
          <span>Ground Training &amp; Briefing Classrooms</span>
          <span>✳</span>
          <span>Cessna &amp; Redbird Simulators</span>
          <span>✳</span>
        </div>
      </div>

      {/* ==========================================
          04. FILTERABLE TACTILE GALLERY CARDS
          ========================================== */}
      <section id="gallery" className="w-full py-16 sm:py-24 bg-[#f7f4ed]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#b98222] block mb-2">
                Curated Photo Tour
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#020e25]">
                Spaces designed for{" "}
                <span className="font-headline-lg italic font-normal text-[#b98222]">
                  flight readiness.
                </span>
              </h2>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-1.5 bg-[#eee8dd] p-1.5 rounded-2xl border border-[#d8d4ca]">
              {[
                { key: "all", label: "All" },
                { key: "suites", label: "Suites" },
                { key: "dining", label: "Dining" },
                { key: "study", label: "Study & Briefings" },
                { key: "recreation", label: "Recreation" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setCategory(tab.key)}
                  className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    category === tab.key
                      ? "bg-[#020e25] text-white shadow-sm"
                      : "text-[#020e25]/75 hover:text-[#020e25]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleGallery.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 80}>
                <article
                  className={`rounded-2xl border border-[#090909]/15 p-5 sm:p-6 tactile-card flex flex-col justify-between gap-5 h-full ${item.surface}`}
                >
                  <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#090909]/10">
                    <img
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      src={item.fallbackImage || item.image}
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 text-[#020e25] text-[11px] font-bold border border-[#090909]/10">
                      {item.badge}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest opacity-75 block mb-1">
                      {item.tag}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2">
                      {item.title}
                    </h3>
                    <p className={`text-sm leading-relaxed ${item.descColor}`}>{item.desc}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          05. INTERACTIVE OFFICER SUITE SPEC EXPLORER
          ========================================== */}
      <section className="w-full py-16 sm:py-20 bg-[#eee8dd]/70 border-y border-[#d8d4ca]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#b98222] block mb-2">
              Officer Suite Layout (Type Alpha)
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#020e25]">
              Inside your{" "}
              <span className="font-headline-lg italic font-normal text-[#b98222]">
                private quarters.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 flex flex-col gap-3">
              {SUITE_HOTSPOTS.map((spec, idx) => {
                const isActive = activeHotspot === idx;
                return (
                  <button
                    key={spec.id}
                    type="button"
                    onClick={() => setActiveHotspot(idx)}
                    className={`text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-[#020e25] text-white border-[#020e25] shadow-[4px_5px_0_#e4a83b] -translate-y-0.5"
                        : "bg-white text-[#020e25] border-[#d8d4ca] hover:border-[#020e25]/40"
                    }`}
                  >
                    <span
                      className={`text-[10px] font-bold uppercase tracking-widest block mb-1 ${
                        isActive ? "text-[#e4a83b]" : "text-[#62615d]"
                      }`}
                    >
                      {spec.step}
                    </span>
                    <div className="text-base sm:text-lg font-bold tracking-tight">
                      {spec.title}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#d8d4ca] tactile-card">
              <div className="inline-block bg-[#020e25] text-[#e4a83b] px-3.5 py-1.5 rounded-lg text-xs font-bold -rotate-1 mb-4 shadow-[2px_3px_0_#e4a83b]">
                {SUITE_HOTSPOTS[activeHotspot].badge}
              </div>
              <h3 className="text-2xl font-bold text-[#020e25] tracking-tight mb-3">
                {SUITE_HOTSPOTS[activeHotspot].title}
              </h3>
              <p className="text-sm sm:text-base text-[#62615d] leading-relaxed mb-6">
                {SUITE_HOTSPOTS[activeHotspot].desc}
              </p>
              <div className="space-y-2.5 pt-4 border-t border-[#eee8dd]">
                {SUITE_HOTSPOTS[activeHotspot].bullets.map((b) => (
                  <div key={b} className="flex items-center gap-3 text-sm font-medium text-[#020e25]">
                    <span className="w-5 h-5 rounded-full bg-[#e4a83b]/25 text-[#b98222] flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[14px]">check</span>
                    </span>
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          06. CLOSING WARM-PEACH CTA
          ========================================== */}
      <section className="w-full py-16 sm:py-20 bg-[#fbe2c4] border-t border-[#020e25]/15">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#f7f4ed] p-6 sm:p-10 rounded-3xl border border-[#020e25] shadow-[6px_8px_0_#020e25] flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#b98222] block mb-1">
                Ready to Enrol?
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#020e25]">
                Configure your{" "}
                <span className="font-headline-lg italic font-normal text-[#b98222]">
                  housing &amp; tuition package.
                </span>
              </h2>
            </div>
            <Link
              href="/admissions"
              className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#e4a83b] text-[#020e25] border border-[#020e25] text-xs font-bold uppercase tracking-wider tactile-shadow shrink-0"
            >
              <span>Open Tuition Estimator</span>
              <span className="material-symbols-outlined text-[16px]">north_east</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
