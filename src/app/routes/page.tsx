"use client";

import React, { useState } from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";

const WAYPOINT_DESCRIPTIONS: Record<string, string> = {
  RPLC: "Base 01: Laoag Int'l (RPLI) — 2,784m Concrete Runway & ATC",
  RPUM: "Base 02: Mamburao (RPUM) — Ocean-View Coastal Runway",
  SIA: "Fix SIA: Vigan Aerodrome Visual Sector (85 NM)",
  SFE: "Fix SFE: San Fernando VOR 113.1 MHz Corridor",
  CAB: "Fix CAB: Cabanatuan High-Altitude VOR Enroute Sector",
  LUB: "Fix LUB: Lubang Island VOR 112.5 MHz Overwater Hop",
};

const SORTIES = [
  {
    code: "Sortie 01 • Solo",
    nm: "85 NM",
    title: "The Ilocos Coastal Solo",
    route: "RPLI ➔ RPLV (Vigan) ➔ RPLI",
    desc: "Primary solo cross-country emphasizing visual dead reckoning along Highway 2 and the West Philippine Sea coastline, wind correction angle calculation, and uncontrolled CTAF traffic advisories.",
    aircraft: "C172 Analogue / Glass",
    phase: "PPL Module 4",
  },
  {
    code: "Sortie 02 • Commercial",
    nm: "145 NM",
    title: "The Central Luzon Gateway",
    route: "RPLI ➔ RPUS ➔ RPUG (Lingayen)",
    desc: "Transit from coastal plains toward the Cordillera mountain ridges. Cadets master mountain wave turbulence awareness, Class Delta tower handoffs, and San Fernando bay approaches.",
    aircraft: "C172 Garmin G1000",
    phase: "CPL Module 2",
  },
  {
    code: "Sortie 03 • Airline Trunk",
    nm: "285 NM",
    title: "Trans-Archipelago Trunk",
    route: "RPLI (Laoag) ➔ RPUM (Mamburao)",
    desc: "Our crown cross-country sortie linking our dual hubs across the width of Luzon Island into Mindoro. Extended high-altitude enroute navigation with Manila Control (119.3 MHz) radar flight following.",
    aircraft: "Piper PA-23 Aztec / Twin",
    phase: "CPL Multi-Engine IR",
  },
  {
    code: "Sortie 04 • Overwater",
    nm: "120 NM",
    title: "Island Hop & Reef Route",
    route: "RPUM ➔ RPLU (Lubang) ➔ RPUH",
    desc: "Open-water transit navigation above Apo Reef and Verde Island Passage. Deep dive into marine survival briefing protocols, ditching contingencies, and sea-breeze micro-front turbulence handling.",
    aircraft: "C172 G1000 NXi",
    phase: "CPL Advanced XC",
  },
];

