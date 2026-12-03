"use client";

import React, { useState } from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import DriftWall, { DriftWallItem } from "@/components/DriftWall";

const DRIFT_GALLERY_ITEMS: DriftWallItem[] = [
  { image: "/images/gallery/gal-01.jpg", title: "Student Residence Room" },
  { image: "/images/gallery/gal-02.jpg", title: "Cockpit Runway Takeoff View" },
  { image: "/images/gallery/gal-03.jpg", title: "Flight Simulator Training" },
  { image: "/images/gallery/gal-04.jpg", title: "Ocean-View Dining & Lounge" },
  { image: "/images/gallery/gal-05.jpg", title: "Coastal Residence Balcony" },
  { image: "/images/gallery/gal-06.jpg", title: "Aircraft Hangar Briefing" },
  { image: "/images/gallery/gal-07.jpg", title: "Waterfront Swimming Pool" },
  { image: "/images/gallery/gal-08.jpg", title: "Piper Twin-Engine Aircraft" },
  { image: "/images/gallery/gal-09.jpg", title: "Open-Air Student Lounge" },
  { image: "/images/gallery/gal-10.jpg", title: "Pre-Flight Walkaround" },
  { image: "/images/gallery/gal-11.jpg", title: "Mamburao Coastal Runway" },
  { image: "/images/gallery/gal-12.jpg", title: "Airport Runway Complex" },
  { image: "/images/gallery/gal-13.jpg", title: "Coastal Flight Shoreline" },
  { image: "/images/gallery/gal-14.jpg", title: "Mamburao Town & Runway" },
  { image: "/images/leaders-team.jpg", title: "IP Aviation Flight Leaders" },
];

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
    id: "sim-g1000",
    category: "simulators",
    tag: "01 / REDBIRD SIMULATOR",
    badge: "FAA Approved",
    title: "Redbird G1000 Glass-Cockpit Simulator",
    desc: "40+ hours of Instrument Rating (IR) and emergency procedure training on our multi-screen Redbird flight simulator.",
    image: "/images/gallery/gal-15.jpg",
    surface: "bg-[#090e1a] text-white",
    descColor: "text-[#a5aab8]",
  },
  {
    id: "cockpit-cadet",
    category: "flightline",
    tag: "02 / COCKPIT TRAINING",
    badge: "Dual & Solo",
    title: "Cadet at the Flight Controls",
    desc: "Hands-on Cessna flight training with instructor guidance, radio telephony, and real-world crosswind mastery.",
    image: "/images/gallery/gal-16.jpg",
    surface: "bg-[#fbe2c4] text-[#020e25]",
    descColor: "text-[#4a3a28]",
  },
  {
    id: "sim-ifr",
    category: "simulators",
    tag: "03 / IFR PROCEDURES",
    badge: "45 Total Sim Hrs",
    title: "Instrument Approach & Navigation Bay",
    desc: "Dedicated visual wrap-around simulator bay for VOR/ILS approaches, night IFR practice, and checkride prep.",
    image: "/images/gallery/gal-17.jpg",
    surface: "bg-[#e4e2f5] text-[#020e25]",
    descColor: "text-[#3c3b46]",
  },
  {
    id: "hangar-apron",
    category: "flightline",
    tag: "04 / HANGAR & APRON",
    badge: "Active Flight Line",
    title: "Academy Hangar & Aircraft Ramp",
    desc: "Dedicated hangar bays, maintenance support, and direct apron access for quick pre-flight dispatch and turnarounds.",
    image: "/images/gallery/gal-18.jpg",
    surface: "bg-white text-[#020e25]",
    descColor: "text-[#62615d]",
  },
  {
    id: "preflight-c172",
    category: "flightline",
    tag: "05 / PRE-FLIGHT CHECKS",
    badge: "Cessna 172 Fleet",
    title: "Ramp Walkaround & Pre-Flight Inspection",
    desc: "Students perform thorough pre-flight inspections, fuel sampling, and safety checks before every training sortie.",
    image: "/images/gallery/gal-19.jpg",
    surface: "bg-[#fbe2c4] text-[#020e25]",
    descColor: "text-[#4a3a28]",
  },
  {
    id: "suites-dining",
    category: "suites",
    tag: "06 / STUDENT RESIDENCE",
    badge: "Air-Conditioned Stay",
    title: "On-Campus Rooms & Coastal Dining",
    desc: "Quiet air-conditioned student rooms, ocean-view dining lounge, and 3× daily meals minutes from the runway.",
    image: "/images/gallery/gal-01.jpg",
    surface: "bg-[#090e1a] text-white",
    descColor: "text-[#a5aab8]",
  },
  {
    id: "cessna-hangar-1",
    category: "flightline",
    tag: "07 / FLEET",
    badge: "Cessna 152",
    title: "Cessna 152 Inside Academy Hangar",
    desc: "",
    image: "/images/gallery/gal-20.jpg",
    surface: "bg-white text-[#020e25]",
    descColor: "text-[#62615d]",
  },
  {
    id: "pilot-cockpit-headset",
    category: "flightline",
    tag: "08",
    badge: "",
    title: "Pilot in Cockpit with Headset",
    desc: "",
    image: "/images/gallery/gal-29.jpg",
    surface: "bg-white text-[#020e25]",
    descColor: "text-[#62615d]",
  },
  {
    id: "cadets-cessna-172n",
    category: "flightline",
    tag: "09",
    badge: "",
    title: "Cadets Pre-Flight Briefing by Cessna 172N",
    desc: "",
    image: "/images/gallery/gal-30.jpg",
    surface: "bg-white text-[#020e25]",
    descColor: "text-[#62615d]",
  },
  {
    id: "piper-twin-hangar",
    category: "flightline",
    tag: "10",
    badge: "",
    title: "Piper Twin-Engine Aircraft in Hangar",
    desc: "",
    image: "/images/gallery/gal-31.jpg",
    surface: "bg-white text-[#020e25]",
    descColor: "text-[#62615d]",
  },
  {
    id: "sim-triple-screen",
    category: "simulators",
    tag: "11",
    badge: "",
    title: "Triple-Screen Flight Simulator Session",
    desc: "",
    image: "/images/gallery/gal-32.jpg",
    surface: "bg-white text-[#020e25]",
    descColor: "text-[#62615d]",
  },
  {
    id: "airport-aerial-complex",
    category: "runways",
    tag: "12",
    badge: "",
    title: "Airport Runways & Apron Complex",
    desc: "",
    image: "/images/gallery/gal-33.jpg",
    surface: "bg-white text-[#020e25]",
    descColor: "text-[#62615d]",
  },
  {
    id: "coastal-pool-terrace",
    category: "suites",
    tag: "13",
    badge: "",
    title: "Waterfront Pool & Residence Terrace",
    desc: "",
    image: "/images/gallery/gal-34.jpg",
    surface: "bg-white text-[#020e25]",
    descColor: "text-[#62615d]",
  },
  {
    id: "airbus-a320-sim",
    category: "simulators",
    tag: "14",
    badge: "",
    title: "Airbus A320 Fixed-Base Simulator",
    desc: "",
    image: "/images/gallery/gal-35.jpg",
    surface: "bg-white text-[#020e25]",
    descColor: "text-[#62615d]",
  },
  {
    id: "coastal-runway-bay",
    category: "runways",
    tag: "15",
    badge: "",
    title: "Coastal Runway & Tropical Bay",
    desc: "",
    image: "/images/gallery/gal-36.jpg",
    surface: "bg-white text-[#020e25]",
    descColor: "text-[#62615d]",
  },
  {
    id: "mamburao-coastal-strip",
    category: "runways",
    tag: "16",
    badge: "",
    title: "Mamburao Coastal Runway",
    desc: "",
    image: "/images/gallery/gal-37.jpg",
    surface: "bg-white text-[#020e25]",
    descColor: "text-[#62615d]",
  },
  {
    id: "flight-line-fleet",
    category: "flightline",
    tag: "17",
    badge: "",
    title: "Flight Line Training Fleet",
    desc: "",
    image: "/images/gallery/gal-38.jpg",
    surface: "bg-white text-[#020e25]",
    descColor: "text-[#62615d]",
  },
  {
    id: "aerial-coastline-1",
    category: "runways",
    tag: "18",
    badge: "",
    title: "Aerial Coastal Runway Approach",
    desc: "",
    image: "/images/gallery/gal-39.jpg",
    surface: "bg-white text-[#020e25]",
    descColor: "text-[#62615d]",
  },
  {
    id: "aerial-coastline-2",
    category: "runways",
    tag: "19",
    badge: "",
    title: "Wingtip View Over Ocean Runway",
    desc: "",
    image: "/images/gallery/gal-40.jpg",
    surface: "bg-white text-[#020e25]",
    descColor: "text-[#62615d]",
  },
  {
    id: "aerial-mountains-bay",
    category: "runways",
    tag: "20",
    badge: "",
    title: "Coastal Mountains & Runway View",
    desc: "",
    image: "/images/gallery/gal-41.jpg",
    surface: "bg-white text-[#020e25]",
    descColor: "text-[#62615d]",
  },
  {
    id: "aerial-town-strip",
    category: "runways",
    tag: "21",
    badge: "",
    title: "Mamburao Aerodrome & Coast",
    desc: "",
    image: "/images/gallery/gal-42.jpg",
    surface: "bg-white text-[#020e25]",
    descColor: "text-[#62615d]",
  },
  {
    id: "laoag-intl-runway",
    category: "runways",
    tag: "22",
    badge: "",
    title: "Laoag International Airport",
    desc: "",
    image: "/images/gallery/gal-43.avif",
    surface: "bg-white text-[#020e25]",
    descColor: "text-[#62615d]",
  },
  {
    id: "ground-class-1",
    category: "simulators",
    tag: "23",
    badge: "",
    title: "Ground School Briefing Class",
    desc: "",
    image: "/images/gallery/gal-44.jpg",
    surface: "bg-white text-[#020e25]",
    descColor: "text-[#62615d]",
  },
  {
    id: "ground-class-atc",
    category: "simulators",
    tag: "24",
    badge: "",
    title: "Radio Telephony & ATC Ground Lecture",
    desc: "",
    image: "/images/gallery/gal-45.jpg",
    surface: "bg-white text-[#020e25]",
    descColor: "text-[#62615d]",
  },
  {
    id: "hangar-maint-c8068",
    category: "flightline",
    tag: "25",
    badge: "",
    title: "Aircraft Maintenance in Hangar",
    desc: "",
    image: "/images/gallery/gal-46.jpg",
    surface: "bg-white text-[#020e25]",
    descColor: "text-[#62615d]",
  },
  {
    id: "ground-class-whiteboard",
    category: "simulators",
    tag: "26",
    badge: "",
    title: "Flight Theory & Whiteboard Session",
    desc: "",
    image: "/images/gallery/gal-47.jpg",
    surface: "bg-white text-[#020e25]",
    descColor: "text-[#62615d]",
  },
  {
    id: "cockpit-duo-1",
    category: "flightline",
    tag: "27",
    badge: "",
    title: "Instructor & Cadet in Cockpit",
    desc: "",
    image: "/images/gallery/gal-48.jpg",
    surface: "bg-white text-[#020e25]",
    descColor: "text-[#62615d]",
  },
  {
    id: "cockpit-duo-2",
    category: "flightline",
    tag: "28",
    badge: "",
    title: "Pre-Flight Cockpit Headset Check",
    desc: "",
    image: "/images/gallery/gal-49.jpg",
    surface: "bg-white text-[#020e25]",
    descColor: "text-[#62615d]",
  },
  {
    id: "cockpit-trio",
    category: "flightline",
    tag: "29",
    badge: "",
    title: "Crew Briefing Inside Training Aircraft",
    desc: "",
    image: "/images/gallery/gal-50.jpg",
    surface: "bg-white text-[#020e25]",
    descColor: "text-[#62615d]",
  },
  {
    id: "cadet-headset-aviators",
    category: "flightline",
    tag: "30",
    badge: "",
    title: "Cadet Pilot Ready for Takeoff",
    desc: "",
    image: "/images/gallery/gal-51.jpg",
    surface: "bg-white text-[#020e25]",
    descColor: "text-[#62615d]",
  },
  {
    id: "cadet-cockpit-smile",
    category: "flightline",
    tag: "31",
    badge: "",
    title: "Cadet Pilot Inside Cockpit",
    desc: "",
    image: "/images/gallery/gal-52.jpg",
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
          01. CENTERED EDITORIAL + 3-PHOTO BENTO HERO
          ========================================== */}
      <section className="w-full pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#eee8dd] border border-[#d8d4ca] text-[11px] font-bold tracking-wider uppercase text-[#020e25] mb-5">
              <span className="w-2 h-2 rounded-full bg-[#e4a83b] animate-pulse"></span>
              Gallery &amp; Student Stay • Laoag &amp; Mamburao
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.035em] leading-[1.08] text-[#020e25] mb-4">
              Life &amp; Training{" "}
              <span className="font-headline-lg italic font-normal text-[#b98222] tracking-normal">
                Gallery.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#62615d] leading-relaxed mb-7">
              Air-conditioned student rooms, ocean-view terraces, freshly prepared meals, and dedicated ground &amp; simulator briefing rooms built for focused pilot training.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                href="#gallery"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#e4a83b] text-[#020e25] text-xs font-bold uppercase tracking-wider border border-[#020e25] tactile-shadow"
              >
                <span>Browse Photo Gallery</span>
                <span className="material-symbols-outlined text-[16px]">arrow_downward</span>
              </Link>
              <Link
                href="/admissions"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#020e25] text-xs font-bold uppercase tracking-wider border border-[#020e25] shadow-[3px_4px_0_#020e25] hover:bg-[#eee8dd] transition-colors"
              >
                <span>View Course Fees</span>
                <span className="material-symbols-outlined text-[15px]">north_east</span>
              </Link>
            </div>
          </div>

          {/* 3-Photo Staggered Bento Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            <div className="rounded-3xl bg-[#e4e2f5] border border-[#020e25]/15 p-3 tactile-card flex flex-col gap-3">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#020e25]/10">
                <img
                  alt="Air-conditioned cadet residence suite"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  src="/images/campus-suite.png"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-[#020e25] text-[10px] font-bold uppercase tracking-wider">
                  Air-Conditioned Suites
                </span>
              </div>
              <div className="px-2 pb-1 flex items-center justify-between text-xs font-bold text-[#020e25]">
                <span>Private &amp; Twin Rooms</span>
                <span className="text-[#62615d]">Rw 42dB Quiet</span>
              </div>
            </div>

            <div className="rounded-3xl bg-[#fbe2c4] border border-[#020e25]/15 p-3 tactile-card flex flex-col gap-3 md:-translate-y-2 relative">
              <div className="hidden sm:block absolute -top-3 right-4 z-10 bg-[#f9ea78] text-[#090909] px-3 py-1 rounded-lg border border-[#090909] shadow-[2px_3px_0_#090909] rotate-2 font-headline-sm italic text-xs font-bold">
                ocean-view terrace
              </div>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#020e25]/10">
                <img
                  alt="Coastal recreation pool and terrace"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  src="/images/campus-pool.jpg"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#020e25] text-[#e4a83b] text-[10px] font-bold uppercase tracking-wider">
                  Lounge &amp; Pool
                </span>
              </div>
              <div className="px-2 pb-1 flex items-center justify-between text-xs font-bold text-[#020e25]">
                <span>Seaside Recovery</span>
                <span className="text-[#795f20]">Occidental Mindoro</span>
              </div>
            </div>

            <div className="rounded-3xl bg-[#090e1a] text-white border border-[#020e25] p-3 tactile-card flex flex-col gap-3">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10">
                <img
                  alt="Aviators Bistro dining hall"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  src="/images/campus-dining.jpg"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#e4a83b] text-[#020e25] text-[10px] font-bold uppercase tracking-wider">
                  3× Daily Meals
                </span>
              </div>
              <div className="px-2 pb-1 flex items-center justify-between text-xs font-bold">
                <span>Aviators Bistro</span>
                <span className="text-[#e4a83b]">Indian &amp; Int&apos;l</span>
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
          04. INTERACTIVE 3D DRIFT WALL SHOWCASE (14+ REAL PHOTOS)
          ========================================== */}
      <section id="gallery" className="w-full bg-[#090e1a] text-white border-b border-[#020e25] pt-14 sm:pt-16 pb-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#e4a83b] block mb-2">
              Real Campus &amp; Flight Wall
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white">
              Inside{" "}
              <span className="font-headline-lg italic font-normal text-[#e4a83b]">
                IP Aviation.
              </span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#a5aab8] max-w-sm">
            Hover over any tile to pause and lift — real photos from our runways, hangars, simulators, and coastal residences.
          </p>
        </div>

        <div className="w-full h-[520px] sm:h-[600px] relative">
          <DriftWall
            items={DRIFT_GALLERY_ITEMS}
            columns={5}
            tileWidth={210}
            tileHeight={140}
            gap={18}
            tilt={16}
            turn={-14}
            perspective={1200}
            depth={120}
            speed={42}
            direction="up"
            variance={0.45}
            parallax={0.6}
            lift={64}
            fade={0.6}
            dim={0.65}
            overlayColor="#090e1a"
          />
        </div>
      </section>

      {/* ==========================================
          05. FILTERABLE TACTILE GALLERY CARDS
          ========================================== */}
      <section className="w-full py-16 sm:py-24 bg-[#f7f4ed]">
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
                { key: "simulators", label: "Simulators" },
                { key: "flightline", label: "Flight Line" },
                { key: "runways", label: "Runways & Coast" },
                { key: "suites", label: "Student Stay" },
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

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
            {visibleGallery.map((item, idx) => {
              const spanClass =
                visibleGallery.length === 1
                  ? "md:col-span-12 h-72 sm:h-96"
                  : visibleGallery.length === 2
                  ? "md:col-span-6 h-64 sm:h-80"
                  : idx % 5 === 0
                  ? "md:col-span-7 h-64 sm:h-80"
                  : idx % 5 === 1
                  ? "md:col-span-5 h-64 sm:h-80"
                  : "md:col-span-4 h-60 sm:h-68";

              return (
                <Reveal key={item.id} delay={(idx % 6) * 50} className={spanClass}>
                  <figure className="group relative w-full h-full rounded-2xl overflow-hidden border border-[#020e25] shadow-[4px_5px_0_#020e25] bg-[#090e1a]">
                    <img
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      src={item.image}
                    />
                  </figure>
                </Reveal>
              );
            })}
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
