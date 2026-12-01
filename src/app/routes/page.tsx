"use client";

import React, { useState } from "react";

const WAYPOINT_DESCRIPTIONS: Record<string, string> = {
  RPLC: "Base 01: Laoag Int'l (RPLI) — 2,784m Concrete Runway & ATC",
  RPUM: "Base 02: Mamburao (RPUM) — Ocean-View Coastal Runway",
  SIA: "Fix SIA: Vigan Aerodrome Visual Sector (85 NM)",
  SFE: "Fix SFE: San Fernando VOR 113.1 MHz Corridor",
  CAB: "Fix CAB: Cabanatuan High-Altitude VOR Enroute Sector",
  LUB: "Fix LUB: Lubang Island VOR 112.5 MHz Overwater Hop"
};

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
    <div className="flex flex-col w-full">
<div className="flex flex-col w-full">
{/*  AIRSPACE TELEMETRY OVERVIEW & EDITORIAL TITLE  */}
<section className="w-full px-gutter-mobile lg:px-gutter max-w-6xl mx-auto pt-space-lg pb-space-md">
<div className="flex flex-col gap-space-sm mb-space-md">
<div className="flex flex-wrap items-center gap-space-xs text-secondary">
<span className="inline-flex items-center gap-1.5 px-space-sm py-1 rounded bg-secondary-container/30 text-secondary font-label-caps text-label-caps uppercase tracking-widest">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
          Manila FIR / RPHI
        </span>
<span className="text-outline-variant font-label-caps text-label-caps">•</span>
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">Dual ATO Base Radials</span>
<span className="text-outline-variant font-label-caps text-label-caps">•</span>
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">CAAP Approved Cross-Country Corridors</span>
</div>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md items-end">
<div className="lg:col-span-8 flex flex-col gap-space-xs">
<h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
            Navigating the Archipelago: <br className="hidden sm:inline"/>Philippine Airspace &amp; Flight Corridors.
          </h1>
<p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl">
            Precision aeronautical training across North Luzon and Occidental Mindoro. Dual-base geography engineered to expose cadet aviators to Class A/C controlled radar sequencing and unrestricted coastal visual flight corridors.
          </p>
