"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import ComparisonSlider from "@/components/ComparisonSlider";

const TYPEWRITER_PHRASES = [
  "Your journey to the cockpit begins here.",
  "9–12 months from arrival to CPL.",
  "CAAP Accredited & DGCA Compliant.",
];

const DARK_HIGHLIGHTS = [
  {
    id: "alumni",
    tag: "01 / PROVEN TRACK RECORD",
    stat: "2,000+",
    title: "Graduates Trained",
    desc: "Graduates trained under our experienced leadership, advancing in aviation careers in the Philippines and internationally.",
  },
  {
    id: "laoag",
    tag: "02 / NORTHERN LUZON (RPLI)",
    stat: "2,784 m",
    title: "Laoag Int'l Airport",
    desc: "Long 2,784-metre concrete runway with established ATC services and real-world international airport procedures.",
  },
  {
    id: "mamburao",
    tag: "03 / OCCIDENTAL MINDORO",
    stat: "Ocean-View",
    title: "Mamburao Airport",
    desc: "Less congested coastal runway ideal for circuit practice, cross-country flights, coastal navigation, and visual flying.",
  },
  {
    id: "runways",
    tag: "04 / 3 RUNWAY BASES",
    stat: "9–12 Mos",
    title: "Laoag · Mamburao · Subic Bay",
    desc: "CPL course duration once you land in the Philippines — from arrival and documentation to CAAP certification.",
  },
];

const JOURNEY_STEPS = [
  {
    step: "STAGE 01",
    title: "Month 01 — Laoag Airport Training",
    duration: "Days 1–30 • Laoag (RPLI)",
    badge: "Key Outcome: Cadet cleared for flight training",
    summary:
      "Airport arrival and reception, full administrative clearance, uniform fitting, and ground school induction.",
    bullets: [
      "Day 1 airport arrival, reception & enrolment",
      "Visa, Special Study Permit (SSP), NBI clearance & Student Pilot Licence (SPL)",
      "Uniform fitting, ID issuance, ground school & PPL review begin",
      "Radio-licence processing & Class 1 medical examinations initiated",
    ],
  },
  {
    step: "STAGE 02",
    title: "Month 02–03 — Cross-Country Introduction",
    duration: "Days 30–105 • Laoag (RPLI)",
    badge: "Key Outcome: PPL theoretical & practical completed",
    summary:
      "Complete PPL ground school, simulator orientation, solo/re-solo flights on Cessna 152, and initial Cessna 172 cross-country.",
    bullets: [
      "Finish PPL ground school & pass official school examination",
      "5 hours dedicated simulator + 30 hours Cessna 152 (solo / re-solo)",
      "10 hours Cessna 172 cross-country & PPL theoretical exam",
      "10 hours C152/C172 review & final PPL checkride",
    ],
  },
  {
    step: "STAGE 03",
    title: "Month 04–08 — Mamburao CPL / IR Training",
    duration: "Days 105–225 • Mamburao Airport",
    badge: "Key Outcome: CPL/IR, night & navigation proficiency",
    summary:
      "Transfer to Mamburao Training Airport for intensive CPL/IR flight hours, night flying, and 80 hours of cross-country navigation.",
    bullets: [
      "IR ground class review & 40 hours FAA-approved Redbird simulator",
      "15 hours night flying & 80 hours cross-country/navigation on Cessna 172",
      "Advanced commercial manoeuvres & tailored CPL/IR checkride prep",
    ],
  },
  {
    step: "STAGE 04",
    title: "Month 09+ — Final CAAP Certification",
    duration: "Advanced Packages • CAAP Exams",
    badge: "Key Outcome: CPL/IR certification pathway completed",
    summary:
      "Complete final CPL ground-class review, sit official CAAP CPL/IR theoretical examinations, and pass the final CAAP checkride.",
    bullets: [
      "CPL ground-class review & CAAP written theoretical examinations",
      "Final CAAP practical checkride for professional licensing",
      "Optional Post-CPL: USD 3,000 discount for FI / hour building",
    ],
  },
];

