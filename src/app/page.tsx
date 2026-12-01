"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

const TYPEWRITER_PHRASES = [
  "More hours in the sky.",
  "Faster to the flight deck.",
  "Built for airline command.",
];

const DARK_HIGHLIGHTS = [
  {
    id: "alumni",
    tag: "01 / GLOBAL REACH",
    stat: "2,000+",
    title: "Alumni in Cockpits",
    desc: "Graduated commercial & private pilots flying with major airlines across Asia and the Gulf.",
  },
  {
    id: "laoag",
    tag: "02 / NORTHERN BASE",
    stat: "2,784 m",
    title: "Laoag Int'l (RPLC)",
    desc: "Full commercial ILS runway with Class D radar ATC for real airline-environment instrument training.",
  },
  {
    id: "mamburao",
    tag: "03 / COASTAL BASE",
    stat: "320+ Days",
    title: "Mamburao (RPUM)",
    desc: "Uncongested seaside strip with zero holding delays—100% of engine time dedicated to flying.",
  },
  {
    id: "velocity",
    tag: "04 / ACCREDITATION",
    stat: "98% Pass",
    title: "CAAP & DGCA Aligned",
    desc: "ATO #120-21 certified fast-track 9–12 month CPL + IR syllabus with Delhi conversion liaison.",
  },
];

const JOURNEY_STEPS = [
  {
    step: "STEP 01",
    title: "Ground School & Evaluation.",
    duration: "Months 1–2 • Manila / Laoag",
    badge: "No prior hours required.",
    summary:
      "Clear your CAAP Class 1 aeromedical, complete navigation & meteorology theory, and train on ALSIM glass-cockpit simulators before your first engine start.",
    bullets: [
      "10+2 Physics & Maths verification & visa onboarding",
      "Garmin G1000 procedural cockpit drills",
      "Pre-flight weather & air law mastery",
    ],
  },
  {
    step: "STEP 02",
    title: "Coastal Solo & Cross-Country.",
    duration: "Months 3–7 • Mamburao (RPUM)",
    badge: "Zero runway holding delays.",
    summary:
      "Transition to our uncongested Mindoro coastal strip for rapid circuit repetitions, historic first solo flight, and scenic 285 NM archipelago cross-country hops.",
    bullets: [
      "45+ PPL foundation hours & solo checkride",
      "Night flying & inter-island VFR pilotage",
      "Dedicated 1:4 instructor-to-cadet mentorship",
    ],
  },
  {
    step: "STEP 03",
    title: "Instrument Rating & Airline Prep.",
    duration: "Months 8–12 • Laoag Int'l (RPLC)",
    badge: "200-Hour CPL + ME + IR.",
    summary:
      "Return to Laoag International Airport to master precision ILS approaches alongside commercial airliners, multi-engine Piper Seneca training, and DGCA conversion.",
    bullets: [
      "ILS, VOR/DME & RNAV radar sequencing",
      "Multi-Engine Rating (asymmetric thrust drills)",
      "Airline simulator screening & Delhi DGCA filing",
    ],
  },
];