export default function RoutesPage() {
  const [filter, setFilter] = useState<string>("all");
  const [selectedWaypoint, setSelectedWaypoint] = useState<string | null>(null);

  const getFixName = () => {
    if (selectedWaypoint && WAYPOINT_DESCRIPTIONS[selectedWaypoint]) {
      return WAYPOINT_DESCRIPTIONS[selectedWaypoint];
    }
    if (filter === "all") return "All 3 Runway Bases Active (Laoag RPLI · Mamburao · Subic Bay)";
    if (filter === "xc-trunk") return "RPLI ➔ RPUM (285 NM Cross-Country Trunk)";
    if (filter === "vfr") return "VFR Coastal Pilotage (Ilocos & Lubang Corridors)";
    if (filter === "ifr") return "IFR Airways & VOR Station Intercepts (W1, W2)";
    return "All Dual-Base Training Sectors Active";
  };

  return (
    <div className="flex flex-col w-full bg-[#f7f4ed] text-[#090909]">
      {/* ==========================================
          01. DARK NAVY HERO HEADER & METRICS
          ========================================== */}
      <section className="w-full bg-[#090e1a] text-[#fffaf3] py-14 sm:py-20 border-b border-[#020e25]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 mb-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-[#e4a83b]/40 text-[11px] font-bold tracking-wider uppercase text-[#e4a83b]">
              <span className="w-2 h-2 rounded-full bg-[#e4a83b] animate-pulse"></span>
              Manila FIR / RPHI
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-[#dcdad1]">
              3 Runway Bases: Laoag · Mamburao · Subic Bay
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-white mb-4">
                Philippine Airspace &amp;{" "}
                <span className="font-headline-lg italic font-normal text-[#e4a83b]">
                  Flight Corridors.
                </span>
              </h1>
              <p className="text-sm sm:text-base text-[#dcdad1] leading-relaxed max-w-2xl">
                Precision aeronautical training across North Luzon and Occidental Mindoro. Engineered to expose cadet aviators to Class C/D controlled radar sequencing and uncongested coastal visual flight corridors.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="w-full lg:w-auto p-5 rounded-2xl bg-[#151b2b] border border-[#e4a83b]/40 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#e4a83b] text-[#020e25] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">flight_takeoff</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#e4a83b] block">
                    Active Operations
                  </span>
                  <div className="text-base font-bold text-white">Laoag &amp; Mamburao Sectors</div>
                  <span className="text-xs text-[#a5aab8]">CAAP Approved Training Corridors</span>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Fast Metrics Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            {[
              { tag: "Training Reach", val: "300+ NM", sub: "Dual-base training radius" },
              { tag: "Runway Network", val: "3 Bases", sub: "Laoag · Mamburao · Subic Bay" },
              { tag: "Reporting Fixes", val: "08 Fixes", sub: "VOR, DME & GNSS waypoints" },
              { tag: "Exposure", val: "100%", sub: "Radar sequencing & coastal VFR" },
            ].map((m) => (
              <div
                key={m.tag}
                className="p-5 rounded-xl bg-[#151b2b] border border-white/15 flex flex-col justify-between"
              >
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#e4a83b] block mb-2">
                  {m.tag}
                </span>
                <div className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-1">
                  {m.val}
                </div>
                <span className="text-xs text-[#a5aab8]">{m.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          02. INTERACTIVE AERONAUTICAL MAP & DISPATCH LOG
          ========================================== */}
      <section className="w-full py-14 sm:py-20 bg-[#f7f4ed] border-b border-[#d8d4ca]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* MAP DISPLAY (8 COLS) */}
            <div className="lg:col-span-8 bg-[#fffaf3] rounded-2xl border border-[#020e25] shadow-[4px_5px_0_#020e25] overflow-hidden flex flex-col">
              {/* Map Header & Filters */}
              <div className="px-5 py-4 bg-[#090e1a] text-white flex flex-wrap items-center justify-between gap-3 border-b border-[#020e25]">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[#e4a83b] text-[20px]">explore</span>
                  <span className="text-sm font-bold tracking-tight">Philippine Flight Sector Visualizer</span>
                  <span className="px-2 py-0.5 rounded-full bg-white/10 text-[#e4a83b] text-[10px] font-bold uppercase tracking-wider">
                    WAC 2724
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5" id="route-filters">
                  {[
                    { id: "all", label: "All Sectors" },
                    { id: "xc-trunk", label: "XC Trunk (285 NM)" },
                    { id: "vfr", label: "VFR Coastal" },
                    { id: "ifr", label: "IFR Airways" },
                  ].map((btn) => (
                    <button
                      key={btn.id}
                      type="button"
                      onClick={() => {
                        setFilter(btn.id);
                        setSelectedWaypoint(null);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        filter === btn.id
                          ? "bg-[#e4a83b] text-[#020e25]"
                          : "bg-white/10 text-[#dcdad1] hover:bg-white/20"
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Vector Aeronautical Map Canvas */}
              <div className="w-full overflow-x-auto bg-[#e8eff4]">
                <div className="relative w-full min-w-[540px] md:min-w-full h-[460px] sm:h-[520px] bg-[#e8eff4] overflow-hidden select-none">
                  <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern height="40" id="airspace-grid" patternUnits="userSpaceOnUse" width="40">
                        <path d="M 40 0 L 0 0 0 40" fill="none" opacity="0.7" stroke="#cfd9e2" strokeWidth="0.6" />
                      </pattern>
                      <linearGradient id="trunk-grad" x1="0%" x2="100%" y1="0%" y2="100%">
                        <stop offset="0%" stopColor="#b98222" />
                        <stop offset="100%" stopColor="#020e25" />
                      </linearGradient>
                    </defs>

                    <rect fill="url(#airspace-grid)" height="100%" width="100%" />

                    <g fill="#ebe6d8" id="landmass" stroke="#cfc8b6" strokeWidth="1.5">
                      <path d="M 230 40 C 260 40, 310 50, 320 85 C 330 115, 340 180, 335 240 C 330 270, 300 290, 290 320 C 275 350, 280 380, 260 395 C 240 405, 220 385, 210 360 C 195 340, 190 280, 200 230 C 210 180, 215 120, 220 70 Z" />
                      <path d="M 210 360 C 215 375, 220 400, 205 415 C 190 410, 195 385, 200 370 Z" />
                      <path d="M 180 445 C 210 435, 235 460, 240 490 C 240 520, 215 545, 185 540 C 165 520, 160 470, 180 445 Z" />
                      <ellipse cx="145" cy="430" rx="14" ry="7" transform="rotate(-25 145 430)" />
                    </g>

                    <circle cx="225" cy="95" fill="none" opacity="0.6" r="55" stroke="#b98222" strokeDasharray="4 4" strokeWidth="1.2" />
                    <text className="text-[9px] tracking-wider font-bold" fill="#795f20" x="285" y="90">
                      RPLI CTR CLASS D
                    </text>

                    <circle cx="195" cy="470" fill="none" opacity="0.6" r="45" stroke="#020e25" strokeDasharray="3 3" strokeWidth="1.2" />
                    <text className="text-[9px] tracking-wider font-bold" fill="#020e25" x="245" y="475">
                      RPUM SECTOR CLASS G/E
                    </text>

                    <polygon
                      fill="#e4a83b"
                      fillOpacity="0.18"
                      points="260,180 310,195 295,250 250,225"
                      stroke="#b98222"
                      strokeDasharray="2 2"
                      strokeWidth="0.8"
                    />
                    <text className="text-[9px] font-semibold" fill="#795f20" x="256" y="210">
                      CORDILLERA MTNS
                    </text>

                    {/* ROUTE: Laoag to Mamburao Trunk Line */}
                    <g
                      id="route-xc-trunk"
                      style={{ opacity: filter === "all" || filter === "xc-trunk" ? 1 : 0.2, transition: "opacity 0.3s ease" }}
                    >
                      <line
                        stroke="url(#trunk-grad)"
                        strokeDasharray="6 4"
                        strokeLinecap="round"
                        strokeWidth="3"
                        x1="225"
                        x2="195"
                        y1="95"
                        y2="470"
                      />
                      <rect fill="#fffaf3" height="42" rx="6" stroke="#020e25" strokeWidth="1" width="136" x="215" y="268" />
                      <text className="text-[10px] font-bold" fill="#020e25" x="224" y="285">
                        TRUNK XC: 285 NM
                      </text>
                      <text className="text-[9px] font-semibold" fill="#b98222" x="224" y="300">
                        TRK 188° MAG • ETE 1H 48M
                      </text>
                    </g>

                    {/* ROUTE: VFR Coastal */}
                    <g
                      id="route-vfr"
                      style={{ opacity: filter === "all" || filter === "vfr" ? 1 : 0.15, transition: "opacity 0.3s ease" }}
                    >
                      <path d="M 225 95 Q 210 130 215 160 T 225 210" fill="none" stroke="#020e25" strokeDasharray="2 3" strokeWidth="1.8" />
                      <path d="M 195 470 Q 170 450 145 430" fill="none" stroke="#b98222" strokeDasharray="4 2" strokeWidth="2" />
                      <text className="text-[9px] font-semibold" fill="#020e25" x="104" y="418">
                        LUBANG HOP (38 NM)
                      </text>
                    </g>

                    {/* ROUTE: IFR Airways */}
                    <g
                      id="route-ifr"
                      style={{ opacity: filter === "all" || filter === "ifr" ? 1 : 0.15, transition: "opacity 0.3s ease" }}
                    >
                      <line stroke="#525f78" strokeDasharray="2 3" strokeWidth="1.2" x1="225" x2="260" y1="95" y2="340" />
                      <line stroke="#525f78" strokeDasharray="2 3" strokeWidth="1.2" x1="260" x2="195" y1="340" y2="470" />
                      <text className="text-[9px] font-semibold" fill="#525f78" x="245" y="335">
                        AWY W1 (CAB VOR)
                      </text>
                    </g>

                    {/* Interactive Nodes */}
                    <g className="cursor-pointer" onClick={() => setSelectedWaypoint("RPLC")}>
                      <circle cx="225" cy="95" fill="#020e25" r="8" />
                      <circle cx="225" cy="95" fill="none" opacity="0.45" r="13" stroke="#e4a83b" strokeWidth="1.5" />
                      <circle cx="225" cy="95" fill="#e4a83b" r="4" />
                    </g>

                    <g className="cursor-pointer" onClick={() => setSelectedWaypoint("SIA")}>
                      <polygon fill="#b98222" points="215,160 219,152 211,152" />
                      <circle cx="215" cy="155" fill="#ffffff" r="2" />
                    </g>

                    <g className="cursor-pointer" onClick={() => setSelectedWaypoint("SFE")}>
                      <polygon fill="#b98222" points="225,210 229,202 221,202" />
                      <circle cx="225" cy="205" fill="#ffffff" r="2" />
                    </g>

                    <g className="cursor-pointer" onClick={() => setSelectedWaypoint("CAB")}>
                      <polygon fill="#020e25" points="280,310 286,302 274,302" />
                      <circle cx="280" cy="305" fill="#ffffff" r="2" />
                    </g>

                    <g className="cursor-pointer" onClick={() => setSelectedWaypoint("RPUM")}>
                      <circle cx="195" cy="470" fill="#b98222" r="8" />
                      <circle cx="195" cy="470" fill="none" opacity="0.45" r="13" stroke="#020e25" strokeWidth="1.5" />
                      <circle cx="195" cy="470" fill="#ffffff" r="4" />
                    </g>

                    <g className="cursor-pointer" onClick={() => setSelectedWaypoint("LUB")}>
                      <polygon fill="#b98222" points="145,430 150,422 140,422" />
                      <circle cx="145" cy="425" fill="#ffffff" r="2" />
                    </g>
                  </svg>

                  {/* Map Floating Badges */}
                  <div className="absolute top-[74px] left-[242px] bg-[#090e1a] text-white px-3 py-1.5 rounded-lg border border-[#e4a83b]/50 shadow-md pointer-events-none flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#e4a83b]"></span>
                    <div>
                      <div className="text-[9px] font-bold uppercase tracking-wider text-[#e4a83b]">BASE 01 • RPLI</div>
                      <div className="text-[11px] font-bold">Laoag International</div>
                    </div>
                  </div>

                  <div className="absolute bottom-[48px] left-[215px] bg-[#090e1a] text-white px-3 py-1.5 rounded-lg border border-[#e4a83b]/50 shadow-md pointer-events-none flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#e4a83b]"></span>
                    <div>
                      <div className="text-[9px] font-bold uppercase tracking-wider text-[#e4a83b]">BASE 02 • RPUM</div>
                      <div className="text-[11px] font-bold">Mamburao Aerodrome</div>
                    </div>
                  </div>

                  <div className="absolute top-[145px] left-[125px] bg-[#fffaf3]/95 border border-[#d8d4ca] px-2 py-0.5 rounded text-[#020e25] text-[10px] font-semibold shadow-sm">
                    SIA • Vigan (85 NM)
                  </div>
                  <div className="absolute top-[198px] left-[130px] bg-[#fffaf3]/95 border border-[#d8d4ca] px-2 py-0.5 rounded text-[#020e25] text-[10px] font-semibold shadow-sm">
                    SFE • San Fernando (145 NM)
                  </div>
                  <div className="absolute bottom-[98px] left-[55px] bg-[#fffaf3]/95 border border-[#d8d4ca] px-2 py-0.5 rounded text-[#020e25] text-[10px] font-semibold shadow-sm">
                    LUB • Lubang VOR 112.5
                  </div>

                  <div className="absolute bottom-4 right-4 bg-[#fffaf3]/95 backdrop-blur-md border border-[#d8d4ca] p-3 rounded-xl shadow-sm flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-4 text-[9px] font-bold uppercase tracking-wider text-[#62615d]">
                      <span>Sectional Chart</span>
                      <span>MAG VAR 1°W</span>
                    </div>
                    <div className="flex items-center gap-2 pt-2">
                      <span className="text-[10px] text-[#020e25] font-bold">SCALE:</span>
                      <div className="w-24 h-1.5 bg-[#020e25] relative rounded-full">
                        <span className="absolute -top-3.5 left-0 text-[8px] font-semibold text-[#62615d]">0 NM</span>
                        <span className="absolute -top-3.5 right-0 text-[8px] font-semibold text-[#62615d]">100 NM</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Selected Fix Bar */}
              <div className="p-4 sm:p-5 bg-[#eee8dd] border-t border-[#d8d4ca] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[#b98222] text-[22px]">navigation</span>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#795f20] block">
                      Selected Sector Fix (Click map nodes)
                    </span>
                    <span className="text-sm font-bold text-[#020e25]">{getFixName()}</span>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#fffaf3] border border-[#d8d4ca] text-[11px] font-bold text-[#020e25] self-start sm:self-auto">
                  CAAP Air Traffic Service
                </span>
              </div>
            </div>

            {/* RIGHT SIDE: DISPATCH LOG & BRIEFING CARD (4 COLS) */}
            <div className="lg:col-span-4 flex flex-col gap-5">
              <div className="bg-[#fffaf3] border border-[#d8d4ca] p-5 rounded-2xl shadow-sm flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#b98222]">
                    Aeronautical Dispatch
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#fbe2c4] text-[#795f20] text-[10px] font-bold uppercase">
                    ICAO Flight Plan
                  </span>
                </div>

                <h2 className="text-lg font-bold tracking-tight text-[#020e25]">
                  Live Route Dispatch Log
                </h2>

                <div className="bg-[#eee8dd]/80 border border-[#d8d4ca] p-3.5 rounded-xl flex flex-col gap-2 font-mono text-xs">
                  <div className="flex items-center justify-between border-b border-[#d8d4ca] pb-2">
                    <span className="font-bold text-[#020e25]">Callsign: IPA-204</span>
                    <span className="font-bold text-[#b98222]">C172 / G1000 NXi</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div>
                      <span className="text-[10px] text-[#62615d] uppercase block font-sans">Origin (Dep)</span>
                      <span className="font-bold text-[#020e25]">RPLI (Laoag)</span>
                      <span className="text-[10px] text-[#62615d] block font-sans">Elev: 23 FT | Rwy 01/19</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#62615d] uppercase block font-sans">Dest (Arr)</span>
                      <span className="font-bold text-[#020e25]">RPUM (Mamburao)</span>
                      <span className="text-[10px] text-[#62615d] block font-sans">Elev: 10 FT | Rwy 16/34</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#d8d4ca]">
                    <div>
                      <span className="text-[10px] text-[#62615d] uppercase block font-sans">Cruising Level</span>
                      <span className="font-bold text-[#020e25]">6,500 FT (VFR)</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#62615d] uppercase block font-sans">True Airspeed</span>
                      <span className="font-bold text-[#020e25]">110 KIAS • 1h 45m</span>
                    </div>
                  </div>
                </div>

                {/* Enroute Nav Aids */}
                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#62615d]">
                    Enroute Navigation Aids
                  </span>
                  {[
                    { name: "LAO VOR / DME", freq: "115.90 MHz", loc: "Laoag Base" },
                    { name: "IBA VOR / DME", freq: "114.70 MHz", loc: "Iba Radial" },
                    { name: "LUB VOR / DME", freq: "112.50 MHz", loc: "Lubang Gap" },
                  ].map((nav) => (
                    <div
                      key={nav.name}
                      className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#f7f4ed] border border-[#d8d4ca] text-xs"
                    >
                      <span className="font-bold text-[#020e25]">{nav.name}</span>
                      <span className="font-mono font-semibold text-[#b98222]">{nav.freq}</span>
                      <span className="text-[10px] text-[#62615d]">{nav.loc}</span>
                    </div>
                  ))}
                </div>

                {/* Fuel Bar */}
                <div className="bg-[#f7f4ed] border border-[#d8d4ca] p-3.5 rounded-xl flex flex-col gap-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#62615d]">
                      Fuel Burn &amp; Reserves
                    </span>
                    <span className="font-mono font-bold text-[#020e25]">18.5 / 35.0 USG</span>
                  </div>
                  <div className="w-full bg-[#d8d4ca] h-2 rounded-full overflow-hidden">
                    <div className="bg-[#e4a83b] h-full rounded-full" style={{ width: "53%" }}></div>
                  </div>
                  <span className="text-[11px] text-[#62615d]">
                    ICAO Day VFR 45-min reserve exceeded by 1h 10m.
                  </span>
                </div>

                <Link
                  href="/admissions"
                  className="w-full py-2.5 px-4 rounded-full bg-[#090e1a] text-white hover:bg-[#e4a83b] hover:text-[#020e25] text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-[16px]">flight</span>
                  <span>Request Full Syllabus &amp; Route Guide</span>
                </Link>
              </div>

              {/* Pre-Flight Briefings Card */}
              <div className="bg-[#fffaf3] rounded-2xl border border-[#d8d4ca] shadow-sm overflow-hidden flex flex-col">
                <div className="relative h-44 w-full">
                  <img
                    className="w-full h-full object-cover"
                    alt="Flight cadets in ground training briefing room reviewing navigation charts"
                    src="/images/campus-study.png"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090e1a]/85 via-transparent to-transparent flex items-end p-4">
                    <span className="text-[#e4a83b] text-[10px] font-bold tracking-widest uppercase">
                      Flight Dispatch &amp; Pre-Flight Operations
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-[#020e25] mb-1">Pre-Flight Sortie Briefings</h3>
                  <p className="text-xs text-[#62615d] leading-relaxed">
                    Cadets review METAR crosswinds, NOTAMs, and fuel reserves side-by-side with certified flight instructors prior to engine start.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          03. DUAL-BASE STRATEGIC ADVANTAGE (REAL SATELLITE RUNWAYS)
          ========================================== */}
      <section className="w-full py-16 sm:py-20 bg-[#fffaf3] border-b border-[#d8d4ca]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#b98222] block mb-2">
              Dual Hub Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#020e25] mb-3">
              The Dual-Base Strategic{" "}
              <span className="font-headline-lg italic font-normal text-[#b98222]">
                Advantage.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#62615d] leading-relaxed">
              Most academies restrict students to a single congested circuit. IP Aviation pairs an international commercial airport in Laoag with an uncongested coastal runway in Mamburao.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* BASE 01: LAOAG INTERNATIONAL */}
            <Reveal className="lg:col-span-6 bg-[#f7f4ed] rounded-2xl border border-[#020e25] tactile-card overflow-hidden flex flex-col justify-between">
              <div>
                <div className="relative h-64 w-full overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    alt="Laoag International Airport (RPLI) 2,784m concrete runway satellite view in Northern Luzon, Philippines"
                    src="/images/runway-laoag.jpg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090e1a]/75 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-[#090e1a]/90 text-[#e4a83b] border border-[#e4a83b]/40 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md">
                      Base 01 • North Luzon
                    </span>
                  </div>
                  <div className="absolute bottom-4 right-4">
                    <span className="px-3 py-1 rounded-full bg-[#e4a83b] text-[#020e25] text-[10px] font-bold uppercase tracking-wider">
                      2,784 m Concrete Runway
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col gap-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#b98222]">
                      International Airport
                    </span>
                    <h3 className="text-2xl font-bold text-[#020e25] mt-1">
                      Laoag International (RPLI)
                    </h3>
                    <p className="text-xs sm:text-sm text-[#62615d] leading-relaxed mt-2">
                      Located in Northern Luzon, Laoag International Airport offers a long 2,784-metre concrete runway, established ATC services, and real-world international airport procedures from the early stages of training.
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    <div className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-[#b98222] text-[20px] mt-0.5">radar</span>
                      <div>
                        <span className="text-sm font-bold text-[#020e25] block">Established ATC &amp; International Procedures</span>
                        <p className="text-xs text-[#62615d]">Real airport procedures, international ATC communication, take-offs, landings, and flight coordination.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-[#b98222] text-[20px] mt-0.5">straighten</span>
                      <div>
                        <span className="text-sm font-bold text-[#020e25] block">2,784-Meter Concrete Runway (01/19)</span>
                        <p className="text-xs text-[#62615d]">Capable of single &amp; multi-engine training with generous runway safety margins.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-[#b98222] text-[20px] mt-0.5">schedule</span>
                      <div>
                        <span className="text-sm font-bold text-[#020e25] block">Less Congested Scheduling</span>
                        <p className="text-xs text-[#62615d]">Lower waiting times compared to metropolitan hubs for more efficient flight training hours.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <div className="p-3.5 bg-[#090e1a] text-white rounded-xl flex items-center justify-between text-xs">
                  <span className="font-bold uppercase tracking-wider text-[#e4a83b]">Primary Phase</span>
                  <span className="font-semibold">Month 01–03 • PPL Foundation &amp; C152/C172</span>
                </div>
              </div>
            </Reveal>

            {/* BASE 02: MAMBURAO AIRPORT */}
            <Reveal delay={100} className="lg:col-span-6 bg-[#f7f4ed] rounded-2xl border border-[#020e25] tactile-card overflow-hidden flex flex-col justify-between">
              <div>
                <div className="relative h-64 w-full overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    alt="Mamburao Airport (RPUM) ocean-view coastal runway satellite view in Occidental Mindoro, Philippines"
                    src="/images/runway-mamburao.jpg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090e1a]/75 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-[#090e1a]/90 text-[#e4a83b] border border-[#e4a83b]/40 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md">
                      Base 02 • Occidental Mindoro
                    </span>
                  </div>
                  <div className="absolute bottom-4 right-4">
                    <span className="px-3 py-1 rounded-full bg-[#e4a83b] text-[#020e25] text-[10px] font-bold uppercase tracking-wider">
                      Ocean-View Runway
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col gap-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#b98222]">
                      Coastal Training Satellite
                    </span>
                    <h3 className="text-2xl font-bold text-[#020e25] mt-1">
                      Mamburao Airport (RPUM)
                    </h3>
                    <p className="text-xs sm:text-sm text-[#62615d] leading-relaxed mt-2">
                      Located along the scenic western coastline of Occidental Mindoro. Less congested coastal concrete runway ideal for rapid circuit practice, cross-country flights, coastal navigation, and visual flying.
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    <div className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-[#b98222] text-[20px] mt-0.5">timer</span>
                      <div>
                        <span className="text-sm font-bold text-[#020e25] block">Zero Ground Delays &amp; High Sortie Rate</span>
                        <p className="text-xs text-[#62615d]">Uncongested airspace lets cadets execute rapid circuits, visual approaches, and go-arounds.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-[#b98222] text-[20px] mt-0.5">air</span>
                      <div>
                        <span className="text-sm font-bold text-[#020e25] block">Coastal Navigation &amp; Night Ops</span>
                        <p className="text-xs text-[#62615d]">15 hours night flying and 80 hours CPL cross-country / navigation on Cessna 172.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-[#b98222] text-[20px] mt-0.5">wb_sunny</span>
                      <div>
                        <span className="text-sm font-bold text-[#020e25] block">Sheltered Coastal Microclimate</span>
                        <p className="text-xs text-[#62615d]">Favourable flying weather supporting consistent flying days year-round.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <div className="p-3.5 bg-[#090e1a] text-white rounded-xl flex items-center justify-between text-xs">
                  <span className="font-bold uppercase tracking-wider text-[#e4a83b]">Primary Phase</span>
                  <span className="font-semibold">Month 04–08 • CPL / IR &amp; Night Flying</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ==========================================
          04. CAAP-SANCTIONED CROSS-COUNTRY SORTIES
          ========================================== */}
      <section className="w-full py-16 sm:py-20 bg-[#f7f4ed] border-b border-[#d8d4ca]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#b98222] block mb-2">
                Syllabus Flight Tracks
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#020e25]">
                CAAP-Sanctioned Cross-Country{" "}
                <span className="font-headline-lg italic font-normal text-[#b98222]">
                  Sorties.
                </span>
              </h2>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-[#fbe2c4] border border-[#b98222]/30 text-xs font-bold text-[#795f20] self-start md:self-auto">
              CPL &amp; IR Required Hours Included
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {SORTIES.map((s) => (
              <div
                key={s.code}
                className="bg-[#fffaf3] border border-[#d8d4ca] p-5 rounded-2xl tactile-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-[#b98222] mb-3">
                    <span className="uppercase tracking-wider">{s.code}</span>
                    <span className="font-mono bg-[#eee8dd] text-[#020e25] px-2 py-0.5 rounded">{s.nm}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#020e25] mb-1">{s.title}</h3>
                  <div className="text-[11px] font-mono font-semibold text-[#795f20] mb-3">{s.route}</div>
                  <p className="text-xs text-[#62615d] leading-relaxed mb-4">{s.desc}</p>
                </div>

                <div className="pt-3 border-t border-[#d8d4ca] flex flex-col gap-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#62615d]">Aircraft:</span>
                    <span className="font-bold text-[#020e25]">{s.aircraft}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#62615d]">Phase:</span>
                    <span className="font-bold text-[#b98222]">{s.phase}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          05. WEATHER RESILIENCE & METAR TELEMETRY (DARK BREAK)
          ========================================== */}
      <section className="w-full py-16 sm:py-20 bg-[#090e1a] text-[#fffaf3] border-b border-[#020e25]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 flex flex-col gap-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#e4a83b] block mb-2">
                  Atmospheric Resilience
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white mb-3">
                  Dual-Monsoon Weather{" "}
                  <span className="font-headline-lg italic font-normal text-[#e4a83b]">
                    Continuity.
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-[#dcdad1] leading-relaxed">
                  Single-base academies suffer seasonal monsoon groundings. IP Aviation’s North Luzon and Mindoro corridor leverages contrasting microclimates for consistent flying days.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#151b2b] border border-white/15 flex items-start gap-3">
                <span className="material-symbols-outlined text-[#e4a83b] text-[22px] mt-0.5">cyclone</span>
                <div>
                  <h3 className="text-sm font-bold text-white mb-1">Southwest Monsoon (Habagat)</h3>
                  <p className="text-xs text-[#a5aab8] leading-relaxed">
                    When Habagat brings coastal rain to Mindoro, North Luzon (Laoag) sits in the dry rain-shadow of the Central Cordilleras with CAVOK flying conditions.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#151b2b] border border-white/15 flex items-start gap-3">
                <span className="material-symbols-outlined text-[#e4a83b] text-[22px] mt-0.5">air</span>
                <div>
                  <h3 className="text-sm font-bold text-white mb-1">Northeast Monsoon (Amihan)</h3>
                  <p className="text-xs text-[#a5aab8] leading-relaxed">
                    When Amihan surges through North Luzon, training shifts seamlessly down to Occidental Mindoro (Mamburao) with clear skies and calm bay waters.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-4">
              <div className="bg-[#151b2b] border border-[#e4a83b]/30 p-5 rounded-2xl flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span className="text-xs font-bold uppercase tracking-wider text-white">
                      Simulated Base Telemetry Feeds
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[#a5aab8]">AUTO REPORT UTC+8</span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#090e1a] border border-white/10 font-mono text-xs flex flex-col gap-1.5">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-[#e4a83b]">RPLI • LAOAG INTL</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-sans font-bold">
                      CAVOK / VFR OPEN
                    </span>
                  </div>
                  <div className="text-[#dcdad1] text-[11px] break-all">
                    METAR RPLI 180600Z 02008KT 9999 FEW025 31/22 Q1012 NOSIG=
                  </div>
                  <div className="flex flex-wrap gap-4 pt-1 text-[11px] text-[#a5aab8] font-sans">
                    <span>Wind: 020° @ 8 kts</span>
                    <span>Vis: 10+ km</span>
                    <span>QNH: 1012 hPa</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#090e1a] border border-white/10 font-mono text-xs flex flex-col gap-1.5">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-[#e4a83b]">RPUM • MAMBURAO COASTAL</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-sans font-bold">
                      CAVOK / UNRESTRICTED
                    </span>
                  </div>
                  <div className="text-[#dcdad1] text-[11px] break-all">
                    METAR RPUM 180600Z 27010KT CAVOK 30/23 Q1011 SKC=
                  </div>
                  <div className="flex flex-wrap gap-4 pt-1 text-[11px] text-[#a5aab8] font-sans">
                    <span>Wind: 270° @ 10 kts</span>
                    <span>Sky: Clear (SKC)</span>
                    <span>QNH: 1011 hPa</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#090e1a] border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#a5aab8] block">
                      Training Syllabus Velocity
                    </span>
                    <span className="text-sm font-bold text-white">9 to 12 Months to CPL / IR</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#e4a83b] text-[#020e25] text-xs font-bold">
                    200 Logged Hrs
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          06. FLIGHT OPERATIONS & WARM PEACH CTA
          ========================================== */}
      <section className="w-full py-16 sm:py-20 bg-[#f7f4ed] border-b border-[#d8d4ca]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#020e25] shadow-[4px_5px_0_#020e25] relative">
              <img
                className="w-full h-[380px] object-cover"
                alt="Single-engine training aircraft cockpit overlooking coastal Philippine runway"
                src="/images/dispatch-readiness.jpg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090e1a]/85 via-transparent to-transparent flex items-end p-6">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#e4a83b] block mb-1">
                    Real-World Cockpit Readiness
                  </span>
                  <div className="text-xl font-bold text-white">
                    Where Mission Planning Becomes Muscle Memory
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#b98222]">
                Operations Standard
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#020e25]">
                CAAP Dispatch &amp;{" "}
                <span className="font-headline-lg italic font-normal text-[#b98222]">
                  Flight Readiness.
                </span>
              </h2>
              <p className="text-sm text-[#62615d] leading-relaxed">
                Every sortie is planned to professional airline standards, combining structured ground briefings, meteorological checks, and CAAP-compliant logbook verification.
              </p>

              <div className="flex flex-col gap-3 mt-1">
                {[
                  {
                    icon: "satellite_alt",
                    title: "Flight Following & ATC Coordination",
                    desc: "Real-world radio telephony and radar coordination across Laoag and Mindoro sectors.",
                  },
                  {
                    icon: "group",
                    title: "Structured Small Batches",
                    desc: "One-on-one pre-flight weather briefings and post-flight instructor debriefs.",
                  },
                  {
                    icon: "verified",
                    title: "CAAP & DGCA Audit-Ready Logs",
                    desc: "Logged flight hours structured for smooth Indian DGCA licence conversion.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="p-4 rounded-xl bg-[#fffaf3] border border-[#d8d4ca] flex items-start gap-3"
                  >
                    <span className="material-symbols-outlined text-[#b98222] text-[22px] mt-0.5">
                      {item.icon}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#020e25]">{item.title}</h3>
                      <p className="text-xs text-[#62615d]">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WARM PEACH CLOSING CTA */}
      <section className="w-full py-16 sm:py-20 bg-[#fbe2c4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#090e1a] text-[#e4a83b] text-[11px] font-bold uppercase tracking-widest mb-4">
            3 Runway Bases • Laoag · Mamburao · Subic Bay
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#020e25] mb-3">
            Ready to Chart Your Course Across{" "}
            <span className="font-headline-lg italic font-normal text-[#795f20]">
              Philippine Skies?
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#4a3a28] max-w-2xl mb-7">
            Review our transparent USD 55,000 – 65,000 CPL + IR tuition packages or connect directly with our India &amp; Philippines admissions team.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link
              href="/admissions"
              className="inline-flex items-center justify-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#e4a83b] text-[#020e25] text-sm font-bold tracking-wide border border-[#020e25] shadow-[4px_5px_0_#020e25] hover:-translate-y-0.5 transition-all group"
            >
              <span>Explore Tuition &amp; Admissions</span>
              <span className="w-8 h-8 rounded-full bg-[#020e25] text-white flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                <span className="material-symbols-outlined text-[16px]">north_east</span>
              </span>
            </Link>
            <Link
              href="/#contact"
              className="px-6 py-3 rounded-full bg-[#fffaf3] text-[#020e25] border border-[#020e25] text-sm font-bold hover:bg-[#020e25] hover:text-white transition-all"
            >
              Book Route Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
