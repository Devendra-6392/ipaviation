"use client";

import React, { useState } from "react";

interface HotspotInfo {
  title: string;
  desc: string;
  metric: string;
}

const hotspots: Record<string, HotspotInfo> = {
  desk: {
    title: "Ergonomic Flight Planning Workstation",
    desc: "Constructed with broad solid oak drafting tables capable of holding 1:500,000 WAC and sectional charts simultaneously. Includes dual 100W USB-C fast charging stations for iPad Electronic Flight Bags (EFB) and headset docks.",
    metric: "MIL-STD-1472G Certified"
  },
  glass: {
    title: "Acoustic Soundproofing Glass Barrier",
    desc: "Multi-layer laminated acoustic glazing rated at Rw 42dB ensures that engine run-ups, turboprop revs, and ground service vehicles on the nearby taxiway never disrupt essential cadet sleep cycles.",
    metric: "Rw 42dB Sound Attenuation"
  },
  locker: {
    title: "Aviation Flight Bag & Uniform Locker",
    desc: "Ventilated full-height storage engineered for pilot epaulet shirts, high-visibility ramp vests, David Clark / Bose A30 headsets, life vests, and navigation flight cases with integrated biometric locker latch.",
    metric: "Biometric RFID Access"
  },
  ac: {
    title: "Ultra-Quiet Inverter Climate Control",
    desc: "Daikin commercial variable-refrigerant inverter cooling system maintaining a constant 22°C ambient temperature with HEPA PM2.5 air filtration for respiratory comfort in tropical conditions.",
    metric: "19dB Ultra-Quiet Run"
  }
};