export default function HomePage() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const [activeCard, setActiveCard] = useState("alumni");
  const [activeStep, setActiveStep] = useState(0);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Smooth typewriter effect for hero italic phrase
  useEffect(() => {
    const currentPhrase = TYPEWRITER_PHRASES[phraseIdx];
    const speed = isDeleting ? 35 : 65;

    const timer = setTimeout(() => {
      if (!isDeleting && typedText.length < currentPhrase.length) {
        setTypedText(currentPhrase.slice(0, typedText.length + 1));
      } else if (!isDeleting && typedText.length === currentPhrase.length) {
        setTimeout(() => setIsDeleting(true), 1800);
      } else if (isDeleting && typedText.length > 0) {
        setTypedText(currentPhrase.slice(0, typedText.length - 1));
      } else if (isDeleting && typedText.length === 0) {
        setIsDeleting(false);
        setPhraseIdx((prev) => (prev + 1) % TYPEWRITER_PHRASES.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, phraseIdx]);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="flex flex-col w-full bg-[#f7f4ed] text-[#090909]">
      {/* ==========================================
          01. ASYMMETRIC TACTILE HERO (Handysolver Feel)
          ========================================== */}
      <section className="w-full pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Editorial Headline + Typewriter + Pill Tags + Tactile CTA */}
            <div className="lg:col-span-6 flex flex-col items-start">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#eee8dd] border border-[#d8d4ca] text-[11px] font-bold tracking-wider uppercase text-[#020e25] mb-6">
                <span className="w-2 h-2 rounded-full bg-[#e4a83b] animate-pulse"></span>
                CAAP ATO No. 120-21 • Philippines
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.035em] leading-[1.08] text-[#020e25] mb-4">
                Flight training, untangled.
                <span className="block mt-1 font-headline-lg italic font-normal text-[#b98222] tracking-normal min-h-[1.25em]">
                  {typedText}
                  <span className="inline-block w-[2px] h-[0.9em] bg-[#b98222] ml-1 align-middle animate-cursor"></span>
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#62615d] leading-relaxed max-w-xl mb-6">
                Skip congested airspace and outdated gauges. Train on Garmin G1000 glass cockpits across dual coastal-to-ILS Philippine runways with Swiss instructional precision.
              </p>

              {/* 3 Crisp Pill Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#d8d4ca] text-xs font-semibold text-[#020e25] shadow-2xs">
                  Dual Coastal Bases
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#d8d4ca] text-xs font-semibold text-[#020e25] shadow-2xs">
                  Garmin G1000 Fleet
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#d8d4ca] text-xs font-semibold text-[#020e25] shadow-2xs">
                  DGCA & ICAO Aligned
                </span>
              </div>

              {/* Primary Tactile CTA + Microcopy */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 w-full sm:w-auto">
                <Link
                  href="/admissions"
                  className="inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-full bg-[#020e25] text-white text-sm font-bold tracking-wide border border-[#020e25] tactile-shadow group"
                >
                  <span>Calculate Your Tuition</span>
                  <span className="material-symbols-outlined text-[18px] text-[#e4a83b] transition-transform duration-300 group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </Link>
                <span className="text-xs text-[#62615d] font-medium">
                  9–12 month CPL+IR track. Zero holding delays.
                </span>
              </div>
            </div>

            {/* Right Column: Tactile Visual Showcase with Tilted Sticky Note */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl bg-[#e4e8f0] border border-[#d8d4ca] p-3 sm:p-4 tactile-card">
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#020e25]/10">
                  <img
                    alt="IP Aviation Cessna over Philippine tropical islands"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBaNEegGlwXC9glsuhmxozibjXEC3cz7D8Z0eGDTpAEfelOxns-yEoHyYAfkCzuk543DM0nkjmlMRxZ2i0Kak3JkCBH6GCT51OjBG7CTUiiqzNI24_6t4tYH32S_5Q86bUS2bQ39AdIlJN6xsh9lnD-Qp8YAQdSV_3bZ4ogL_KBKByszSsXYlbWqLFTH5n3RODL9hap-GjPYIJth5-6pzYeVMuKzqJ0SLFluCq0alI"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020e25]/60 via-transparent to-transparent pointer-events-none"></div>

                  {/* Bottom-right action pill inside card */}
                  <Link
                    href="#highlights"
                    className="absolute bottom-4 right-4 px-4 py-2 rounded-full bg-[#f7f4ed] text-[#020e25] text-xs font-bold border border-[#020e25] shadow-[2px_3px_0_#020e25] hover:bg-[#e4a83b] transition-colors flex items-center gap-1.5"
                  >
                    <span>Explore bases</span>
                    <span className="material-symbols-outlined text-[15px]">arrow_downward</span>
                  </Link>
                </div>

                {/* Tilted Sticky-Note Callout */}
                <div className="hidden sm:block absolute -top-4 -left-3 bg-[#f9ea78] text-[#090909] px-4 py-2.5 rounded-lg border border-[#090909] shadow-[3px_4px_0_#090909] -rotate-3 font-headline-sm italic text-base font-medium">
                  ready for first solo? we get it.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          02. FULL-BLEED DARK BREAK: BASES & METRICS
          ========================================== */}
      <section id="highlights" className="w-full bg-[#090e1a] text-[#fffaf3] py-16 sm:py-20 border-y border-[#020e25]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[#e4a83b] text-xs font-bold uppercase tracking-widest block mb-2">
                Real Bases. Real Flight Hours.
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.03em] leading-[1.08] text-white">
                Built for{" "}
                <span className="font-headline-lg italic font-normal text-[#e4a83b]">
                  useful outcomes.
                </span>
              </h2>
            </div>
            <Link
              href="/routes"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e4a83b] hover:text-white transition-colors"
            >
              <span>Inspect Airspace Map</span>
              <span className="material-symbols-outlined text-[16px]">north_east</span>
            </Link>
          </div>

          {/* Interactive Cards: Active card tilts -0.5deg with Gold bg + Cream hard shadow */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DARK_HIGHLIGHTS.map((item) => {
              const isSelected = activeCard === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveCard(item.id)}
                  className={`text-left p-6 rounded-xl transition-all duration-300 flex flex-col justify-between min-h-[210px] cursor-pointer ${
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
          03. GOLD MARQUEE VALUE STRIP
          ========================================== */}
      <div className="w-full bg-[#e4a83b] text-[#020e25] py-3.5 border-b border-[#020e25] overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 text-xs sm:text-sm font-bold uppercase tracking-wider whitespace-nowrap">
          <span>320+ Clear Flying Days</span>
          <span>✳</span>
          <span>CAAP ATO #120-21</span>
          <span>✳</span>
          <span>Dual Runways: Laoag &amp; Mamburao</span>
          <span>✳</span>
          <span>Garmin G1000 Glass Cockpits</span>
          <span>✳</span>
          <span>DGCA India Conversion Aligned</span>
          <span>✳</span>
          <span>320+ Clear Flying Days</span>
          <span>✳</span>
          <span>CAAP ATO #120-21</span>
          <span>✳</span>
          <span>Dual Runways: Laoag &amp; Mamburao</span>
          <span>✳</span>
          <span>Garmin G1000 Glass Cockpits</span>
          <span>✳</span>
          <span>DGCA India Conversion Aligned</span>
          <span>✳</span>
        </div>
      </div>

      {/* ==========================================
          04. 3-TONE TACTILE PROGRAMME CARDS
          ========================================== */}
      <section id="programmes" className="w-full py-16 sm:py-24 bg-[#f7f4ed]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#b98222] block mb-2">
                What You Master
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.03em] leading-[1.08] text-[#020e25]">
                Curricula engineered for{" "}
                <span className="font-headline-lg italic font-normal text-[#b98222]">
                  modern cockpits.
                </span>
              </h2>
            </div>
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#020e25] text-xs font-bold text-[#020e25] shadow-[3px_4px_0_#020e25] hover:bg-[#eee8dd] transition-colors self-start md:self-auto"
            >
              <span>Compare All Fees</span>
              <span className="material-symbols-outlined text-[15px]">north_east</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 01: Soft Sky Lavender */}
            <div className="p-7 rounded-2xl bg-[#e4e2f5] border border-[#090909]/15 tactile-card flex flex-col justify-between min-h-[380px]">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#020e25]/70">
                    01 / Foundation
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/80 text-[11px] font-bold text-[#020e25] border border-[#090909]/10">
                    45 Hours • 2–3 Mos
                  </span>
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-[#020e25] mb-3">
                  Private Pilot Licence (PPL)
                </h3>
                <p className="text-sm text-[#3c3b46] leading-relaxed mb-6">
                  The essential bedrock of airmanship. Master aerodynamics, radio telephony, visual navigation, and complete your historic first solo flight at Mamburao.
                </p>
              </div>
              <div className="pt-4 border-t border-[#090909]/10 flex items-center justify-between">
                <span className="text-xs font-bold text-[#020e25]">From $17,800 USD</span>
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#020e25] hover:underline"
                >
                  <span>Configure</span>
                  <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                </Link>
              </div>
            </div>

            {/* Card 02: Warm Peach / Sand */}
            <div className="p-7 rounded-2xl bg-[#fbe2c4] border border-[#090909]/15 tactile-card flex flex-col justify-between min-h-[380px]">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#020e25]/70">
                    02 / Airline Track
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#020e25] text-white text-[11px] font-bold">
                    Most Popular • 200h
                  </span>
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-[#020e25] mb-3">
                  Commercial Pilot (CPL + ME + IR)
                </h3>
                <p className="text-sm text-[#4a3a28] leading-relaxed mb-6">
                  Zero-to-airline 200-hour syllabus with Garmin G1000 glass cockpits, Piper Seneca Multi-Engine rating, and full ILS instrument approaches at Laoag.
                </p>
              </div>
              <div className="pt-4 border-t border-[#090909]/10 flex items-center justify-between">
                <span className="text-xs font-bold text-[#020e25]">10–12 Months</span>
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#020e25] hover:underline"
                >
                  <span>Estimate Tuition</span>
                  <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                </Link>
              </div>
            </div>

            {/* Card 03: High-Contrast Dark Card */}
            <div className="p-7 rounded-2xl bg-[#090e1a] text-white border border-[#090909] tactile-card flex flex-col justify-between min-h-[380px]">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#e4a83b]">
                    03 / India Pathway
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 text-[11px] font-bold text-[#e4a83b] border border-[#e4a83b]/30">
                    DGCA Aligned
                  </span>
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-white mb-3">
                  DGCA Reciprocal Track &amp; CFI
                </h3>
                <p className="text-sm text-[#a5aab8] leading-relaxed mb-6">
                  Pre-approved DGCA cross-country sorties, night flying logs, and dedicated New Delhi liaison desk for seamless Indian licence conversion.
                </p>
              </div>
              <div className="pt-4 border-t border-white/15 flex items-center justify-between">
                <span className="text-xs font-bold text-[#e4a83b]">Delhi Liaison Support</span>
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-1 text-xs font-bold text-white hover:text-[#e4a83b] transition-colors"
                >
                  <span>View Track</span>
                  <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          05. INTERACTIVE 3-STEP CADET JOURNEY
          ========================================== */}
      <section className="w-full py-16 sm:py-20 bg-[#eee8dd]/70 border-y border-[#d8d4ca]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#b98222] block mb-2">
              Your Flight Continuum
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#020e25]">
              Clear milestones.{" "}
              <span className="font-headline-lg italic font-normal text-[#b98222]">
                A lot of forward.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Vertical Stepper */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {JOURNEY_STEPS.map((item, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`text-left p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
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
                      {item.step} • {item.duration}
                    </span>
                    <div className="text-lg font-bold tracking-tight">{item.title}</div>
                  </button>
                );
              })}
            </div>

            {/* Right Active Step Detail Card */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#d8d4ca] tactile-card relative">
              <div className="inline-block bg-[#020e25] text-[#e4a83b] px-3.5 py-1.5 rounded-lg text-xs font-bold -rotate-1 mb-5 shadow-[2px_3px_0_#e4a83b]">
                {JOURNEY_STEPS[activeStep].badge}
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-[#020e25] tracking-tight mb-3">
                {JOURNEY_STEPS[activeStep].title}
              </h3>
              <p className="text-sm sm:text-base text-[#62615d] leading-relaxed mb-6">
                {JOURNEY_STEPS[activeStep].summary}
              </p>

              <div className="space-y-3 pt-4 border-t border-[#eee8dd]">
                {JOURNEY_STEPS[activeStep].bullets.map((b) => (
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
          06. CAMPUS LIFE & HOUSING PREVIEW
          ========================================== */}
      <section className="w-full py-16 sm:py-20 bg-[#f7f4ed]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#b98222]">
                Cadet Sanctuary
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#020e25]">
                Rest, nutrition &amp; focus in{" "}
                <span className="font-headline-lg italic font-normal text-[#b98222]">
                  tropical calm.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#62615d] leading-relaxed">
                Aviation demands deep mental clarity. Our on-campus student residences offer air-conditioned acoustic suites, 3× daily chef-prepared meals, study briefing rooms, and coastal wellness facilities.
              </p>
              <div className="pt-2">
                <Link
                  href="/campus-life"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white text-[#020e25] border border-[#020e25] text-xs font-bold uppercase tracking-wider tactile-shadow"
                >
                  <span>Tour Suites &amp; Campus</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden border border-[#d8d4ca] tactile-card aspect-square">
                <img
                  alt="Cadet residence bedroom"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAz65thYC3HnnOlLCLEoRQ4O8idT_S1aLeeUbUsvLwEWQvFSu-gejSchu7gmuY_eVdQxg"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-[#d8d4ca] tactile-card aspect-square">
                <img
                  alt="Cadet study desk and officer bedroom suite"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDensEGGkZAmAui0NzBK2qFAKiI-c5APP4raW0uyAZN5gwhLdiItxlDMpdqxaecP6a8ZG"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          07. CLOSING WARM-PEACH CTA + EVALUATION FORM
          ========================================== */}
      <section className="w-full py-16 sm:py-20 bg-[#fbe2c4] border-t border-[#020e25]/15" id="contact">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#f7f4ed] p-6 sm:p-10 lg:p-12 rounded-3xl border border-[#020e25] shadow-[6px_8px_0_#020e25]">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#b98222] block mb-1">
                2025–2026 Cadet Intake
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#020e25]">
                Ready to start your{" "}
                <span className="font-headline-lg italic font-normal text-[#b98222]">
                  flight log?
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-[#62615d] mt-2">
                Submit your preliminary details. Our Flight Operations Admissions Board will respond within 24 hours.
              </p>
            </div>

            {formSubmitted ? (
              <div className="p-8 bg-[#e4a83b]/20 rounded-2xl border border-[#020e25] text-center animate-fadeIn">
                <span className="material-symbols-outlined text-[#020e25] text-4xl mb-2">
                  check_circle
                </span>
                <h3 className="text-2xl font-bold text-[#020e25] mb-1">
                  Application Dossier Received
                </h3>
                <p className="text-xs sm:text-sm text-[#62615d] max-w-md mx-auto">
                  Thank you. Your preliminary evaluation file has been dispatched to the Admissions Board.
                </p>
              </div>
            ) : (
              <form onSubmit={handleQuickSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#020e25] uppercase mb-1">
                      Full Legal Name
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#d8d4ca] text-sm text-[#020e25] focus:outline-none focus:border-[#020e25]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#020e25] uppercase mb-1">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="cadet@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#d8d4ca] text-sm text-[#020e25] focus:outline-none focus:border-[#020e25]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#020e25] uppercase mb-1">
                      Phone Number (WhatsApp)
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#d8d4ca] text-sm text-[#020e25] focus:outline-none focus:border-[#020e25]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#020e25] uppercase mb-1">
                      Target Course Track
                    </label>
                    <select className="w-full px-4 py-3 rounded-xl bg-white border border-[#d8d4ca] text-sm text-[#020e25] focus:outline-none focus:border-[#020e25]">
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
                    className="w-full py-4 rounded-full bg-[#e4a83b] text-[#020e25] border border-[#020e25] text-xs font-bold uppercase tracking-wider tactile-shadow cursor-pointer"
                  >
                    Submit Preliminary Cadet Evaluation ↗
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