</div>
<div className="lg:col-span-4 flex lg:justify-end gap-space-sm">
<div className="bg-surface-container p-space-md rounded-xl flex items-center gap-space-sm w-full lg:w-auto shadow-sm">
<span className="material-symbols-outlined text-secondary text-[28px]">flight_takeoff</span>
<div>
<div className="font-label-caps text-label-caps text-secondary uppercase">Active Operations</div>
<div className="font-title-md text-title-md text-primary font-semibold">14 Aircraft Airborne</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">Laoag &amp; Mamburao Sectors</div>
</div>
</div>
</div>
</div>
</div>
{/*  FAST METRICS BAR  */}
<div className="grid grid-cols-2 lg:grid-cols-4 gap-space-sm mt-space-sm">
<div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-md rounded-xl shadow-sm flex flex-col gap-1">
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Training Reach</span>
<div className="font-headline-md text-headline-md text-primary">300<span className="font-headline-sm text-headline-sm text-secondary font-light">+</span> <span className="font-label-md text-label-md text-on-surface-variant font-normal">NM</span></div>
<span className="font-body-sm text-body-sm text-on-surface-variant">Dual-base training radius</span>
</div>
<div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-md rounded-xl shadow-sm flex flex-col gap-1">
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Permanent Hubs</span>
<div className="font-headline-md text-headline-md text-primary">02 <span className="font-label-md text-label-md text-secondary font-semibold">ATO Bases</span></div>
<span className="font-body-sm text-body-sm text-on-surface-variant">RPLC (Laoag) &amp; RPUM (Mamburao)</span>
</div>
<div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-md rounded-xl shadow-sm flex flex-col gap-1">
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Approved Reporting</span>
<div className="font-headline-md text-headline-md text-primary">08 <span className="font-label-md text-label-md text-on-surface-variant font-normal">Waypoints</span></div>
<span className="font-body-sm text-body-sm text-on-surface-variant">VOR, DME &amp; GNSS fixes</span>
</div>
<div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-md rounded-xl shadow-sm flex flex-col gap-1">
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Curriculum Exposure</span>
<div className="font-headline-md text-headline-md text-primary">100%</div>
<span className="font-body-sm text-body-sm text-secondary font-medium">Radar sequencing &amp; visual coastal</span>
</div>
</div>
</section>
{/*  INTERACTIVE AERONAUTICAL MAP & FLIGHT STRIP LOG  */}
<section className="w-full px-gutter-mobile lg:px-gutter max-w-6xl mx-auto py-space-md">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md items-start">
{/*  MAP DISPLAY (8 COLS)  */}
<div className="lg:col-span-8 bg-surface-container-lowest rounded-2xl border border-[#d8d4ca] shadow-sm overflow-hidden flex flex-col">
{/*  Map Utility Header  */}
<div className="px-space-md py-space-sm bg-surface-container-low flex flex-wrap items-center justify-between gap-space-sm">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-primary text-[20px]">explore</span>
<span className="font-title-md text-title-md text-primary font-semibold">Philippine Flight Sector Visualizer</span>
<span className="px-2 py-0.5 rounded-full bg-secondary/15 text-secondary font-label-caps text-label-caps uppercase">WAC 2724/ICAO</span>
</div>
{/*  Filter Pills  */}
<div className="flex flex-wrap items-center gap-1.5" id="route-filters">
<button className={`route-filter-btn px-space-md py-space-xs rounded-lg font-label-md text-label-md transition-all ${filter === "all" ? "bg-primary text-on-primary shadow-sm" : "bg-surface-container text-on-surface hover:bg-surface-container-high"}`} onClick={() => setFilter("all")} data-filter="all">All Sectors</button>
<button className={`route-filter-btn px-space-md py-space-xs rounded-lg font-label-md text-label-md transition-all ${filter === "xc-trunk" ? "bg-primary text-on-primary shadow-sm" : "bg-surface-container text-on-surface hover:bg-surface-container-high"}`} onClick={() => setFilter("xc-trunk")} data-filter="xc-trunk">XC Trunk (285 NM)</button>
<button className={`route-filter-btn px-space-md py-space-xs rounded-lg font-label-md text-label-md transition-all ${filter === "vfr" ? "bg-primary text-on-primary shadow-sm" : "bg-surface-container text-on-surface hover:bg-surface-container-high"}`} onClick={() => setFilter("vfr")} data-filter="vfr">VFR Coastal</button>
<button className={`route-filter-btn px-space-md py-space-xs rounded-lg font-label-md text-label-md transition-all ${filter === "ifr" ? "bg-primary text-on-primary shadow-sm" : "bg-surface-container text-on-surface hover:bg-surface-container-high"}`} onClick={() => setFilter("ifr")} data-filter="ifr">IFR Airways</button>
</div>
</div>
{/*  Vector Aeronautical Map Canvas  */}
<div className="w-full overflow-x-auto bg-[#EBF1F5]">
<div className="relative w-full min-w-[540px] md:min-w-full h-[480px] sm:h-[540px] bg-[#EBF1F5] overflow-hidden select-none">
{/*  Subtle Topographic & Water Pattern  */}
<svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
<defs>
<pattern height="40" id="airspace-grid" patternUnits="userSpaceOnUse" width="40">
<path d="M 40 0 L 0 0 0 40" fill="none" opacity="0.6" stroke="#D3DCE3" stroke-width="0.5"></path>
</pattern>
{/*  Compass Rose Filter  */}
<linearGradient id="trunk-grad" x1="0%" x2="100%" y1="0%" y2="100%">
<stop offset="0%" stop-color="#745b1c"></stop>
<stop offset="100%" stop-color="#020e25"></stop>
</linearGradient>
</defs>
{/*  Coordinate Grid  */}
<rect fill="url(#airspace-grid)" height="100%" width="100%"></rect>
{/*  Stylized Luzon & Occidental Mindoro Landmass Vectors  */}
<g fill="#E8E4D8" id="landmass" stroke="#D7D1C1" stroke-width="1.5">
{/*  North Luzon Cape Bojeador to Lingayen  */}
<path d="M 230 40 
                       C 260 40, 310 50, 320 85 
                       C 330 115, 340 180, 335 240
                       C 330 270, 300 290, 290 320
                       C 275 350, 280 380, 260 395
                       C 240 405, 220 385, 210 360
                       C 195 340, 190 280, 200 230
                       C 210 180, 215 120, 220 70 Z"></path>
{/*  Subic / Bataan Peninsula  */}
<path d="M 210 360 C 215 375, 220 400, 205 415 C 190 410, 195 385, 200 370 Z"></path>
{/*  Mindoro Island (Base 2 Mamburao)  */}
<path d="M 180 445 
                       C 210 435, 235 460, 240 490 
                       C 240 520, 215 545, 185 540 
                       C 165 520, 160 470, 180 445 Z"></path>
{/*  Lubang Island  */}
<ellipse cx="145" cy="430" rx="14" ry="7" transform="rotate(-25 145 430)"></ellipse>
</g>
{/*  Airspace CTR / TMA Circular Boundaries  */}
<circle cx="225" cy="95" fill="none" opacity="0.5" r="55" stroke="#745b1c" stroke-dasharray="4 4" stroke-width="1"></circle>
<text className="font-label-caps text-[9px] tracking-wider font-semibold" fill="#745b1c" x="285" y="90">RPLC CTR CLASS D</text>
<circle cx="195" cy="470" fill="none" opacity="0.6" r="45" stroke="#525f78" stroke-dasharray="3 3" stroke-width="1"></circle>
<text className="font-label-caps text-[9px] tracking-wider font-semibold" fill="#525f78" x="245" y="475">RPUM SECTOR CLASS G/E</text>
{/*  Baguio / Mountain Restricted Sector  */}
<polygon fill="#ffdb90" fill-opacity="0.15" points="260,180 310,195 295,250 250,225" stroke="#745b1c" stroke-dasharray="2 2" stroke-width="0.75"></polygon>
<text className="font-label-caps text-[9px] font-medium" fill="#745b1c" x="260" y="210">CORDILLERA MTNS</text>
{/*  ROUTE: Laoag to Mamburao Trunk Line (285 NM)  */}
<g className="transition-opacity duration-300" id="route-xc-trunk" style={{ opacity: filter === "all" || filter === "xc-trunk" ? 1 : 0.2, transition: "opacity 0.3s ease" }}>
<line stroke="url(#trunk-grad)" stroke-dasharray="6 4" stroke-linecap="round" stroke-width="3" x1="225" x2="195" y1="95" y2="470"></line>
{/*  Route Distance & Heading Annotation Box  */}
<rect fill="#ffffff" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.05))" height="42" rx="4" stroke="#c5c6ce" stroke-width="1" width="130" x="215" y="270"></rect>
<text className="font-label-caps text-[10px] font-semibold" fill="#020e25" x="225" y="287">TRUNK XC: 285 NM</text>
<text className="font-body-sm text-[9px]" fill="#745b1c" x="225" y="302">TRK 188° MAG • ETE 1H 48M</text>
</g>
{/*  ROUTE: VFR Coastal Training Sorties  */}
<g className="transition-opacity duration-300" id="route-vfr" style={{ opacity: filter === "all" || filter === "vfr" ? 1 : 0.15, transition: "opacity 0.3s ease" }}>
{/*  Laoag - Vigan - San Fernando Coastal Run  */}
<path d="M 225 95 Q 210 130 215 160 T 225 210" fill="none" stroke="#020e25" stroke-dasharray="2 3" stroke-width="1.8"></path>
{/*  Mamburao - Lubang Island Hop  */}
<path d="M 195 470 Q 170 450 145 430" fill="none" stroke="#745b1c" stroke-dasharray="4 2" stroke-width="2"></path>
{/*  Lubang text  */}
<text className="font-label-caps text-[9px]" fill="#1c1c17" x="110" y="420">LUBANG HOP (38 NM)</text>
</g>
{/*  ROUTE: IFR Enroute Airways (W1, W2)  */}
<g className="transition-opacity duration-300" id="route-ifr" style={{ opacity: filter === "all" || filter === "ifr" ? 1 : 0.15, transition: "opacity 0.3s ease" }}>
<line stroke="#75777e" stroke-dasharray="1 3" stroke-width="1" x1="225" x2="260" y1="95" y2="340"></line>
<line stroke="#75777e" stroke-dasharray="1 3" stroke-width="1" x1="260" x2="195" y1="340" y2="470"></line>
<text className="font-label-caps text-[9px]" fill="#75777e" x="245" y="335">AWY W1 (CAB VOR)</text>
</g>
{/*  Waypoints and Bases (Interactive Nodes)  */}
{/*  BASE 1: LAOAG (RPLC)  */}
<g className="cursor-pointer group" onClick={() => setSelectedWaypoint("RPLC")}>
<circle cx="225" cy="95" fill="#020e25" r="8"></circle>
<circle className="animate-ping" cx="225" cy="95" fill="none" opacity="0.3" r="14" stroke="#745b1c" stroke-width="2"></circle>
<circle cx="225" cy="95" fill="#ffffff" r="4"></circle>
</g>
{/*  WAYPOINT: VIGAN (SIA)  */}
<g className="cursor-pointer" onClick={() => setSelectedWaypoint("SIA")}>
<polygon fill="#745b1c" points="215,160 219,152 211,152"></polygon>
<circle cx="215" cy="155" fill="#ffffff" r="2"></circle>
</g>
{/*  WAYPOINT: SAN FERNANDO (SFE)  */}
<g className="cursor-pointer" onClick={() => setSelectedWaypoint("SFE")}>
<polygon fill="#745b1c" points="225,210 229,202 221,202"></polygon>
<circle cx="225" cy="205" fill="#ffffff" r="2"></circle>
</g>
{/*  WAYPOINT: CABANATUAN (CAB VOR)  */}
<g className="cursor-pointer" onClick={() => setSelectedWaypoint("CAB")}>
<polygon fill="#020e25" points="280,310 286,302 274,302"></polygon>
<circle cx="280" cy="305" fill="#ffffff" r="2"></circle>
</g>
{/*  BASE 2: MAMBURAO (RPUM)  */}
<g className="cursor-pointer group" onClick={() => setSelectedWaypoint("RPUM")}>
<circle cx="195" cy="470" fill="#745b1c" r="8"></circle>
<circle className="animate-ping" cx="195" cy="470" fill="none" opacity="0.3" r="14" stroke="#020e25" stroke-width="2"></circle>
<circle cx="195" cy="470" fill="#ffffff" r="4"></circle>
</g>
{/*  WAYPOINT: LUBANG (LUB VOR)  */}
<g className="cursor-pointer" onClick={() => setSelectedWaypoint("LUB")}>
<polygon fill="#745b1c" points="145,430 150,422 140,422"></polygon>
<circle cx="145" cy="425" fill="#ffffff" r="2"></circle>
</g>
</svg>
{/*  Floating Badges on Map for Bases  */}
<div className="absolute top-[80px] left-[242px] bg-primary text-on-primary px-2.5 py-1 rounded shadow-md pointer-events-none flex items-center gap-1.5">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
<div>
<div className="font-label-caps text-[10px] tracking-wider">BASE 01 • RPLC</div>
<div className="font-body-sm text-[11px] font-semibold text-secondary-fixed">Laoag International</div>
</div>
</div>
<div className="absolute bottom-[60px] left-[215px] bg-primary text-on-primary px-2.5 py-1 rounded shadow-md pointer-events-none flex items-center gap-1.5">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed"></span>
<div>
<div className="font-label-caps text-[10px] tracking-wider">BASE 02 • RPUM</div>
<div className="font-body-sm text-[11px] font-semibold text-secondary-fixed">Mamburao Aerodrome</div>
</div>
</div>
<div className="absolute top-[145px] left-[135px] bg-surface-container-lowest/90 px-2 py-0.5 rounded shadow-sm text-on-surface font-label-caps text-[10px]">
            SIA • Vigan (85 NM)
          </div>