const HOURS_BREAKDOWN = [
  { label: "Cessna 172 cross-country & navigation", hours: "90 hrs", pct: "45%", color: "bg-[#b98222]" },
  { label: "Simulator training (Redbird / PPL + CPL)", hours: "45 hrs", pct: "22.5%", color: "bg-[#020e25]" },
  { label: "Cessna 152 solo / re-solo", hours: "30 hrs", pct: "15%", color: "bg-[#3b6ca8]" },
  { label: "Review & CAAP check rides", hours: "20 hrs", pct: "10%", color: "bg-[#d4b26a]" },
  { label: "Night flying (Cessna 172)", hours: "15 hrs", pct: "7.5%", color: "bg-[#17243b]" },
];

export default function HomePage() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const [activeCard, setActiveCard] = useState("alumni");
  const [activeStep, setActiveStep] = useState(0);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => { });
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  useEffect(() => {
    const currentPhrase = TYPEWRITER_PHRASES[phraseIdx];
    const speed = isDeleting ? 30 : 55;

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
          01. FULL-WIDTH CINEMATIC BACKGROUND VIDEO HERO
          ========================================== */}
      <section className="relative w-full min-h-[560px] sm:min-h-[620px] lg:min-h-[680px] flex items-center overflow-hidden bg-[#090e1a] text-white border-b border-[#020e25]">
        {/* Full-Bleed Background Video (falls back to poster="/images/hero-aviation.jpg" until /videos/hero.mp4 is added) */}
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          poster="/images/hero-aviation.jpg"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
        >
          <source src="/videos/hero_section_video.mp4" type="video/mp4" />
        </video>

        {/* Cinematic Navy Gradient Overlays for Text Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#090e1a]/75 via-[#090e1a]/50 to-[#090e1a]/20 pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#090e1a]/55 via-transparent to-[#090e1a]/20 pointer-events-none"></div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-14 sm:py-20">
          <div className="max-w-2xl flex flex-col items-start">
            {/* <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-[#e4a83b]/40 text-[11px] font-bold tracking-wider uppercase text-[#e4a83b] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#e4a83b] animate-pulse"></span>
              Pilot Training Academy • Philippines
            </span> */}

            <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-[-0.035em] leading-[1.08] text-white mb-4 drop-shadow-sm">
              Professional Flight Training.
              <span className="relative block mt-1.5 font-headline-lg italic font-normal text-[#e4a83b] tracking-normal">
                {/* Invisible ghost text reserves exact height across all breakpoints = zero layout shift */}
                <span className="opacity-0 select-none pointer-events-none block" aria-hidden="true">
                  Your journey to the cockpit begins here.
                </span>
                <span className="absolute inset-0 block">
                  {typedText}
                  <span className="inline-block w-[2px] h-[0.9em] bg-[#e4a83b] ml-1 align-middle animate-cursor"></span>
                </span>
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#dcdad1] leading-relaxed max-w-xl mb-6">
              CAAP-accredited and DGCA-compliant Commercial Pilot Licence &amp; Instrument Rating training across 3 runway bases: Laoag International (RPLI), Mamburao, and Subic Bay.
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              <span className="px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-white">
                2,000+ Graduates
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-white">
                9–12 Months CPL
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-white">
                3 Runway Bases
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 w-full sm:w-auto">
              <Link
                href="/admissions"
                className="inline-flex items-center justify-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#e4a83b] text-[#020e25] text-sm font-bold tracking-wide border border-[#020e25] shadow-[4px_5px_0_#fffaf3] hover:-translate-y-0.5 transition-all group"
              >
                <span>Explore Tuition &amp; Admissions</span>
                <span className="w-8 h-8 rounded-full bg-[#020e25] text-white flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                  <span className="material-symbols-outlined text-[16px]">north_east</span>
                </span>
              </Link>
              <span className="text-xs text-[#dcdad1] font-medium">
                Hotline: +1 800-FLY-HIGH
              </span>
            </div>
          </div>

          {/* Bottom-Right Floating Tactile Sticky Note & Video Controls */}
          <div className="mt-10 lg:mt-0 lg:absolute lg:bottom-8 lg:right-8 flex flex-wrap items-center justify-between lg:justify-end gap-3">
            <div className="hidden sm:block bg-[#f9ea78] text-[#090909] px-4 py-2 rounded-lg border border-[#090909] shadow-[3px_4px_0_#090909] animate-float-slow font-headline-sm italic text-sm font-bold">
              Excellence. Quality. Safety.
            </div>

            <div className="inline-flex items-center gap-1.5 bg-[#090e1a]/80 backdrop-blur-md p-1.5 rounded-full border border-white/20">
              <button
                type="button"
                onClick={togglePlay}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#e4a83b] hover:text-[#020e25] text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label={isPlaying ? "Pause Background Video" : "Play Background Video"}
                title={isPlaying ? "Pause Video" : "Play Video"}
              >
                <span className="material-symbols-outlined text-[17px]">
                  {isPlaying ? "pause" : "play_arrow"}
                </span>
              </button>
              <button
                type="button"
                onClick={toggleMute}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#e4a83b] hover:text-[#020e25] text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label={isMuted ? "Unmute Background Video" : "Mute Background Video"}
                title={isMuted ? "Unmute" : "Mute"}
              >
                <span className="material-symbols-outlined text-[17px]">
                  {isMuted ? "volume_off" : "volume_up"}
                </span>
              </button>
              <Link
                href="#highlights"
                className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider text-[#e4a83b] hover:text-white transition-colors flex items-center gap-1"
              >
                <span>Scroll</span>
                <span className="material-symbols-outlined text-[14px]">arrow_downward</span>
              </Link>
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
                Why Choose IP Aviation?
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.03em] leading-[1.08] text-white">
                Training that builds{" "}
                <span className="font-headline-lg italic font-normal text-[#e4a83b]">
                  confidence.
                </span>
              </h2>
            </div>
            <Link
              href="/routes"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e4a83b] hover:text-white transition-colors"
            >
              <span>Inspect Airspace &amp; Bases</span>
              <span className="material-symbols-outlined text-[16px]">north_east</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DARK_HIGHLIGHTS.map((item) => {
              const isSelected = activeCard === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveCard(item.id)}
                  className={`text-left p-6 rounded-xl transition-all duration-300 flex flex-col justify-between min-h-[210px] cursor-pointer ${isSelected
                    ? "bg-[#e4a83b] text-[#090909] -translate-y-1 -rotate-1 shadow-[4px_5px_0_#fffaf3] border border-[#090909]"
                    : "bg-[#151b2b] text-[#fffaf3] border border-white/15 hover:border-[#e4a83b]/50 hover:-translate-y-0.5"
                    }`}
                >
                  <div>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-widest block mb-3 ${isSelected ? "text-[#090909]/80" : "text-[#e4a83b]"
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
                    className={`text-xs leading-relaxed ${isSelected ? "text-[#090909]/85 font-medium" : "text-[#a5aab8]"
                      }`}
                  >
                    {item.desc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Real Satellite Runway Showcase (Laoag & Mamburao) */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            <Link
              href="/routes"
              className="group relative rounded-2xl overflow-hidden border border-white/15 bg-[#151b2b] hover:border-[#e4a83b]/60 transition-all"
            >
              <div className="relative h-56 sm:h-64 w-full overflow-hidden">
                <img
                  src="/images/runway-laoag.jpg"
                  alt="Laoag International Airport (RPLI) 2,784 m concrete runway satellite view"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090e1a] via-[#090e1a]/30 to-transparent" />
                <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-[#090e1a]/85 backdrop-blur-md border border-[#e4a83b]/50 text-[10px] font-bold uppercase tracking-wider text-[#e4a83b]">
                    Laoag International Airport • RPLI
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#090e1a]/85 backdrop-blur-md border border-white/20 text-[10px] font-bold uppercase tracking-wider text-white">
                    Runway 2,784 m
                  </span>
                </div>
                <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-white">Northern Luzon • Philippines</div>
                    <div className="text-xs text-[#dcdad1]">Concrete runway with established ATC services</div>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-[#e4a83b] text-[#020e25] flex items-center justify-center shrink-0 group-hover:rotate-45 transition-transform">
                    <span className="material-symbols-outlined text-[16px]">north_east</span>
                  </span>
                </div>
              </div>
            </Link>

            <Link
              href="/routes"
              className="group relative rounded-2xl overflow-hidden border border-white/15 bg-[#151b2b] hover:border-[#e4a83b]/60 transition-all"
            >
              <div className="relative h-56 sm:h-64 w-full overflow-hidden">
                <img
                  src="/images/runway-mamburao.jpg"
                  alt="Mamburao Airport coastal ocean-view runway satellite view in Occidental Mindoro"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090e1a] via-[#090e1a]/30 to-transparent" />
                <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-[#090e1a]/85 backdrop-blur-md border border-[#e4a83b]/50 text-[10px] font-bold uppercase tracking-wider text-[#e4a83b]">
                    Mamburao Airport • Occidental Mindoro
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#090e1a]/85 backdrop-blur-md border border-white/20 text-[10px] font-bold uppercase tracking-wider text-white">
                    Ocean-View Runway
                  </span>
                </div>
                <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-white">Occidental Mindoro • Philippines</div>
                    <div className="text-xs text-[#dcdad1]">Circuit practice, cross-country &amp; coastal navigation</div>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-[#e4a83b] text-[#020e25] flex items-center justify-center shrink-0 group-hover:rotate-45 transition-transform">
                    <span className="material-symbols-outlined text-[16px]">north_east</span>
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ==========================================
          03. GOLD MARQUEE VALUE STRIP
          ========================================== */}
      <div className="w-full bg-[#e4a83b] text-[#020e25] py-3.5 border-b border-[#020e25] overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 text-xs sm:text-sm font-bold uppercase tracking-wider whitespace-nowrap">
          <span>2,000+ Graduates</span>
          <span>✳</span>
          <span>CAAP Accredited &amp; DGCA Compliant</span>
          <span>✳</span>
          <span>3 Runway Bases: Laoag · Mamburao · Subic Bay</span>
          <span>✳</span>
          <span>9–12 Months CPL Course</span>
          <span>✳</span>
          <span>USD 3,000 Post-CPL FI Discount</span>
          <span>✳</span>
          <span>2,000+ Graduates</span>
          <span>✳</span>
          <span>CAAP Accredited &amp; DGCA Compliant</span>
          <span>✳</span>
          <span>3 Runway Bases: Laoag · Mamburao · Subic Bay</span>
          <span>✳</span>
          <span>9–12 Months CPL Course</span>
          <span>✳</span>
          <span>USD 3,000 Post-CPL FI Discount</span>
          <span>✳</span>
        </div>
      </div>

      {/* ==========================================
          04. VISION, MISSION & HISTORY
          ========================================== */}
      <section className="w-full py-14 sm:py-20 bg-[#f7f4ed] border-b border-[#d8d4ca]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#b98222] block mb-2">
                Our History: A Legacy of Aviation Excellence
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#020e25] mb-4">
                About IP Aviation{" "}
                <span className="font-headline-lg italic font-normal text-[#b98222]">
                  Solutions Inc.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#62615d] leading-relaxed mb-4">
                IP Aviation Solutions Inc. is a trusted aviation training academy located near the ocean-view runway of Mamburao Airport and Laoag International Airport (RPLI), Philippines. We combine quality ground instruction with practical flight training in a supportive, multicultural learning environment welcoming students from India, Vietnam, the Middle East, and worldwide.
              </p>
              <p className="text-xs font-bold text-[#020e25]">
                KG Kirk Aeronautics Hangar, Laoag International Airport, Laoag City, Philippines
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-[#090e1a] text-white border border-[#020e25] tactile-card">
                <span className="text-[#e4a83b] text-xs font-bold uppercase tracking-widest block mb-2">
                  Our Vision
                </span>
                <h3 className="text-lg font-bold mb-2">Shaping the Future of Aviation</h3>
                <p className="text-xs text-[#a5aab8] leading-relaxed">
                  To become a trusted global destination for quality pilot training, developing skilled, confident, and safety-conscious pilots ready to pursue careers in aviation.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-[#fbe2c4] text-[#020e25] border border-[#090909]/15 tactile-card">
                <span className="text-[#795f20] text-xs font-bold uppercase tracking-widest block mb-2">
                  Our Mission
                </span>
                <h3 className="text-lg font-bold mb-2">Turning Aviation Dreams into Reality</h3>
                <p className="text-xs text-[#4a3a28] leading-relaxed">
                  To deliver quality ground and flight training through practical experience, professional guidance, and personalized student support.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Draggable Comparison Slider */}
          <Reveal delay={100} className="mt-14 pt-12 border-t border-[#d8d4ca]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#b98222] block mb-1">
                  India vs Philippines
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#020e25]">
                  Same ambition.{" "}
                  <span className="font-headline-lg italic font-normal text-[#b98222]">
                    Less waiting.
                  </span>
                </h3>
              </div>
              <span className="text-xs text-[#62615d] font-medium">
                Slide to compare typical training timelines
              </span>
            </div>
            <ComparisonSlider />
          </Reveal>
        </div>
      </section>

      {/* ==========================================
          05. COURSES & TRAINING FLEET (3-TONE CARDS)
          ========================================== */}
      <section id="programmes" className="w-full py-16 sm:py-24 bg-[#f7f4ed]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#b98222] block mb-2">
                Programmes, Aircraft &amp; Simulators
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.03em] leading-[1.08] text-[#020e25]">
                7 World-Class Courses &amp;{" "}
                <span className="font-headline-lg italic font-normal text-[#b98222]">
                  Modern Fleet.
                </span>
              </h2>
            </div>
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#020e25] text-xs font-bold text-[#020e25] shadow-[3px_4px_0_#020e25] hover:bg-[#eee8dd] transition-colors self-start md:self-auto"
            >
              <span>View Fee Schedule ($55k–$65k)</span>
              <span className="material-symbols-outlined text-[15px]">north_east</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {/* Card 01: Soft Sky Lavender */}
            <div className="p-7 rounded-2xl bg-[#e4e2f5] border border-[#090909]/15 tactile-card flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#020e25]/70">
                    01 / Foundations Fleet
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/80 text-[11px] font-bold text-[#020e25] border border-[#090909]/10">
                    Cessna 152 / 172
                  </span>
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-[#020e25] mb-3">
                  PPL &amp; Commercial Pilot (CPL)
                </h3>
                <p className="text-sm text-[#3c3b46] leading-relaxed mb-4">
                  The core of our PPL and CPL flying — from first solo on Cessna 152 to cross-country, navigation, and night operations on Cessna 172.
                </p>
                <ul className="text-xs text-[#3c3b46] space-y-1.5 font-medium">
                  <li>• Private Pilot Licence (PPL) Course</li>
                  <li>• Commercial Pilot Licence (CPL) Course</li>
                  <li>• Airline Transport Pilot Licence (ATPL) Theory</li>
                </ul>
              </div>
              <div className="pt-4 mt-5 border-t border-[#090909]/10 flex items-center justify-between">
                <span className="text-xs font-bold text-[#020e25]">9–12 Months CPL</span>
                <Link href="/admissions" className="text-xs font-bold text-[#020e25] hover:underline">
                  Eligibility →
                </Link>
              </div>
            </div>

            {/* Card 02: Warm Peach / Sand */}
            <div className="p-7 rounded-2xl bg-[#fbe2c4] border border-[#090909]/15 tactile-card flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#020e25]/70">
                    02 / Multi-Engine &amp; IR
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#020e25] text-white text-[11px] font-bold">
                    Piper PA-23 Aztec
                  </span>
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-[#020e25] mb-3">
                  Twin-Engine &amp; Flight Simulators
                </h3>
                <p className="text-sm text-[#4a3a28] leading-relaxed mb-4">
                  Six-seat twin-engine Piper PA-23 Aztec for short-field &amp; load-carrying performance, paired with FAA-approved Redbird and airline simulators.
                </p>
                <ul className="text-xs text-[#4a3a28] space-y-1.5 font-medium">
                  <li>• Instrument Rating (IR) — Redbird Simulator (40 hrs)</li>
                  <li>• ATR / Airbus A320 Fixed-Base Simulators</li>
                  <li>• Hybrid Glass &amp; Analogue Instrumentation</li>
                </ul>
              </div>
              <div className="pt-4 mt-5 border-t border-[#090909]/10 flex items-center justify-between">
                <span className="text-xs font-bold text-[#020e25]">USD 55,000 – 65,000</span>
                <Link href="/admissions" className="text-xs font-bold text-[#020e25] hover:underline">
                  Estimate →
                </Link>
              </div>
            </div>

            {/* Card 03: High-Contrast Dark Card */}
            <div className="p-7 rounded-2xl bg-[#090e1a] text-white border border-[#090909] tactile-card flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#e4a83b]">
                    03 / Instructor &amp; DGCA
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 text-[11px] font-bold text-[#e4a83b] border border-[#e4a83b]/30">
                    $3,000 Discount
                  </span>
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-white mb-3">
                  Instructor Licences &amp; India Pathway
                </h3>
                <p className="text-sm text-[#a5aab8] leading-relaxed mb-4">
                  Build hours after CPL with a USD 3,000 post-CPL discount for Flight Instructor candidates, plus complete DGCA conversion assistance in India.
                </p>
                <ul className="text-xs text-[#a5aab8] space-y-1.5 font-medium">
                  <li>• Ground Instructor Licence (GIL)</li>
                  <li>• Flight Instructor Licence (FIL)</li>
                  <li>• Indian DGCA Checkride &amp; Conversion Support</li>
                </ul>
              </div>
              <div className="pt-4 mt-5 border-t border-white/15 flex items-center justify-between">
                <span className="text-xs font-bold text-[#e4a83b]">&ldquo;We are with you in India.&rdquo;</span>
                <Link href="/admissions" className="text-xs font-bold text-white hover:text-[#e4a83b]">
                  Details →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          06. TIMELINE & 200 LOGGED HOURS BREAKDOWN
          ========================================== */}
      <section className="w-full py-16 sm:py-20 bg-[#eee8dd]/70 border-y border-[#d8d4ca]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#b98222] block mb-2">
              Programme Schedule • 9 to 12 Months
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#020e25]">
              Your timeline once you{" "}
              <span className="font-headline-lg italic font-normal text-[#b98222]">
                land in the Philippines.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Vertical Stepper (4 Stages) */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {JOURNEY_STEPS.map((item, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${isActive
                      ? "bg-[#020e25] text-white border-[#020e25] shadow-[4px_5px_0_#e4a83b] -translate-y-0.5"
                      : "bg-white text-[#020e25] border-[#d8d4ca] hover:border-[#020e25]/40"
                      }`}
                  >
                    <span
                      className={`text-[10px] font-bold uppercase tracking-widest block mb-1 ${isActive ? "text-[#e4a83b]" : "text-[#62615d]"
                        }`}
                    >
                      {item.step} • {item.duration}
                    </span>
                    <div className="text-base sm:text-lg font-bold tracking-tight">{item.title}</div>
                  </button>
                );
              })}
            </div>

            {/* Right Active Stage + 200 Logged Hours Breakdown */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#d8d4ca] tactile-card">
                <div className="inline-block bg-[#020e25] text-[#e4a83b] px-3.5 py-1.5 rounded-lg text-xs font-bold -rotate-1 mb-4 shadow-[2px_3px_0_#e4a83b]">
                  {JOURNEY_STEPS[activeStep].badge}
                </div>

                <h3 className="text-2xl font-bold text-[#020e25] tracking-tight mb-2">
                  {JOURNEY_STEPS[activeStep].title}
                </h3>
                <p className="text-sm text-[#62615d] leading-relaxed mb-5">
                  {JOURNEY_STEPS[activeStep].summary}
                </p>

                <div className="space-y-2.5 pt-4 border-t border-[#eee8dd]">
                  {JOURNEY_STEPS[activeStep].bullets.map((b) => (
                    <div key={b} className="flex items-start gap-3 text-sm font-medium text-[#020e25]">
                      <span className="w-5 h-5 rounded-full bg-[#e4a83b]/25 text-[#b98222] flex items-center justify-center shrink-0 mt-0.5">
                        <span className="material-symbols-outlined text-[14px]">check</span>
                      </span>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 200 Logged Hours Boarding-Pass / Flight Logbook Showcase */}
              <Reveal delay={120}>
                <div className="bg-white rounded-3xl border border-[#020e25] shadow-[5px_6px_0_#020e25] overflow-hidden relative">
                  {/* Top Flight Strip Header */}
                  <div className="bg-[#020e25] text-white px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-bold text-[#e4a83b]">RPLI</span>
                      <span className="text-white/40 text-xs">── ✈ ──</span>
                      <span className="font-mono text-sm font-bold text-[#e4a83b]">RPUM</span>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#e4a83b] text-[#020e25] text-[11px] font-bold uppercase tracking-wider">
                      200 Logged Hours
                    </span>
                  </div>

                  {/* Perforated Tear Line with Semicircular Ticket Notches */}
                  <div className="relative h-4 bg-white flex items-center">
                    <div className="w-3 h-6 rounded-r-full bg-[#eee8dd] border-r border-y border-[#020e25] -ml-[1px]"></div>
                    <div className="flex-1 border-t-2 border-dashed border-[#d8d4ca] mx-2"></div>
                    <div className="w-3 h-6 rounded-l-full bg-[#eee8dd] border-l border-y border-[#020e25] -mr-[1px]"></div>
                  </div>

                  {/* Logbook Hours Bars */}
                  <div className="px-6 pb-6 pt-2">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#b98222] block mb-4">
                      Where Your Flying Hours Go
                    </span>
                    <div className="space-y-3">
                      {HOURS_BREAKDOWN.map((row) => (
                        <div key={row.label} className="flex flex-col gap-1">
                          <div className="flex justify-between text-xs font-semibold text-[#020e25]">
                            <span>{row.label}</span>
                            <span className="font-mono font-bold">{row.hours}</span>
                          </div>
                          <div className="w-full h-2.5 rounded-full bg-[#eee8dd] overflow-hidden border border-[#d8d4ca]/60">
                            <div
                              className={`h-full rounded-full transition-all duration-1000 ${row.color}`}
                              style={{ width: row.pct }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          07. MEET OUR LEADERS (INDIA & PHILIPPINES — 3 IN ONE ROW)
          ========================================== */}
      <section className="w-full py-14 sm:py-16 bg-[#f7f4ed]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#b98222] block mb-1.5">
                  Leadership
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#020e25]">
                  Meet our{" "}
                  <span className="font-headline-lg italic font-normal text-[#b98222]">
                    experienced leaders.
                  </span>
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#62615d] italic max-w-sm">
                &ldquo;Building people. Connecting opportunities. Transforming the future of aviation.&rdquo;
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Card 1: India Co-Founder */}
            <div className="group rounded-2xl bg-[#090e1a] text-white border border-[#020e25] shadow-[4px_5px_0_#020e25] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between">
              <div>
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src="/images/capt-sushant.png"
                    alt="Capt. Sushant Sonuley"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090e1a] via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#e4a83b] text-[#020e25] text-[10px] font-bold uppercase tracking-wider shadow-sm">
                    India • Co-Founder
                  </span>
                </div>

                <div className="px-4 pt-2 pb-3">
                  <h3 className="text-lg font-bold text-white leading-snug">
                    Capt. Sushant Sonuley
                  </h3>
                  <p className="text-[11px] text-[#a5aab8] mb-2.5">
                    Strategic Partner · IP Aviation Partnership Solutions Corp.
                  </p>
                  <p className="text-xs text-[#dcdad1] leading-relaxed">
                    <span className="text-[#e4a83b] font-semibold">Focus:</span> Enrollment · International Relations · Students Welfare · DGCA Conversion
                  </p>
                </div>
              </div>

              <div className="px-4 py-3 bg-[#151b2b]/80 border-t border-white/10 flex flex-col gap-1 text-[11px] font-medium text-[#dcdad1]">
                <span className="flex items-center gap-1.5 truncate">
                  <span className="text-[#e4a83b]">✉</span> captsushant@hotmail.com
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-[#e4a83b]">✆</span> +91 996 093 6007
                </span>
              </div>
            </div>

            {/* Card 2: Philippines CEO */}
            <div className="group rounded-2xl bg-[#090e1a] text-white border border-[#020e25] shadow-[4px_5px_0_#020e25] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between">
              <div>
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src="/images/capt-john.jpg"
                    alt="Capt. John Marie Lumdang"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090e1a] via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#fbe2c4] text-[#020e25] text-[10px] font-bold uppercase tracking-wider shadow-sm">
                    Philippines • CEO
                  </span>
                </div>

                <div className="px-4 pt-2 pb-3">
                  <h3 className="text-lg font-bold text-white leading-snug">
                    Capt. John Marie Lumdang
                  </h3>
                  <p className="text-[11px] text-[#a5aab8] mb-2.5">
                    Chief Executive Officer · IP Aviation Partnership Solutions Corp.
                  </p>
                  <p className="text-xs text-[#dcdad1] leading-relaxed">
                    <span className="text-[#e4a83b] font-semibold">Focus:</span> Safety · Training Quality · Workforce Development · Sustainable Growth
                  </p>
                </div>
              </div>

              <div className="px-4 py-3 bg-[#151b2b]/80 border-t border-white/10 flex flex-col gap-1 text-[11px] font-medium text-[#dcdad1]">
                <span className="flex items-center gap-1.5 truncate">
                  <span className="text-[#e4a83b]">✉</span> jmlumdang@gmail.com
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-[#e4a83b]">✆</span> +63 916 392 0816
                </span>
              </div>
            </div>

            {/* Card 3: Core Leaders Team */}
            <div className="group rounded-2xl bg-[#090e1a] text-white border border-[#020e25] shadow-[4px_5px_0_#020e25] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between">
              <div>
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src="/images/leaders-team.jpg"
                    alt="Core Leaders: Atty. Jay, Capt. John Lumdang, Capt. Dennis Baltazar & Capt. Eirel Red"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090e1a] via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-[#020e25] text-[10px] font-bold uppercase tracking-wider shadow-sm">
                    Core Leaders Team
                  </span>
                </div>

                <div className="px-4 pt-2 pb-3">
                  <h3 className="text-lg font-bold text-white leading-snug">
                    Flight Mentors &amp; Operations
                  </h3>
                  <p className="text-[11px] text-[#a5aab8] mb-2.5">
                    Atty. Jay · Capt. John Lumdang · Capt. Dennis Baltazar · Capt. Eirel Red
                  </p>
                  <p className="text-xs text-[#dcdad1] leading-relaxed">
                    <span className="text-[#e4a83b] font-semibold">Focus:</span> Experienced Pilots · Dedicated Mentors · Student-First Flight Training
                  </p>
                </div>
              </div>

              <div className="px-4 py-3 bg-[#151b2b]/80 border-t border-white/10 flex items-center justify-between">
                <span className="text-[11px] text-[#a5aab8] font-medium">Laoag &amp; Mamburao</span>
                <Link
                  href="/campus-life"
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#e4a83b] hover:text-white transition-colors"
                >
                  <span>Campus Gallery</span>
                  <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          08. CLOSING WARM-PEACH CTA + EVALUATION FORM
          ========================================== */}
      <section className="w-full py-16 sm:py-20 bg-[#fbe2c4] border-t border-[#020e25]/15" id="contact">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#f7f4ed] p-6 sm:p-10 lg:p-12 rounded-3xl border border-[#020e25] shadow-[6px_8px_0_#020e25]">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#b98222] block mb-1">
                Enrol Now for the Upcoming Cadet Batch
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#020e25]">
                Ready to start your{" "}
                <span className="font-headline-lg italic font-normal text-[#b98222]">
                  flight log?
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-[#62615d] mt-2">
                Limited seats · ipaviationsolutions@gmail.com · +1 800-FLY-HIGH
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
                  Thank you. Our Admissions Board will reach out to you from ipaviationsolutions@gmail.com.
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
                      <option>Commercial Pilot (CPL + IR) — $55k–$65k</option>
                      <option>Private Pilot Licence (PPL)</option>
                      <option>DGCA India Conversion Pathway</option>
                      <option>Flight Instructor Licence (FIL) — $3,000 Off</option>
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