export default function CampusLifePage() {
  const [category, setCategory] = useState<string>("all");
  const [activeHotspot, setActiveHotspot] = useState<string>("desk");

  return (
    <div className="flex flex-col w-full">
<div className="flex flex-col w-full">
{/*  Top Telemetry & Editorial Header  */}
<section className="w-full max-w-6xl mx-auto px-gutter-mobile lg:px-gutter pt-space-md lg:pt-space-lg">
{/*  Meta Telemetry Ribbon  */}
<div className="flex flex-wrap items-center justify-between gap-space-sm pb-space-sm border-b border-surface-variant">
<div className="flex items-center gap-space-xs font-label-caps text-label-caps text-secondary uppercase tracking-widest">
<span className="inline-block w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
<span>Residential Sanctuary</span>
<span className="text-outline-variant">•</span>
<span>Laoag (RPLI), Mamburao &amp; Subic Bay Bases</span>
</div>
<div className="flex items-center gap-space-md font-label-caps text-label-caps text-on-surface-variant">
<span>Air-Conditioned Student Rooms &amp; Lounge</span>
<span className="text-outline-variant">/</span>
<span className="text-primary font-semibold">Ocean-View Terrace</span>
</div>
</div>
{/*  Main Editorial Headline Grid  */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-end mt-space-lg lg:mt-space-xl mb-space-lg">
<div className="lg:col-span-8 flex flex-col gap-space-sm">
<span className="font-label-caps text-label-caps text-secondary tracking-widest uppercase">Holistic Flight Academy Living</span>
<h1 className="font-headline-lg text-headline-lg lg:text-display text-primary leading-tight">
          The Cadet Sanctuary: Living &amp; Thriving Above the Horizon.
        </h1>
</div>
<div className="lg:col-span-4 flex flex-col justify-end gap-space-sm lg:pb-2">
<p className="font-body-md text-body-md text-on-surface-variant">
          A meticulously curated residential ecosystem designed for intense aeronautical focus, restorative coastal calm, and international camaraderie across Luzon and Occidental Mindoro.
        </p>
</div>
</div>
{/*  Telemetry Key Metrics Strip  */}
<div className="grid grid-cols-2 md:grid-cols-4 gap-space-sm mt-space-sm">
<div className="p-space-md bg-surface-container-low rounded-lg shadow-sm flex flex-col">
<span className="font-headline-sm text-headline-sm text-primary">100%</span>
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase mt-1">Guaranteed Campus Housing</span>
</div>
<div className="p-space-md bg-surface-container-low rounded-lg shadow-sm flex flex-col">
<span className="font-headline-sm text-headline-sm text-primary">3× Daily</span>
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase mt-1">Chef-Prepared Nutritional Dining</span>
</div>
<div className="p-space-md bg-surface-container-low rounded-lg shadow-sm flex flex-col">
<span className="font-headline-sm text-headline-sm text-primary">250 Mbps</span>
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase mt-1">Starlink Terminal Across Bases</span>
</div>
<div className="p-space-md bg-surface-container-low rounded-lg shadow-sm flex flex-col">
<span className="font-headline-sm text-headline-sm text-primary">2 Coastal Bases</span>
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase mt-1">Laoag HQ &amp; Mindoro Seaside Base</span>
</div>
</div>
</section>
{/*  Gallery Interactive Category Navigation  */}
<section className="w-full max-w-6xl mx-auto px-gutter-mobile lg:px-gutter mt-space-lg lg:mt-space-xl">
<div className="flex items-center justify-between pb-space-xs border-b border-surface-variant overflow-x-auto no-scrollbar">
<div className="flex items-center gap-space-xs lg:gap-space-sm min-w-max" id="gallery-tabs">
<button className={`filter-tab px-space-md py-space-xs rounded-lg font-label-md text-label-md transition-all ${category === "all" ? "bg-primary text-on-primary shadow-sm" : "bg-surface-container hover:bg-surface-container-high text-on-surface"}`} onClick={() => setCategory("all")}>
          All Highlights
        </button>
<button className={`filter-tab px-space-md py-space-xs rounded-lg font-label-md text-label-md transition-all ${category === "suites" ? "bg-primary text-on-primary shadow-sm" : "bg-surface-container hover:bg-surface-container-high text-on-surface"}`} onClick={() => setCategory("suites")}>
          Officer Suites &amp; Dorms
        </button>
<button className={`filter-tab px-space-md py-space-xs rounded-lg font-label-md text-label-md transition-all ${category === "dining" ? "bg-primary text-on-primary shadow-sm" : "bg-surface-container hover:bg-surface-container-high text-on-surface"}`} onClick={() => setCategory("dining")}>
          Dining &amp; Nutrition
        </button>
<button className={`filter-tab px-space-md py-space-xs rounded-lg font-label-md text-label-md transition-all ${category === "study" ? "bg-primary text-on-primary shadow-sm" : "bg-surface-container hover:bg-surface-container-high text-on-surface"}`} onClick={() => setCategory("study")}>
          Study &amp; Mission Briefing
        </button>
<button className={`filter-tab px-space-md py-space-xs rounded-lg font-label-md text-label-md transition-all ${category === "recreation" ? "bg-primary text-on-primary shadow-sm" : "bg-surface-container hover:bg-surface-container-high text-on-surface"}`} onClick={() => setCategory("recreation")}>
          Coastal Recreation &amp; Wellness
        </button>
</div>
<div className="hidden md:flex items-center gap-2 text-on-surface-variant font-label-caps text-label-caps pl-4">
<span className="material-symbols-outlined text-[16px]">visibility</span>
<span>Curated Photo Tour</span>
</div>
</div>
</section>
{/*  Featured Asymmetric Editorial Gallery Showcase  */}
<section className="w-full max-w-6xl mx-auto px-gutter-mobile lg:px-gutter mt-space-md">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md" id="gallery-container">
{/*  Card 1: Officer Suite (Large 7 cols)  */}
<article className={`gallery-item lg:col-span-7 bg-surface-container-lowest rounded-2xl border border-[#d8d4ca] p-space-md lg:p-space-lg shadow-sm flex-col gap-space-md transition-all duration-300 ${category === "all" || category === "suites" ? "flex" : "hidden"}`} data-category="suites">
<div className="relative w-full h-80 lg:h-[420px] rounded-lg overflow-hidden group">
<img alt="Cadet study desk and officer bedroom suite" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDensEGGkZAmAui0NzBK2qFAKiI-c5APP4raW0uyAZN5gwhLdiItxlDMpdqxaecP6a8ZGdhumlU-CANBka1eAFHmsBXqAS2PN6uKcXbmipR_q3yvQxWnxlTo3YCjlEcYALKl4SbpPO1mBeu0jh-yMoP0oY71TFoCpZiwA1jxWhJusDB4Q3BmhKNvVG62Cb9mzz8baEJGSGF-V4DaLdo1LOLzJVv6i7XCm8mmOHvDhQ"/>
<div className="absolute top-4 left-4">
<span className="px-space-sm py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-primary font-label-caps text-label-caps tracking-widest uppercase shadow-sm">
              Officer Residential Suite
            </span>
</div>
<div className="absolute bottom-4 right-4 bg-primary/80 backdrop-blur-sm text-on-primary px-space-sm py-1 rounded font-label-caps text-label-caps">
            Air-Conditioned Acoustic Pod
          </div>
</div>
<div className="flex flex-col gap-space-xs">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps text-secondary uppercase font-semibold">Living Quarter • Standard &amp; Single Layouts</span>
<span className="font-label-caps text-label-caps text-on-surface-variant">42 dB Noise Isolation</span>
</div>
<h2 className="font-headline-sm text-headline-sm text-primary">Private Rest, Concentrated Flight Preparation</h2>
<p className="font-body-md text-body-md text-on-surface-variant">
            Engineered specifically for aviation trainees. Featuring warm oak millwork, dedicated chart layout desks, magnetic route planning boards, private ensuite bathrooms, and blackout drapery suited for split-shift dawn flight schedules.
          </p>
<div className="flex flex-wrap gap-2 pt-2">
<span className="px-space-sm py-0.5 rounded bg-surface-container text-on-surface-variant font-label-caps text-label-caps">Weekly Linen Care</span>
<span className="px-space-sm py-0.5 rounded bg-surface-container text-on-surface-variant font-label-caps text-label-caps">High-Speed Starlink</span>
<span className="px-space-sm py-0.5 rounded bg-surface-container text-on-surface-variant font-label-caps text-label-caps">Biometric Keycard</span>
</div>
</div>
</article>
{/*  Card 2: Coastal Recreation & Pool (5 cols)  */}
<article className={`gallery-item lg:col-span-5 bg-surface-container-lowest rounded-2xl border border-[#d8d4ca] p-space-md lg:p-space-lg shadow-sm flex-col gap-space-md transition-all duration-300 ${category === "all" || category === "recreation" ? "flex" : "hidden"}`} data-category="recreation">
<div className="relative w-full h-80 lg:h-[420px] rounded-lg overflow-hidden group">
<img alt="Cadets enjoying the seaside swimming pool at Mamburao base" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAf_pNbHXhhFyYIpYJ-UFHGh1-0Ed1owe5HwKMCSACN6H_aKoNj_E0EgM_qOe5bWpKHmS_1Lzsrg6B7y6tfhN6aSkwjdug_IqrIMwFe0DEEJtkWgW0-v3C07e1pHZSsLS0PNbb_VQOHSq8PLyJF7RjMk-gcw4d7P16H-OXshPo4Ffdb2_Gmpfn8wMxZUGPFxoCIVZotlTS0PY4dBrJEz02KT3BrtYylkd10vgRApv8"/>
<div className="absolute top-4 left-4">
<span className="px-space-sm py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-primary font-label-caps text-label-caps tracking-widest uppercase shadow-sm">
              Mamburao Seaside Base
            </span>
</div>
<div className="absolute bottom-4 right-4 bg-secondary/85 backdrop-blur-sm text-on-secondary px-space-sm py-1 rounded font-label-caps text-label-caps">
            Oceanfront Apron Base
          </div>
</div>
<div className="flex flex-col gap-space-xs">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps text-secondary uppercase font-semibold">Physical Conditioning</span>
<span className="font-label-caps text-label-caps text-on-surface-variant">Philippine Sea Horizon</span>
</div>
<h2 className="font-headline-sm text-headline-sm text-primary">Seaside Restoration &amp; Cardiovascular Center</h2>
<p className="font-body-md text-body-md text-on-surface-variant">
            Flight training places physical and mental strain on student pilots. Our Mamburao oceanfront center includes a 25-meter freshwater lap pool, beachside calisthenics rigs, and panoramic ocean lounges.
          </p>
<div className="flex flex-wrap gap-2 pt-2">
<span className="px-space-sm py-0.5 rounded bg-surface-container text-on-surface-variant font-label-caps text-label-caps">Lap Pool</span>
<span className="px-space-sm py-0.5 rounded bg-surface-container text-on-surface-variant font-label-caps text-label-caps">CrossFit Zone</span>
<span className="px-space-sm py-0.5 rounded bg-surface-container text-on-surface-variant font-label-caps text-label-caps">Coastal Path</span>
</div>
</div>
</article>
{/*  Card 3: Aviators Bistro & Dining (5 cols)  */}
<article className={`gallery-item lg:col-span-5 bg-surface-container-lowest rounded-2xl border border-[#d8d4ca] p-space-md lg:p-space-lg shadow-sm flex-col gap-space-md transition-all duration-300 ${category === "all" || category === "dining" ? "flex" : "hidden"}`} data-category="dining">
<div className="relative w-full h-80 rounded-lg overflow-hidden group">
<img alt="Cadets dining together in the high-ceiling Aviators Bistro" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6M_tP1lb1QE4M8ypDJ_m8hcvZ1dowHAicAdc8vNmGhNnJFq-aZ6s6pafostkHnzPcyvx5BKrjsYMHaXNIsJfvQzijQGBSP0i76WD91yL5pIRCx_ycUZkDcGliQw6Wqk2tZAOUcEMyp92P9vl96Lz72Fh1iXWeLwBZEQd6ZgeLDnJj1oZUTvhpKJAABMDa-cSLrgI7AbaPK84XDIaKm-l9ARLhpeF1uSwE9tF83qc"/>
<div className="absolute top-4 left-4">
<span className="px-space-sm py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-primary font-label-caps text-label-caps tracking-widest uppercase shadow-sm">
              Aviators Bistro &amp; Mess
            </span>
</div>
</div>
<div className="flex flex-col gap-space-xs">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps text-secondary uppercase font-semibold">Culinary Program</span>
<span className="font-label-caps text-label-caps text-on-surface-variant">3 Daily Chef Meals</span>
</div>
<h3 className="font-title-lg text-title-lg text-primary">Nutritional Fuel for High-G &amp; Solo Sorties</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            With cadets from India, Southeast Asia, and Europe, our culinary division provides diverse menus including dedicated Indian vegetarian/curry lines, lean proteins, and organic Ilocos produce.
          </p>
</div>
</article>
{/*  Card 4: Study Library & Briefing Hub (7 cols)  */}
<article className={`gallery-item lg:col-span-7 bg-surface-container-lowest rounded-2xl border border-[#d8d4ca] p-space-md lg:p-space-lg shadow-sm flex-col gap-space-md transition-all duration-300 ${category === "all" || category === "study" ? "flex" : "hidden"}`} data-category="study">
<div className="relative w-full h-80 rounded-lg overflow-hidden group">
<img alt="Student pilots studying aeronautical charts and flight screens in the campus library" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4jrAN7C0eTBGhPaWMvTIYLaoKC8gCHQ7_CMjzA-v462qypnjqseb2KDEXpYu75ZaxDz2BkmZzWE0AW20GfpkgM9dlshYdI-NOL-hxTligtgNU_2lGxb9exqltRsQAqGQHbNH7B2sLUhzVWLKKe45nRCw5Ndkhffu-2hIqYNDbvK6SMGnq6KUjW6MpwWGmGF0kFAtNzL7F1DlJBYbJOw3aCsGdEduPwI_6G1pBdmE"/>
<div className="absolute top-4 left-4">
<span className="px-space-sm py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-primary font-label-caps text-label-caps tracking-widest uppercase shadow-sm">
              Flight Navigation Library
            </span>
</div>
<div className="absolute bottom-4 right-4 bg-primary/80 backdrop-blur-sm text-on-primary px-space-sm py-1 rounded font-label-caps text-label-caps">
            Dual METAR / TAF Displays
          </div>
</div>
<div className="flex flex-col gap-space-xs">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps text-secondary uppercase font-semibold">Academic Center</span>
<span className="font-label-caps text-label-caps text-on-surface-variant">24/7 Silent Access</span>
</div>
<h3 className="font-title-lg text-title-lg text-primary">Digital Flight Planning &amp; Question Bank Carrels</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            Cadets gather at custom frosted glass planning tables to plot cross-country radials, review Jeppesen airways charts, and simulate DGCA and CAAP theoretical examination runs alongside Certified Flight Instructors.
          </p>
</div>
</article>
</div>
</section>
{/*  Interactive Virtual Floor Plan & Architectural Schematic  */}
<section className="w-full max-w-6xl mx-auto px-gutter-mobile lg:px-gutter mt-space-xl">
<div className="bg-surface-container-low rounded-xl p-space-md lg:p-space-xl shadow-sm">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
{/*  Interactive Schematic Visual  */}
<div className="lg:col-span-7 flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<div>
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest font-semibold">Architectural Blueprints</span>
<h2 className="font-headline-sm text-headline-sm text-primary">Officer Suite Layout (Type Alpha)</h2>
</div>
<span className="px-space-sm py-1 rounded bg-surface-container text-primary font-label-caps text-label-caps">
              28.5 m² / Private Balcony
            </span>
</div>
{/*  Interactive SVG Architectural Diagram  */}
<div className="relative w-full aspect-[16/10] bg-surface-container-lowest rounded-lg p-4 shadow-sm overflow-hidden flex items-center justify-center">
{/*  Grid texture overlay  */}
<div className="absolute inset-0 opacity-10 bg-[radial-gradient(#17243B_1px,transparent_1px)] [background-size:16px_16px]"></div>
<svg className="w-full h-full stroke-primary fill-none select-none" viewBox="0 0 600 380">
{/*  Outer Room Walls  */}
<rect className="stroke-primary" height="320" rx="4" stroke-width="3" width="540" x="30" y="30"></rect>
{/*  Private Balcony Zone  */}
<rect className="stroke-outline" height="320" stroke-dasharray="4 4" stroke-width="1.5" width="120" x="30" y="30"></rect>
<text className="fill-outline-variant font-label-caps text-[10px] tracking-widest" transform="rotate(-90 50 195)" x="50" y="195">OCEAN VERANDA / RUNWAY VIEW</text>
{/*  Bedroom Core  */}
{/*  Bed Frame  */}
<rect className="stroke-secondary fill-surface-container/50" height="180" rx="2" stroke-width="1.5" width="140" x="180" y="60"></rect>
<rect className="stroke-outline fill-surface-container-lowest" height="35" rx="2" stroke-width="1" width="50" x="190" y="70"></rect>
<rect className="stroke-outline fill-surface-container-lowest" height="35" rx="2" stroke-width="1" width="50" x="260" y="70"></rect>
<text className="fill-primary font-body-sm text-[12px] font-medium" x="215" y="160">Queen Bed</text>
{/*  Study Desk Unit  */}
<rect className="stroke-primary fill-surface-container/40" height="150" rx="2" stroke-width="1.5" width="100" x="350" y="60"></rect>
<circle className="stroke-secondary fill-surface-container-lowest" cx="400" cy="190" r="16" stroke-width="1.2"></circle>
<text className="fill-primary font-body-sm text-[11px]" x="365" y="130">Flight Desk</text>
{/*  Ensuite Bathroom Partition  */}
<rect className="stroke-primary fill-surface-container/30" height="160" stroke-width="2" width="100" x="470" y="190"></rect>
<circle className="stroke-outline fill-surface-container-lowest" cx="520" cy="270" r="28" stroke-width="1"></circle>
<text className="fill-on-surface-variant font-body-sm text-[10px]" x="495" y="275">Rain Shower</text>
{/*  Wardrobe & Flight Luggage Locker  */}
<rect className="stroke-primary" height="75" stroke-width="1.5" width="150" x="180" y="275"></rect>
<text className="fill-on-surface font-body-sm text-[11px]" x="210" y="318">Gear Locker &amp; Uniforms</text>
{/*  Interactive Hotspots  */}
{/*  Hotspot 1: Flight Desk  */}
<g className="cursor-pointer group" onClick={() => setActiveHotspot("desk")}>
<circle className="fill-secondary-container stroke-secondary animate-pulse" cx="400" cy="110" r="12" stroke-width="2"></circle>
<text className="fill-on-secondary-container font-label-caps text-[10px] font-bold" x="397" y="114">1</text>
</g>
{/*  Hotspot 2: Soundproof Glass  */}
<g className="cursor-pointer group" onClick={() => setActiveHotspot("glass")}>
<circle className="fill-secondary-container stroke-secondary animate-pulse" cx="150" cy="190" r="12" stroke-width="2"></circle>
<text className="fill-on-secondary-container font-label-caps text-[10px] font-bold" x="147" y="194">2</text>
</g>
{/*  Hotspot 3: Uniform Locker  */}
<g className="cursor-pointer group" onClick={() => setActiveHotspot("locker")}>
<circle className="fill-secondary-container stroke-secondary" cx="255" cy="312" r="12" stroke-width="2"></circle>
<text className="fill-on-secondary-container font-label-caps text-[10px] font-bold" x="252" y="316">3</text>
</g>
{/*  Hotspot 4: Inverter A/C  */}
<g className="cursor-pointer group" onClick={() => setActiveHotspot("ac")}>
<circle className="fill-secondary-container stroke-secondary" cx="340" cy="40" r="12" stroke-width="2"></circle>
<text className="fill-on-secondary-container font-label-caps text-[10px] font-bold" x="337" y="44">4</text>
</g>
</svg>
{/*  Bottom Floating Hint  */}
<div className="absolute bottom-2 left-4 right-4 flex items-center justify-between text-on-surface-variant font-label-caps text-[11px] bg-surface/90 backdrop-blur-sm px-3 py-1.5 rounded">
<span>Interactive Blueprints: Click numbered nodes (1-4)</span>
<span className="text-secondary font-semibold">Scale: 1:50 Metric</span>
</div>
</div>
</div>
{/*  Hotspot Dynamic Inspector Card  */}
<div className="lg:col-span-5 flex flex-col gap-space-md">
<div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-md lg:p-space-lg rounded-xl shadow-sm" id="hotspot-detail">
<div className="flex items-center gap-space-xs text-secondary font-label-caps text-label-caps mb-1 uppercase">
<span className="material-symbols-outlined text-[18px]">verified_user</span>
<span>Cadet Ergonomics Standard</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary" id="hotspot-title">
              Ergonomic Flight Planning Workstation
            </h3>
<p className="font-body-md text-body-md text-on-surface-variant mt-2" id="hotspot-desc">
              Constructed with broad solid oak drafting tables capable of holding 1:500,000 WAC and sectional maps simultaneously. Includes dual 100W USB-C fast charging stations for iPad Electronic Flight Bags (EFB) and headset docks.
            </p>
<div className="mt-space-md pt-space-sm border-t border-surface-variant flex items-center justify-between font-label-caps text-label-caps">
<span className="text-on-surface-variant">Specification Index:</span>
<span className="text-primary font-semibold" id="hotspot-metric">{hotspots[activeHotspot].metric}</span>
</div>
</div>
{/*  Suite Amenity Checklist Grid  */}
<div className="grid grid-cols-2 gap-space-sm">
<div className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-container-lowest shadow-sm">
<span className="material-symbols-outlined text-secondary text-[20px]">air</span>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-primary font-semibold">Silent Inverter A/C</span>
<span className="font-label-caps text-[10px] text-on-surface-variant">19dB Whispering Mode</span>
</div>
</div>
<div className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-container-lowest shadow-sm">
<span className="material-symbols-outlined text-secondary text-[20px]">wifi</span>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-primary font-semibold">Starlink Terminal</span>
<span className="font-label-caps text-[10px] text-on-surface-variant">Low-Latency Uplink</span>
</div>
</div>
<div className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-container-lowest shadow-sm">
<span className="material-symbols-outlined text-secondary text-[20px]">dry_cleaning</span>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-primary font-semibold">Uniform Valet</span>
<span className="font-label-caps text-[10px] text-on-surface-variant">Twice Weekly Pressing</span>
</div>
</div>
<div className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-container-lowest shadow-sm">
<span className="material-symbols-outlined text-secondary text-[20px]">bolt</span>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-primary font-semibold">100% Power Uptime</span>
<span className="font-label-caps text-[10px] text-on-surface-variant">Dual Industrial Gensets</span>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
{/*  Accommodation Tier Comparison Cards  */}
<section className="w-full max-w-6xl mx-auto px-gutter-mobile lg:px-gutter mt-space-xl">
<div className="flex flex-col gap-space-xs text-center max-w-2xl mx-auto mb-space-lg">
<span className="font-label-caps text-label-caps text-secondary tracking-widest uppercase font-semibold">Tiered Boarding Structure</span>
<h2 className="font-headline-lg text-headline-lg text-primary">Residence Options Tailored for Focus</h2>
<p className="font-body-md text-body-md text-on-surface-variant">
        Every residential option includes complete daily meals, housekeeping, utilities, and high-speed satellite infrastructure.
      </p>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md lg:gap-space-lg">
{/*  Tier 1: Twin Suite  */}
<div className="bg-surface-container-lowest rounded-2xl border border-[#d8d4ca] p-space-lg shadow-sm flex flex-col justify-between">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="px-space-sm py-1 rounded-full bg-surface-container text-primary font-label-caps text-label-caps">Included In Tuition</span>
<span className="material-symbols-outlined text-outline-variant">bed</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary">Standard Twin Aviator Suite</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            Designed for camaraderie and peer support during ground school and primary flight syllabus.
          </p>
<div className="pt-space-xs pb-space-sm border-b border-surface-variant">
<span className="font-headline-md text-headline-md text-primary">$0</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">/ Included in All Standard Programs</span>
</div>
<ul className="flex flex-col gap-space-xs font-body-sm text-body-sm text-on-surface">
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>2 Twin Orthopedic Mattress Pods</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>Individual Study Carrel &amp; Lamp</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>Shared En-suite Bathroom &amp; Shower</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>Biometric Electronic Keycard Access</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>3 Daily Buffet Meals at Aviators Bistro</span>
</li>
</ul>
</div>
<div className="mt-space-lg">
<button className="w-full py-space-sm rounded bg-surface-container hover:bg-surface-container-high text-primary font-label-md text-label-md transition-colors">
            Default Plan Included
          </button>
</div>
</div>
{/*  Tier 2: Private Officer Suite (Prominent)  */}
<div className="bg-surface-container-lowest rounded-2xl border border-[#d8d4ca] p-space-lg shadow-md flex flex-col justify-between relative ring-2 ring-secondary/40">
<div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-secondary text-on-secondary px-space-md py-0.5 rounded-full font-label-caps text-label-caps uppercase tracking-widest shadow-sm">
          Recommended for Senior Cadets
        </div>
<div className="flex flex-col gap-space-sm mt-2">
<div className="flex items-center justify-between">
<span className="px-space-sm py-1 rounded-full bg-secondary-container/50 text-secondary font-label-caps text-label-caps">Private Upgrade</span>
<span className="material-symbols-outlined text-secondary">hotel</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary">Private Officer Suite</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            Maximized acoustic solitude for intensive Commercial, Multi-Engine, and Instrument Rating preparation.
          </p>
<div className="pt-space-xs pb-space-sm border-b border-surface-variant">
<span className="font-headline-md text-headline-md text-primary">+$3,400</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">/ Total 12-Month Upgrade</span>
</div>
<ul className="flex flex-col gap-space-xs font-body-sm text-body-sm text-on-surface">
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>Queen-Size Plush Mattress</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>Private Panoramic Balcony</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>Dedicated High-Spec Flight Sim / EFB Workstation</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>Private Ensuite Rain Shower &amp; Refrigerator</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>Priority Daily Laundry &amp; Ironing</span>
</li>
</ul>
</div>
<div className="mt-space-lg">
<button className="w-full py-space-sm rounded bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md transition-colors shadow-sm">
            Select Private Suite
          </button>
</div>
</div>
{/*  Tier 3: Mamburao Beachfront Bungalow  */}
<div className="bg-surface-container-lowest rounded-2xl border border-[#d8d4ca] p-space-lg shadow-sm flex flex-col justify-between">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="px-space-sm py-1 rounded-full bg-surface-container text-primary font-label-caps text-label-caps">Cross-Country Base</span>
<span className="material-symbols-outlined text-outline-variant">cottage</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary">Mamburao Ocean Bungalow</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            Seaside residential detachment occupied during Solo Cross-Country and night-flying flight blocks.
          </p>
<div className="pt-space-xs pb-space-sm border-b border-surface-variant">
<span className="font-headline-md text-headline-md text-primary">Flexible</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">/ Rotation-Based Stay</span>
</div>
<ul className="flex flex-col gap-space-xs font-body-sm text-body-sm text-on-surface">
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>Direct Shoreline Access (2 min walk to hangar)</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>Sunset Veranda &amp; Ocean Breezes</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>Immediate Hangar &amp; Runway Proximity</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>Communal Sunset BBQ Terrace</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
<span>Full Dining Access at Seaside Cadet Lounge</span>
</li>
</ul>
</div>
<div className="mt-space-lg">
<button className="w-full py-space-sm rounded bg-surface-container hover:bg-surface-container-high text-primary font-label-md text-label-md transition-colors">
            Inquire Availability
          </button>
</div>
</div>
</div>
</section>
{/*  Horizontal Rhythmic Timeline: A Day in Cadet Life  */}
<section className="w-full max-w-6xl mx-auto px-gutter-mobile lg:px-gutter mt-space-xl">
<div className="bg-surface-container-low rounded-xl p-space-md lg:p-space-xl shadow-sm">
<div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md mb-space-lg">
<div>
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest font-semibold">Circadian Balance &amp; Operational Cadence</span>
<h2 className="font-headline-lg text-headline-lg text-primary">A Day in the Life of an IP Cadet</h2>
</div>
<div className="flex items-center gap-2 font-label-caps text-label-caps text-on-surface-variant">
<span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
<span>Sample Schedule: Phase II Commercial Flight Stage</span>
</div>
</div>
{/*  Horizontal Step Cards  */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
{/*  Event 1  */}
<div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-md rounded-lg shadow-sm flex flex-col gap-space-xs">
<span className="font-label-caps text-label-caps text-secondary font-bold">06:00 AM • MORNING CALL</span>
<h4 className="font-title-lg text-title-lg text-primary">Weather Briefing &amp; Nutrition</h4>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            Freshly brewed espresso and oats at the Aviators Bistro while synchronizing METAR reports and wind-aloft aloft charts on cadet tablets.
          </p>
</div>
{/*  Event 2  */}
<div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-md rounded-lg shadow-sm flex flex-col gap-space-xs">
<span className="font-label-caps text-label-caps text-secondary font-bold">07:30 AM • RUNWAY SORTIE</span>
<h4 className="font-title-lg text-title-lg text-primary">Flight Block Sortie 1</h4>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            Pre-flight inspection on Cessna 172 or Piper Seneca fleet. Traffic pattern circuits, crosswind practice, or regional coastal legs.
          </p>
</div>
{/*  Event 3  */}
<div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-md rounded-lg shadow-sm flex flex-col gap-space-xs">
<span className="font-label-caps text-label-caps text-secondary font-bold">12:30 PM • MIDDAY RECESS</span>
<h4 className="font-title-lg text-title-lg text-primary">Hot Lunch &amp; Instructor Debrief</h4>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            High-protein meal with peers and flight instructors. Detailed review of Garmin G1000 avionics telemetry logs and approach stabilization.
          </p>
</div>
{/*  Event 4  */}
<div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-md rounded-lg shadow-sm flex flex-col gap-space-xs">
<span className="font-label-caps text-label-caps text-secondary font-bold">05:30 PM • DOWNTIME &amp; PREP</span>
<h4 className="font-title-lg text-title-lg text-primary">Seaside Swim &amp; Next-Day Plan</h4>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            Cadets unwind with laps in the oceanfront pool or gym workout, followed by evening navigation charting in the silent reading lounge.
          </p>
</div>
</div>
</div>
</section>
{/*  Health, Safety & Cultural Wellbeing Infrastructure  */}
<section className="w-full max-w-6xl mx-auto px-gutter-mobile lg:px-gutter mt-space-xl">
<div className="flex flex-col gap-space-xs max-w-2xl mb-space-lg">
<span className="font-label-caps text-label-caps text-secondary tracking-widest uppercase font-semibold">Institutional Safety Shield</span>
<h2 className="font-headline-lg text-headline-lg text-primary">Complete Resident Welfare &amp; Support</h2>
<p className="font-body-md text-body-md text-on-surface-variant">
        IP Aviation Solutions operates on international airline standard duty-time limits and rigorous on-campus student care protocols.
      </p>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
{/*  Welfare Card 1  */}
<div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-lg rounded-xl shadow-sm flex flex-col gap-space-xs">
<div className="w-10 h-10 rounded-full bg-secondary-container/40 flex items-center justify-center text-secondary mb-2">
<span className="material-symbols-outlined text-[22px]">medical_services</span>
</div>
<h3 className="font-title-lg text-title-lg text-primary">On-Campus Medical Bay</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
          Licensed resident nurse station and on-call AME (Aviation Medical Examiner) for routine physical checkups and flight-clearance evaluations.
        </p>
</div>
{/*  Welfare Card 2  */}
<div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-lg rounded-xl shadow-sm flex flex-col gap-space-xs">
<div className="w-10 h-10 rounded-full bg-secondary-container/40 flex items-center justify-center text-secondary mb-2">
<span className="material-symbols-outlined text-[22px]">shield</span>
</div>
<h3 className="font-title-lg text-title-lg text-primary">24/7 Gated Security</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
          Strict airport-perimeter security checkpoint, biometric dormitory access, and comprehensive CCTV monitoring for cadet safety.
        </p>
</div>
{/*  Welfare Card 3  */}
<div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-lg rounded-xl shadow-sm flex flex-col gap-space-xs">
<div className="w-10 h-10 rounded-full bg-secondary-container/40 flex items-center justify-center text-secondary mb-2">
<span className="material-symbols-outlined text-[22px]">restaurant</span>
</div>
<h3 className="font-title-lg text-title-lg text-primary">Cultural Diet Advisory</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
          Full consideration for our international cohort. Dedicated authentic Indian vegetarian cookware, Halal-compliant options, and Western diet balance.
        </p>
</div>
{/*  Welfare Card 4  */}
<div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-lg rounded-xl shadow-sm flex flex-col gap-space-xs">
<div className="w-10 h-10 rounded-full bg-secondary-container/40 flex items-center justify-center text-secondary mb-2">
<span className="material-symbols-outlined text-[22px]">support_agent</span>
</div>
<h3 className="font-title-lg text-title-lg text-primary">Warden &amp; Student Mentor</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
          Full-time residence warden addressing living requirements, airport transfers, foreign exchange support, and family communication channels.
        </p>
</div>
</div>
</section>
{/*  Reservation & Virtual Tour Call-to-Action Panel  */}
<section className="w-full max-w-6xl mx-auto px-gutter-mobile lg:px-gutter mt-space-xl mb-space-xl">
<div className="bg-primary text-on-primary rounded-xl p-space-lg lg:p-space-xl shadow-md relative overflow-hidden">
{/*  Decorative faint aeronautical compass SVG bg  */}
<div className="absolute -right-20 -bottom-20 w-96 h-96 opacity-10 pointer-events-none">
<svg className="w-full h-full stroke-on-primary fill-none" viewBox="0 0 100 100">
<circle cx="50" cy="50" r="48" stroke-dasharray="2 2" stroke-width="0.5"></circle>
<circle cx="50" cy="50" r="38" stroke-width="1"></circle>
<path d="M50 0 L50 100 M0 50 L100 50" stroke-width="0.7"></path>
</svg>
</div>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg relative z-10 items-center">
<div className="lg:col-span-8 flex flex-col gap-space-sm">
<span className="font-label-caps text-label-caps text-secondary-fixed tracking-widest uppercase">Admissions Intake 2025 / 2026</span>
<h2 className="font-headline-lg text-headline-lg text-on-primary">
            Experience the IP Aviation Standard in Person.
          </h2>
<p className="font-body-md text-body-md text-primary-fixed max-w-2xl">
            Book a 1-on-1 virtual guided video tour of our Laoag or Mamburao cadet residences with the Student Life Directorate, or reserve your residential quarters for the upcoming Alpha batch.
          </p>
<div className="flex flex-wrap items-center gap-space-sm pt-space-xs font-label-caps text-label-caps text-on-primary-container">
<span>Direct Line: +63 (2) 8800 2345</span>
<span>•</span>
<span>Email: campuslife@ipaviation.com</span>
<span>•</span>
<span>Admissions Desk: Laoag &amp; New Delhi</span>
</div>
</div>
<div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-space-sm justify-center">
<a className="px-space-lg py-space-md rounded bg-secondary hover:bg-secondary-fixed text-on-primary hover:text-on-secondary-fixed font-label-md text-label-md text-center transition-all shadow-sm" href="#">
            Schedule Virtual Room Tour
          </a>
<a className="px-space-lg py-space-md rounded bg-surface/10 hover:bg-surface/20 text-on-primary font-label-md text-label-md text-center transition-all" href="#">
            Reserve Suite for Next Batch
          </a>
</div>
</div>
</div>
</section>
</div>
{/*  Inline Interaction Logic  */}

    </div>
  );
}