<div className="absolute top-[200px] left-[140px] bg-surface-container-lowest/90 px-2 py-0.5 rounded shadow-sm text-on-surface font-label-caps text-[10px]">
            SFE • San Fernando (145 NM)
          </div>
<div className="absolute bottom-[105px] left-[65px] bg-surface-container-lowest/90 px-2 py-0.5 rounded shadow-sm text-on-surface font-label-caps text-[10px]">
            LUB • Lubang VOR 112.5
          </div>
{/*  Compass Rose / Scale Legend  */}
<div className="absolute bottom-4 right-4 bg-surface-container-lowest/90 backdrop-blur-md p-3 rounded-lg shadow-sm flex flex-col gap-1 text-on-surface">
<div className="flex items-center justify-between text-on-surface-variant font-label-caps text-[9px] uppercase tracking-wider">
<span>Sectional Chart</span>
<span>MAG VAR 1°W</span>
</div>
<div className="flex items-center gap-2 pt-1">
<span className="font-label-caps text-[10px] text-primary font-bold">SCALE:</span>
<div className="w-24 h-1.5 bg-primary relative flex justify-between">
<span className="absolute -top-3.5 left-0 font-label-caps text-[8px] text-on-surface-variant">0 NM</span>
<span className="absolute -top-3.5 right-0 font-label-caps text-[8px] text-on-surface-variant">100 NM</span>
</div>
</div>
</div>
</div>
</div>
{/*  Interactive Map Controls Drawer  */}
<div className="p-space-md bg-surface-container-low flex flex-col sm:flex-row items-center justify-between gap-space-sm">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[22px]">navigation</span>
<div className="text-on-surface">
<span className="font-label-caps text-label-caps text-secondary uppercase block">Selected Sector Fix</span>
<span className="font-title-md text-title-md font-semibold text-primary" id="selected-fix-name">{getFixName()}</span>
</div>
</div>
<div className="text-right flex items-center gap-2">
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Airspace Authority:</span>
<span className="px-2 py-0.5 rounded bg-surface-container text-primary font-label-caps text-label-caps font-semibold">CAAP Air Traffic Service</span>
</div>
</div>
</div>
{/*  RIGHT SIDE: FLIGHT STRIP & NAV LOG (4 COLS)  */}
<div className="lg:col-span-4 flex flex-col gap-space-md">
{/*  Live Route Dispatch Log  */}
<div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-md rounded-xl shadow-sm flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">Aeronautical Dispatch</span>
<span className="px-2 py-0.5 rounded bg-secondary-container/40 text-secondary font-label-caps text-label-caps font-semibold">ICAO FLIGHT PLAN</span>
</div>
<h2 className="font-headline-sm text-headline-sm text-primary tracking-tight">
            Live Route Dispatch Log
          </h2>
<div className="bg-surface-container p-space-sm rounded-lg flex flex-col gap-1.5 font-mono text-body-sm text-on-surface">
<div className="flex items-center justify-between text-on-surface-variant pb-1">
<span className="font-label-caps text-label-caps uppercase text-primary">Callsign: IPA-204</span>
<span className="font-label-caps text-label-caps uppercase text-secondary">C172 / G1000 NXi</span>
</div>
<div className="grid grid-cols-2 gap-2 pt-1">
<div>
<span className="font-label-caps text-[10px] text-on-surface-variant block uppercase">Origin (Dep)</span>
<span className="font-title-md text-body-md font-semibold text-primary">RPLC (Laoag)</span>
<span className="font-label-caps text-[10px] text-on-surface-variant block">Elev: 23 FT | Rwy 01/19</span>
</div>
<div>
<span className="font-label-caps text-[10px] text-on-surface-variant block uppercase">Dest (Arr)</span>
<span className="font-title-md text-body-md font-semibold text-primary">RPUM (Mamburao)</span>
<span className="font-label-caps text-[10px] text-on-surface-variant block">Elev: 10 FT | Rwy 16/34</span>
</div>
</div>
<div className="pt-2 grid grid-cols-2 gap-2">
<div>
<span className="font-label-caps text-[10px] text-on-surface-variant block uppercase">Cruising Level</span>
<span className="font-title-md text-body-md text-primary font-medium">6,500 FT (VFR)</span>
<span className="font-label-caps text-[10px] text-secondary block">Odd+500 Southbound</span>
</div>
<div>
<span className="font-label-caps text-[10px] text-on-surface-variant block uppercase">True Airspeed</span>
<span className="font-title-md text-body-md text-primary font-medium">110 KIAS</span>
<span className="font-label-caps text-[10px] text-on-surface-variant block">ETE: 01h 45m</span>
</div>
</div>
</div>
{/*  Active Nav Aids  */}
<div className="flex flex-col gap-1.5">
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">Enroute Navigation Aids</span>
<div className="flex flex-col gap-1 text-body-sm text-on-surface">
<div className="flex items-center justify-between p-2 rounded bg-surface-container-low">
<span className="font-semibold text-primary">LAO VOR / DME</span>
<span className="font-mono text-secondary">115.90 MHz</span>
<span className="font-label-caps text-label-caps text-on-surface-variant">Laoag Base</span>
</div>
<div className="flex items-center justify-between p-2 rounded bg-surface-container-low">
<span className="font-semibold text-primary">IBA VOR / DME</span>
<span className="font-mono text-secondary">114.70 MHz</span>
<span className="font-label-caps text-label-caps text-on-surface-variant">Iba Radial</span>
</div>
<div className="flex items-center justify-between p-2 rounded bg-surface-container-low">
<span className="font-semibold text-primary">LUB VOR / DME</span>
<span className="font-mono text-secondary">112.50 MHz</span>
<span className="font-label-caps text-label-caps text-on-surface-variant">Lubang Gap</span>
</div>
</div>
</div>
{/*  Fuel Reserves Calculation Bar  */}
<div className="bg-surface-container-low p-space-sm rounded-lg flex flex-col gap-1">
<div className="flex justify-between items-center text-body-sm">
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Fuel Burn &amp; Reserves</span>
<span className="font-mono text-primary font-semibold">18.5 / 35.0 USG</span>
</div>
<div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden">
<div className="bg-secondary h-full rounded-full" style={{ 'width': '53%' }}></div>
</div>
<span className="font-body-sm text-[12px] text-on-surface-variant pt-0.5">ICAO Day VFR 45-min reserve exceeded by 1h 10m.</span>
</div>
{/*  Quick Action  */}
<a className="w-full py-2.5 px-space-md rounded bg-primary text-on-primary text-center font-label-md text-label-md hover:bg-primary-container hover:text-secondary-fixed transition-all flex items-center justify-center gap-1.5" data-path="training" href="#">
<span className="material-symbols-outlined text-[18px]">download</span>
            Download Full IFR NavLog (PDF)
          </a>
</div>
{/*  Flight Operations Room Photo Inspiration Callout  */}
<div className="bg-surface-container-lowest rounded-2xl border border-[#d8d4ca] shadow-sm overflow-hidden flex flex-col">
<div className="relative h-44 w-full">
<img className="w-full h-full object-cover" data-alt="Aviation flight cadets in crisp dark navy pilot uniforms collaborating over aeronautical sectional navigation charts in a bright, modern glass flight operations briefing center overlooking hangars with high ceilings and suspended industrial fixtures." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpeco8Kenm0am-pf2IsodAOsWBE2Si8J5TpfLoFC8sMQBO9metJAR5TRnerRwfUQAgKxaLWa2EhURr9iBYWXaMI82CvaJyhQXNDdOO3_kVqBY0DkDCdKv9Jt_9TzTZrjR_UKpLqaBMpJrmcslqFG_O-xctE-Abf57MGqSqeGRoZ1DuEgbKu8SpzzdmQiFiob-5sWX1Sf1AkK1OixAUSUuSvc-Oe20b-RrR6M2WV9Y"/>
<div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent flex items-end p-space-md">
<span className="text-on-primary font-label-caps text-label-caps tracking-widest uppercase">Flight Dispatch &amp; Pre-Flight Operations</span>
</div>
</div>
<div className="p-space-md flex flex-col gap-1">
<span className="font-title-md text-title-md font-semibold text-primary">Pre-Flight Sortie Briefings</span>
<p className="font-body-sm text-body-sm text-on-surface-variant">Cadets review METAR crosswinds, NOTAMs, and fuel reserves side-by-side with certified flight instructors prior to engine start.</p>
</div>
</div>
</div>
</div>
</section>
{/*  DUAL-BASE STRATEGIC ADVANTAGE (ASYMMETRIC EDITORIAL COMPARISON)  */}
<section className="w-full px-gutter-mobile lg:px-gutter max-w-6xl mx-auto py-space-xl">
<div className="flex flex-col gap-space-xs mb-space-lg text-center max-w-3xl mx-auto">
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">Dual Hub Architecture</span>
<h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">The Dual-Base Strategic Advantage</h2>
<p className="font-body-lg text-body-lg text-on-surface-variant">
        Most academies restrict flight students to a single congested circuit. IP Aviation pairs an international commercial airport with an uncongested coastal high-frequency airstrip.
      </p>
</div>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
{/*  BASE 01: LAOAG INTERNATIONAL  */}
<div className="lg:col-span-6 bg-surface-container-lowest rounded-2xl border border-[#d8d4ca] shadow-sm overflow-hidden flex flex-col justify-between">
<div>
<div className="relative h-60 w-full overflow-hidden">
<img className="w-full h-full object-cover" data-alt="Expansive runway at Laoag International Airport in northern Philippines under soft daylight with commercial airliners and modern flight school training aircraft parked along the ramp with ILS antennas visible." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAz65thYC3HnnOlLCLEoRQ4O8idT_S1aLeeUbUsvLwEWQvFSu-gejSchu7gmuY_eVdQxgHiiiI2plPhfPE4i6p2bKXsfzKjE8zdDOX5DtJcQc2r-C7ehriIAt6dQC6LNymrRWyxtIY7aa1jayiICH3rgVdreygx3sVPJ7pLuxjc0ATbLIj7JHZCUfgv3iQ8oP9fT1-Rz1L5TkKxoowmDEUuOKGNCy0g434e5XcONwE"/>
<div className="absolute top-4 left-4">
<span className="px-space-sm py-1 rounded bg-primary/90 text-on-primary font-label-caps text-label-caps uppercase tracking-wider backdrop-blur-md">Base 01 • North Luzon</span>
</div>
<div className="absolute bottom-4 right-4">
<span className="px-space-sm py-1 rounded bg-secondary-container/90 text-secondary font-label-caps text-label-caps uppercase font-bold backdrop-blur-md">Class C / Radar</span>
</div>
</div>
<div className="p-space-lg flex flex-col gap-space-md">
<div>
<span className="font-label-caps text-label-caps text-secondary uppercase">International Airport</span>
<h3 className="font-headline-md text-headline-md text-primary">Laoag International (RPLC)</h3>
<p className="font-body-md text-body-md text-on-surface-variant mt-1">
                "The Commercial Airline Environment" — Cadets sequence alongside Philippine Airlines and Cebu Pacific A320s, building immediate confidence with international ATC radio telephony and heavy-wake turbulence separation.
              </p>
</div>
<div className="flex flex-col gap-space-sm">
<div className="flex items-start gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[22px] mt-0.5">radar</span>
<div>
<span className="font-title-md text-body-md font-semibold text-primary">Precision Approaches &amp; ILS CAT I</span>
<p className="font-body-sm text-body-sm text-on-surface-variant">Full instrument landing systems, VOR/DME 115.9, and RNAV GNSS for bad-weather instrument rating proficiencies.</p>
</div>
</div>
<div className="flex items-start gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[22px] mt-0.5">straighten</span>
<div>
<span className="font-title-md text-body-md font-semibold text-primary">2,784-Meter Concrete Runway (01/19)</span>
<p className="font-body-sm text-body-sm text-on-surface-variant">Capable of heavy multi-engine, jet transition, and maximum emergency abort safety margins.</p>
</div>
</div>
<div className="flex items-start gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[22px] mt-0.5">bedtime</span>
<div>
<span className="font-title-md text-body-md font-semibold text-primary">Certified Night Operations</span>
<p className="font-body-sm text-body-sm text-on-surface-variant">Equipped with complete PAPI lighting, high-intensity runway centerline, and night VFR/IFR scheduling.</p>
</div>
</div>
</div>
</div>
</div>
<div className="px-space-lg pb-space-lg pt-space-xs">
<div className="p-space-sm bg-surface-container rounded-lg flex items-center justify-between text-body-sm">
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Key Equipment</span>
<span className="font-title-md text-body-sm font-semibold text-primary">Piper Seneca V &amp; C172 G1000 NXi</span>
</div>
</div>
</div>
{/*  BASE 02: MAMBURAO AIRPORT  */}
<div className="lg:col-span-6 bg-surface-container-lowest rounded-2xl border border-[#d8d4ca] shadow-sm overflow-hidden flex flex-col justify-between">
<div>
<div className="relative h-60 w-full overflow-hidden">
<img className="w-full h-full object-cover" data-alt="Mamburao coastal aerodrome in Occidental Mindoro Philippines next to turquoise tropical ocean waters and coconut palms with general aviation trainer airplanes on a sun-drenched tarmac." src="https://lh3.googleusercontent.com/aida-public/AB6AXuChYUHh33YsT_mWE5YvFryL-DnEYm9k30laWUvrYTaMQM1Kts5OJm3V_LKxzX741RClidtxLIJkSiwsaSYgEtYW0xtDkMiRnrT4fqgbs8PXmOAFuk6Dx3ZmnF8M1M1eUu-spGorgsFifCX_tmc7Vwhkh8i5BgoGXUFhPbkNLYh4Jdf4m5P1-SP7MFm85EWcbsG25AAdcIzYa0-OiDLwLiMV_1HPCY7VIRcANtWgK04"/>
<div className="absolute top-4 left-4">
<span className="px-space-sm py-1 rounded bg-secondary text-on-secondary font-label-caps text-label-caps uppercase tracking-wider backdrop-blur-md">Base 02 • Occidental Mindoro</span>
</div>
<div className="absolute bottom-4 right-4">
<span className="px-space-sm py-1 rounded bg-surface-container-lowest/90 text-primary font-label-caps text-label-caps uppercase font-bold backdrop-blur-md">Uncongested / High-Freq</span>
</div>
</div>
<div className="p-space-lg flex flex-col gap-space-md">
<div>
<span className="font-label-caps text-label-caps text-secondary uppercase">Coastal Training Satellite</span>
<h3 className="font-headline-md text-headline-md text-primary">Mamburao Airport (RPUM)</h3>
<p className="font-body-md text-body-md text-on-surface-variant mt-1">
                "The Rapid Sortie &amp; Coastal Airstrip" — Located on the idyllic coast of Occidental Mindoro. Zero taxiway queues, zero slot delays. Students execute rapid touch-and-gos and master coastal visual orientation.
              </p>
</div>
<div className="flex flex-col gap-space-sm">
<div className="flex items-start gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[22px] mt-0.5">timer</span>
<div>
<span className="font-title-md text-body-md font-semibold text-primary">Zero Ground Delays &amp; Immediate Takeoff</span>
<p className="font-body-sm text-body-sm text-on-surface-variant">Cadets log 1.0 hour of flight time for every 1.1 hours of engine run, maximizing training investment efficiency.</p>
</div>
</div>
<div className="flex items-start gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[22px] mt-0.5">air</span>
<div>
<span className="font-title-md text-body-md font-semibold text-primary">Coastal Crosswind Mastery</span>
<p className="font-body-sm text-body-sm text-on-surface-variant">Consistent onshore sea breezes provide predictable, steady crosswind vector training indispensable for airline handling.</p>
</div>
</div>
<div className="flex items-start gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[22px] mt-0.5">wb_sunny</span>
<div>
<span className="font-title-md text-body-md font-semibold text-primary">300+ Annual Visual Flight Days</span>
<p className="font-body-sm text-body-sm text-on-surface-variant">Sheltered by the Mindoro mountain range, shielding operations from typical Pacific typhoon rain bands.</p>
</div>
</div>
</div>
</div>
</div>
<div className="px-space-lg pb-space-lg pt-space-xs">
<div className="p-space-sm bg-surface-container rounded-lg flex items-center justify-between text-body-sm">
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Key Equipment</span>
<span className="font-title-md text-body-sm font-semibold text-primary">Cessna 172SP Nav III &amp; Diamond DA40</span>
</div>
</div>
</div>
</div>
</section>
{/*  CAAP-SANCTIONED CROSS-COUNTRY SORTIE CATALOG  */}
<section className="w-full px-gutter-mobile lg:px-gutter max-w-6xl mx-auto py-space-lg">
<div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg">
<div className="flex flex-col gap-space-xs">
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">Syllabus Flight Tracks</span>
<h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">CAAP-Sanctioned Cross-Country Sorties</h2>
<p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
          Progressive navigational syllabus moving from coastal dead-reckoning solos to complex multi-engine trans-archipelago airway navigation.
        </p>
</div>
<div className="flex items-center gap-space-sm">
<span className="px-space-sm py-1 rounded bg-surface-container text-secondary font-label-caps text-label-caps">CPL &amp; IR Required Hours Included</span>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
{/*  SORTIE 01  */}
<div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-md rounded-xl shadow-sm flex flex-col justify-between hover:-translate-y-1 transition-transform">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between text-secondary">
<span className="font-label-caps text-label-caps font-semibold uppercase">Sortie 01 • Solo</span>
<span className="font-mono text-label-caps">85 NM</span>
</div>
<div>
<h3 className="font-headline-sm text-headline-sm text-primary">The Ilocos Coastal Solo</h3>
<div className="font-label-caps text-label-caps text-on-surface-variant mt-1">RPLC ➔ RPLV (Vigan) ➔ RPLC</div>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            Primary solo cross-country emphasizing visual dead reckoning along Highway 2 and the West Philippine Sea coastline, wind correction angle calculation, and uncontrolled CTAF traffic advisories.
          </p>
</div>
<div className="pt-space-md mt-space-sm border-t-0 flex flex-col gap-1">
<div className="flex justify-between text-body-sm text-on-surface-variant">
<span className="font-label-caps text-[10px] uppercase">Aircraft:</span>
<span className="font-medium text-primary">C172 Analogue/Glass</span>
</div>
<div className="flex justify-between text-body-sm text-on-surface-variant">
<span className="font-label-caps text-[10px] uppercase">Flight Phase:</span>
<span className="font-medium text-secondary">PPL Module 4</span>
</div>
</div>
</div>
{/*  SORTIE 02  */}
<div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-md rounded-xl shadow-sm flex flex-col justify-between hover:-translate-y-1 transition-transform">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between text-secondary">
<span className="font-label-caps text-label-caps font-semibold uppercase">Sortie 02 • Commercial</span>
<span className="font-mono text-label-caps">145 NM</span>
</div>
<div>
<h3 className="font-headline-sm text-headline-sm text-primary">The Central Luzon Gateway</h3>
<div className="font-label-caps text-label-caps text-on-surface-variant mt-1">RPLC ➔ RPUS ➔ RPUG (Lingayen)</div>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            Transit from coastal plains toward the Cordillera mountain ridges. Cadets master mountain wave turbulence awareness, Class Delta tower handoffs, and San Fernando bay approaches.
          </p>
</div>
<div className="pt-space-md mt-space-sm border-t-0 flex flex-col gap-1">
<div className="flex justify-between text-body-sm text-on-surface-variant">
<span className="font-label-caps text-[10px] uppercase">Aircraft:</span>
<span className="font-medium text-primary">C172 Garmin G1000</span>
</div>
<div className="flex justify-between text-body-sm text-on-surface-variant">
<span className="font-label-caps text-[10px] uppercase">Flight Phase:</span>
<span className="font-medium text-secondary">CPL Module 2</span>
</div>
</div>
</div>
{/*  SORTIE 03  */}
<div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-md rounded-xl shadow-sm flex flex-col justify-between hover:-translate-y-1 transition-transform">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between text-secondary">
<span className="font-label-caps text-label-caps font-semibold uppercase">Sortie 03 • Airline Trunk</span>
<span className="font-mono text-label-caps">285 NM</span>
</div>
<div>
<h3 className="font-headline-sm text-headline-sm text-primary">Trans-Archipelago Trunk</h3>
<div className="font-label-caps text-label-caps text-on-surface-variant mt-1">RPLC (Laoag) ➔ RPUM (Mamburao)</div>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            Our crown cross-country sortie linking our dual hubs across the width of Luzon Island into Mindoro. Extended high-altitude enroute navigation with Manila Control (119.3 MHz) radar flight following.
          </p>
</div>
<div className="pt-space-md mt-space-sm border-t-0 flex flex-col gap-1">
<div className="flex justify-between text-body-sm text-on-surface-variant">
<span className="font-label-caps text-[10px] uppercase">Aircraft:</span>
<span className="font-medium text-primary">Piper Seneca V / Twin</span>
</div>
<div className="flex justify-between text-body-sm text-on-surface-variant">
<span className="font-label-caps text-[10px] uppercase">Flight Phase:</span>
<span className="font-medium text-secondary">CPL Multi-Engine IR</span>
</div>
</div>
</div>
{/*  SORTIE 04  */}
<div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-md rounded-xl shadow-sm flex flex-col justify-between hover:-translate-y-1 transition-transform">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between text-secondary">
<span className="font-label-caps text-label-caps font-semibold uppercase">Sortie 04 • Overwater</span>
<span className="font-mono text-label-caps">120 NM</span>
</div>
<div>
<h3 className="font-headline-sm text-headline-sm text-primary">Island Hop &amp; Reef Route</h3>
<div className="font-label-caps text-label-caps text-on-surface-variant mt-1">RPUM ➔ RPLU (Lubang) ➔ RPUH</div>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            Open-water transit navigation above Apo Reef and Verde Island Passage. Deep dive into marine survival briefing protocols, ditching contingencies, and sea-breeze micro-front turbulence handling.
          </p>
</div>
<div className="pt-space-md mt-space-sm border-t-0 flex flex-col gap-1">
<div className="flex justify-between text-body-sm text-on-surface-variant">
<span className="font-label-caps text-[10px] uppercase">Aircraft:</span>
<span className="font-medium text-primary">C172 G1000 NXi</span>
</div>
<div className="flex justify-between text-body-sm text-on-surface-variant">
<span className="font-label-caps text-[10px] uppercase">Flight Phase:</span>
<span className="font-medium text-secondary">CPL Advanced XC</span>
</div>
</div>
</div>
</div>
</section>
{/*  METEOROLOGY & WEATHER GUARANTEE (EDITORIAL DATA PANELS)  */}
<section className="w-full px-gutter-mobile lg:px-gutter max-w-6xl mx-auto py-space-xl">
<div className="bg-surface-container rounded-2xl p-space-lg lg:p-space-xl shadow-sm">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
{/*  Left: Meteorology Philosophy  */}
<div className="lg:col-span-6 flex flex-col gap-space-md">
<div className="flex flex-col gap-space-xs">
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">Atmospheric Resilience</span>
<h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">The 0% Weather Delay Philosophy</h2>
<p className="font-body-lg text-body-lg text-on-surface-variant">
              In the Philippines, singular flight bases suffer up to 3 months of monsoon rain groundings per year. IP Aviation’s dual-base corridor leverages contrasting microclimates.
            </p>
</div>
<div className="flex flex-col gap-space-sm">
<div className="p-space-md bg-surface-container-lowest rounded-2xl border border-[#d8d4ca] flex items-start gap-space-sm shadow-sm">
<span className="material-symbols-outlined text-secondary text-[24px] mt-0.5">cyclone</span>
<div>
<span className="font-title-md text-title-md font-semibold text-primary">Southwest Monsoon (Habagat)</span>
<p className="font-body-sm text-body-sm text-on-surface-variant">When Habagat brings coastal rain to Mindoro, North Luzon (Laoag) sits in the dry rain-shadow of the Central Cordilleras with CAVOK flying conditions.</p>
</div>
</div>
<div className="p-space-md bg-surface-container-lowest rounded-2xl border border-[#d8d4ca] flex items-start gap-space-sm shadow-sm">
<span className="material-symbols-outlined text-secondary text-[24px] mt-0.5">air</span>
<div>
<span className="font-title-md text-title-md font-semibold text-primary">Northeast Monsoon (Amihan)</span>
<p className="font-body-sm text-body-sm text-on-surface-variant">When Amihan surges through North Luzon, training shifts seamlessly down to Occidental Mindoro (Mamburao) with cloudless blue skies and calm bay waters.</p>
</div>
</div>
</div>
</div>
{/*  Right: Live Simulated METAR / TAF Data Feed  */}
<div className="lg:col-span-6 flex flex-col gap-space-sm">
<div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-md rounded-xl shadow-sm flex flex-col gap-space-sm">
<div className="flex items-center justify-between border-b-0 pb-1">
<div className="flex items-center gap-2">
<span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse"></span>
<span className="font-label-caps text-label-caps text-primary uppercase font-bold">Simulated Base Telemetry Feeds</span>
</div>
<span className="font-mono text-body-sm text-on-surface-variant">AUTO REPORT UTC+8</span>
</div>
{/*  METAR Laoag  */}
<div className="p-space-sm bg-surface-container rounded-lg flex flex-col gap-1 font-mono text-body-sm">
<div className="flex justify-between items-center text-primary font-bold">
<span>RPLC • LAOAG INTL</span>
<span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-sans font-semibold">CAVOK / VFR OPEN</span>
</div>
<div className="text-on-surface-variant text-[12px] break-all">
                METAR RPLC 180600Z 02008KT 9999 FEW025 31/22 Q1012 NOSIG=
              </div>
<div className="flex gap-4 pt-1 text-[11px] text-on-surface-variant font-sans">
<span>Wind: 020° @ 8 kts</span>
<span>Vis: 10+ km</span>
<span>QNH: 1012 hPa</span>
<span>Temp: 31°C</span>
</div>
</div>
{/*  METAR Mamburao  */}
<div className="p-space-sm bg-surface-container rounded-lg flex flex-col gap-1 font-mono text-body-sm">
<div className="flex justify-between items-center text-primary font-bold">
<span>RPUM • MAMBURAO COASTAL</span>
<span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-sans font-semibold">CAVOK / UNRESTRICTED</span>
</div>
<div className="text-on-surface-variant text-[12px] break-all">
                METAR RPUM 180600Z 27010KT CAVOK 30/23 Q1011 SKC=
              </div>
<div className="flex gap-4 pt-1 text-[11px] text-on-surface-variant font-sans">
<span>Wind: 270° @ 10 kts</span>
<span>Sky: Clear (SKC)</span>
<span>QNH: 1011 hPa</span>
<span>Rwy: 34 Active</span>
</div>
</div>
{/*  Training Velocity Gauge Inline SVG  */}
<div className="p-space-sm bg-surface-container rounded-lg flex items-center justify-between">
<div>
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase block">Training Syllabus Velocity</span>
<span className="font-title-md text-title-md text-primary font-semibold">9 to 12 Months to CPL / IR</span>
</div>
<div className="w-16 h-16 flex items-center justify-center">
<svg className="w-12 h-12" viewBox="0 0 36 36">
<path className="text-surface-container-highest stroke-current" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke-width="3"></path>
<path className="text-secondary stroke-current" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke-dasharray="94, 100" stroke-linecap="round" stroke-width="3.2"></path>
<text className="font-title-md text-[9px] fill-current text-primary font-bold" text-anchor="middle" x="18" y="21">94%</text>
</svg>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
{/*  FLIGHT OPERATIONS ROOM & SAFETY PROTOCOLS (PHOTO + TEXT MOSAIC)  */}
<section className="w-full px-gutter-mobile lg:px-gutter max-w-6xl mx-auto py-space-lg">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
{/*  PHOTO INSPIRATION: 7 COLS  */}
<div className="lg:col-span-7 rounded-2xl overflow-hidden shadow-sm relative">
<img className="w-full h-[440px] object-cover" data-alt="Female and male flight students in smart navy aviation academy uniforms seated at clean glass desks analyzing weather radar screens and topographical aeronautical maps in a modern glass-walled flight operations briefing room." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1KOxg93A10Q_0Ch-sYJEa2NrvnpZ54iFmYp-y56HEKxhr9wxw92HtbiIBF7twKJyzwb7kKapJQmxVI6XbXVE9me96A_g5WnEdIgA2VqFR3H5APsT_8JAr1MoZ7LC0LMb-5T0CUW-DjkfGmlxDCUwjFAOb0CIbjb4DnhSXO0PQ3Fv0jRS_Fw1bVdflxQu1SS7k6TcP6Rm0d6NuqydzRDqE_9vIoNYuLdVN9wMl05Y"/>
<div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent flex items-end p-space-lg">
<div className="text-on-primary">
<span className="font-label-caps text-label-caps text-secondary-fixed uppercase tracking-wider block">Real-World Cockpit Readiness</span>
<div className="font-headline-sm text-headline-sm font-semibold">Where Mission Planning Becomes Muscle Memory</div>
</div>
</div>
</div>
{/*  EDITORIAL CONTENT: 5 COLS  */}
<div className="lg:col-span-5 flex flex-col gap-space-md">
<div className="flex flex-col gap-space-xs">
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">Operations Standard</span>
<h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">CAAP Dispatch &amp; Electronic Flight Bag Sync</h2>
<p className="font-body-md text-body-md text-on-surface-variant">
            Every sortie is planned to international air transport category standards. Cadets utilize iPads preloaded with ForeFlight and Jeppesen FliteDeck, synchronizing directly with our Operations Desk.
          </p>
</div>
<div className="flex flex-col gap-space-sm">
<div className="p-space-sm bg-surface-container-lowest rounded-lg flex items-center gap-space-sm shadow-sm">
<span className="material-symbols-outlined text-secondary text-[24px]">satellite_alt</span>
<div>
<span className="font-title-md text-body-md font-semibold text-primary">Live ADS-B Flight Tracking</span>
<p className="font-body-sm text-body-sm text-on-surface-variant">Real-time telemetry and altitude monitoring from base dispatch 121.50 MHz.</p>
</div>
</div>
<div className="p-space-sm bg-surface-container-lowest rounded-lg flex items-center gap-space-sm shadow-sm">
<span className="material-symbols-outlined text-secondary text-[24px]">group</span>
<div>
<span className="font-title-md text-body-md font-semibold text-primary">1:4 Instructor-to-Cadet Ratio</span>
<p className="font-body-sm text-body-sm text-on-surface-variant">Guaranteed one-on-one pre-flight weather risk briefings and forensic post-flight debriefs.</p>
</div>
</div>
<div className="p-space-sm bg-surface-container-lowest rounded-lg flex items-center gap-space-sm shadow-sm">
<span className="material-symbols-outlined text-secondary text-[24px]">verified</span>
<div>
<span className="font-title-md text-body-md font-semibold text-primary">ICAO &amp; DGCA Audit-Ready</span>
<p className="font-body-sm text-body-sm text-on-surface-variant">Digital flight hours instantly verified for seamless airline conversion in India, Singapore, and Europe.</p>
</div>
</div>
</div>
</div>
</div>
</section>
{/*  CALL TO ACTION SECTION  */}
<section className="w-full px-gutter-mobile lg:px-gutter max-w-6xl mx-auto py-space-xl">
<div className="bg-surface-container-lowest rounded-2xl p-space-lg lg:p-space-xl shadow-sm text-center flex flex-col items-center gap-space-md">
<div className="w-12 h-12 rounded-full bg-secondary-container/40 flex items-center justify-center text-secondary">
<span className="material-symbols-outlined text-[28px]">flight</span>
</div>
<div className="flex flex-col gap-space-xs max-w-2xl">
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">Embark On Your Cross-Country Training</span>
<h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">Ready to Chart Your Course Across the Philippine Skies?</h2>
<p className="font-body-lg text-body-lg text-on-surface-variant">
          Receive our complete 48-page Aeronautical Route Guide with detailed VFR approach plates, runway performance charts, and syllabus breakdown.
        </p>
</div>
<div className="flex flex-col sm:flex-row items-center gap-space-md mt-space-sm">
<a className="px-space-lg py-3 rounded-lg bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container hover:text-secondary-fixed transition-all shadow-sm flex items-center gap-2" data-path="apply-now" href="#">
<span>Apply Now — Cadet Portal</span>
<span className="material-symbols-outlined text-[18px]">arrow_forward</span>
</a>
<a className="px-space-lg py-3 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-label-md text-label-md transition-all flex items-center gap-2" data-path="contact" href="#">
<span className="material-symbols-outlined text-[18px]">contact_support</span>
<span>Book Route Consultation</span>
</a>
</div>
<div className="flex items-center gap-space-md pt-space-xs text-on-surface-variant font-label-caps text-label-caps">
<span>CAAP ATO #120-21</span>
<span>•</span>
<span>Manila FIR Sector N-CTR</span>
<span>•</span>
<span>RPLC / RPUM Operative</span>
</div>
</div>
</section>
{/*  INLINE JAVASCRIPT FOR ROUTE FILTERING & INTERACTION  */}

</div>
    </div>
  );
}
