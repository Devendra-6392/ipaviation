"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function HomePage() {
  const [programmeTab, setProgrammeTab] = useState<"core" | "advanced">("core");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col w-full">
      {submitted && (
        <div className="fixed bottom-6 right-6 z-50 p-4 bg-primary text-on-primary rounded-xl shadow-2xl border border-secondary flex items-center gap-3 animate-bounce">
          <span className="material-symbols-outlined text-secondary">check_circle</span>
          <div>
            <div className="font-semibold text-sm">Application Dossier Received</div>
            <div className="text-xs text-on-primary/80">Flight Operations desk will contact you within 24 hours.</div>
          </div>
        </div>
      )}
      <div className="flex flex-col w-full">
{/*  ==========================================
       SECTION 01: HERO
       ==========================================  */}
<section className="relative w-full overflow-hidden bg-surface pb-space-xl lg:pb-margin pt-space-md lg:pt-space-lg">
<div className="max-w-7xl mx-auto px-gutter-mobile lg:px-gutter">
{/*  Tag / Header meta  */}
<div className="flex flex-wrap items-center justify-between gap-space-sm mb-space-md">
<span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high text-secondary font-label-caps text-label-caps tracking-widest uppercase">
<span className="w-1.5 h-1.5 rounded-full bg-secondary animate-ping"></span>
          CAAP ACCREDITED PILOT ACADEMY • ATO NO. 120-21
        </span>
<div className="hidden md:flex items-center gap-space-sm text-on-surface-variant font-label-caps text-label-caps tracking-wider">
<span>ICAO RECOGNIZED</span>
<span>•</span>
<span>DGCA CONVERSION ALIGNED</span>
<span>•</span>
<span>FLIGHT DISPATCH STATUS: NOMINAL</span>
</div>
</div>
{/*  Main Headline Grid  */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md items-end mb-space-lg">
<div className="lg:col-span-8">
<h1 className="font-headline-lg lg:font-display text-headline-lg lg:text-display text-primary tracking-tight leading-[1.08] mb-space-sm">
            Your Journey to <span className="italic font-normal text-secondary">the Skies.</span>
</h1>
<p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            Professional flight training in the Philippines with uncompromising Swiss instructional precision, Garmin glass-cockpit fleets, and dual sea-to-runway flight environments.
          </p>
</div>
<div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-space-sm">
<a className="inline-flex items-center justify-between px-space-md py-space-sm bg-primary text-on-primary rounded font-label-md text-label-md hover:bg-primary-container hover:text-secondary-fixed transition-all group shadow-sm" href="#programmes">
<span>Explore Programmes</span>
<span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
</a>
<a className="inline-flex items-center justify-between px-space-md py-space-sm bg-surface-container-lowest text-primary border border-surface-container-highest rounded font-label-md text-label-md hover:bg-surface-container transition-all group" href="#admissions">
<span>Apply for 2025 Cadets</span>
<span className="material-symbols-outlined text-[18px] text-secondary group-hover:rotate-45 transition-transform">north_east</span>
</a>
</div>
</div>
{/*  Hero Visual Showcase  */}
<div className="relative w-full rounded-xl overflow-hidden shadow-[0_24px_50px_-20px_rgba(23,36,59,0.08)] bg-surface-container-low">
<div className="relative aspect-[16/9] lg:aspect-[21/9] w-full overflow-hidden">
<img alt="IP Aviation Cessna over Philippine Islands" className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out hover:scale-105" data-alt="Cessna 172 high-wing aircraft in crisp white and navy blue livery soaring smoothly over lush limestone karst tropical islands and vivid azure coral lagoons in the Philippines under bright morning sunlight, crystal clear visibility with warm horizon hues" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBaNEegGlwXC9glsuhmxozibjXEC3cz7D8Z0eGDTpAEfelOxns-yEoHyYAfkCzuk543DM0nkjmlMRxZ2i0Kak3JkCBH6GCT51OjBG7CTUiiqzNI24_6t4tYH32S_5Q86bUS2bQ39AdIlJN6xsh9lnD-Qp8YAQdSV_3bZ4ogL_KBKByszSsXYlbWqLFTH5n3RODL9hap-GjPYIJth5-6pzYeVMuKzqJ0SLFluCq0alI"/>
<div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent pointer-events-none"></div>
{/*  Floating Telemetry HUD pill  */}
<div className="absolute top-space-sm lg:top-space-md left-space-sm lg:left-space-md bg-surface/90 backdrop-blur-md px-space-md py-space-xs rounded-lg shadow-sm flex items-center gap-space-sm text-primary font-label-caps text-label-caps">
<span className="w-2 h-2 rounded-full bg-secondary"></span>
<span>18°10'41"N 120°31'53"E</span>
<span className="text-outline-variant">•</span>
<span>LAOAG BASE (RPLC)</span>
<span className="text-outline-variant">•</span>
<span>FL085</span>
<span className="text-outline-variant">•</span>
<span className="text-secondary font-bold">VFR CAVOK</span>
</div>
{/*  Bottom caption overlay  */}
<div className="absolute bottom-space-sm lg:bottom-space-md left-space-sm lg:left-space-md right-space-sm lg:right-space-md flex flex-wrap items-end justify-between gap-space-sm text-surface-bright">
<div className="max-w-md">
<span className="font-label-caps text-label-caps text-secondary-fixed tracking-widest uppercase">Cross-Country Navigation Block</span>
<p className="font-headline-sm text-headline-sm text-surface-bright font-normal">North Luzon Corridors &amp; Coastal Approaches</p>
</div>
<div className="flex items-center gap-space-sm bg-surface-bright/20 backdrop-blur-md px-space-sm py-1 rounded text-surface-bright font-label-caps text-label-caps">
<span className="material-symbols-outlined text-[16px]">flight_takeoff</span>
<span>Primary Sector: Mindoro to Ilocos</span>
</div>
</div>
</div>
</div>
{/*  Animated Flight Compass / Scroll indicator  */}
<div className="mt-space-md flex items-center justify-between text-on-surface-variant font-label-caps text-label-caps">
<div className="flex items-center gap-2">
<svg className="w-4 h-4 animate-spin text-secondary" fill="none" stroke="currentColor" style={{ 'animationDuration': '12s' }} viewBox="0 0 24 24">
<circle cx="12" cy="12" r="9" stroke-width="1.5"></circle>
<path d="M12 3v3M12 18v3M3 12h3M18 12h3" stroke-width="1.5"></path>
<polygon fill="currentColor" points="12,7 14,12 12,17 10,12"></polygon>
</svg>
<span className="tracking-widest">HEADING 018° • ROTATION SCHEDULE ACTIVE</span>
</div>
<a className="inline-flex items-center gap-1 text-primary hover:text-secondary transition-colors" href="#stats">
<span>DESCENT TO DISPATCH OVERVIEW</span>
<span className="material-symbols-outlined text-[16px] animate-bounce">arrow_downward</span>
</a>
</div>
</div>
</section>
{/*  ==========================================
       SECTION 02: ACADEMY HIGHLIGHTS (STATS)
       ==========================================  */}
<section className="w-full bg-surface py-space-lg lg:py-space-xl" id="stats">
<div className="max-w-7xl mx-auto px-gutter-mobile lg:px-gutter">
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
{/*  Card 1  */}
<div className="p-space-lg bg-surface-container-lowest rounded-xl shadow-[0_12px_30px_-15px_rgba(23,36,59,0.04)] flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
<div>
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">Alumni In Cockpits</span>
<div className="font-display text-display text-primary leading-none my-space-xs font-normal">2,000<span className="text-secondary font-sans font-light">+</span></div>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            Commercial &amp; Private pilots graduated worldwide with verified airline placements across Asia and the Gulf.
          </p>
</div>
{/*  Card 2  */}
<div className="p-space-lg bg-surface-container rounded-xl shadow-[0_12px_30px_-15px_rgba(23,36,59,0.04)] flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
<div>
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">Global Reciprocity</span>
<div className="font-headline-md lg:font-headline-lg text-headline-md lg:text-headline-lg text-primary leading-none my-space-xs font-medium">CAAP &amp; ICAO</div>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            Full Civil Aviation Authority Philippines certification (ATO #120-21) with bilateral conversion pathways.
          </p>
</div>
{/*  Card 3  */}
<div className="p-space-lg bg-surface-container-lowest rounded-xl shadow-[0_12px_30px_-15px_rgba(23,36,59,0.04)] flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
<div>
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">Cadet Velocity</span>
<div className="font-headline-md lg:font-headline-lg text-headline-md lg:text-headline-lg text-primary leading-none my-space-xs font-medium">9–12 Mos</div>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            Fast-track CPL + IR intensive airline pathway supported by twin-base operations with minimal weather downtime.
          </p>
</div>
{/*  Card 4  */}
<div className="p-space-lg bg-surface-container-high rounded-xl shadow-[0_12px_30px_-15px_rgba(23,36,59,0.04)] flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
<div>
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">Operational Bases</span>
<div className="font-headline-md lg:font-headline-lg text-headline-md lg:text-headline-lg text-primary leading-none my-space-xs font-medium">Dual Bases</div>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            Laoag International (2,784m ILS runway with ATC) &amp; Mamburao Coastal Airstrip for rapid solo hours.
          </p>
</div>
</div>
</div>
</section>
{/*  ==========================================
       SECTION 03: ABOUT IP AVIATION
       ==========================================  */}
<section className="w-full bg-surface-bright py-space-xl lg:py-margin">
<div className="max-w-7xl mx-auto px-gutter-mobile lg:px-gutter">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg lg:gap-gutter items-center">
{/*  Visual Cadet Training Column  */}
<div className="lg:col-span-6 relative">
<div className="relative rounded-xl overflow-hidden shadow-[0_20px_45px_-18px_rgba(23,36,59,0.07)]">
<img alt="Cadet in cockpit with Garmin G1000" className="w-full aspect-[4/3] object-cover" data-alt="Professional female flight cadet in crisp pilot uniform and aviation headset inside a modern glass cockpit Cessna aircraft adjusting Garmin flight instruments during pre-flight checks at Laoag International Airport in soft natural morning sunlight" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5JbatVyap-e9EvqJ5OvxciNU29rZ0uNfpaUMuLSbpzzx0P1ntj9Bwnb0w-lglxA4sHZdMOdpFe6CbJbGm5d5lAAgLtxnb7yYIQuvrzq-AInjyhqmptHiC8NWkVM5zT_T9DjJ83nzvYl32aL3Vh7un--RSvnti70i8_fQQkFYfkZx_w0jnLP-f2rgRFd6U8ZHCOzA979-kpr5Mdb7s_3hQUaCEHbKqC-2qUIrmla0"/>
<div className="absolute bottom-4 right-4 bg-surface-container-lowest/95 backdrop-blur px-space-md py-space-xs rounded shadow-sm text-primary font-label-caps text-label-caps">
              COCKPIT PROCEDURAL DRILL • RPLC BASE
            </div>
</div>
{/*  Editorial pull quote badge  */}
<div className="mt-space-md p-space-md bg-surface-container-low rounded-lg">
<p className="font-headline-sm text-headline-sm italic text-primary leading-snug">
              "Aviation is not just a technical career — it is an art of uncompromising discipline and calculated poise."
            </p>
<span className="block mt-2 font-label-caps text-label-caps text-secondary uppercase tracking-wider">— IP Aviation Flight Standards Board</span>
</div>
</div>
{/*  Editorial Content Column  */}
<div className="lg:col-span-6 flex flex-col gap-space-md">
<div className="flex items-center gap-2">
<span className="w-6 h-[1.5px] bg-secondary"></span>
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">ABOUT IP AVIATION</span>
</div>
<h2 className="font-headline-lg text-headline-lg text-primary leading-tight">
            Where Ambition Takes Flight with Purpose and Precision.
          </h2>
<p className="font-body-md text-body-md text-on-surface-variant">
            Headquartered in the Philippines, IP Aviation Solutions was established to challenge conventional flight school paradigms. By bridging European-standard syllabus engineering with the rich microclimates and expansive airspace of the Philippine archipelago, we graduate pilots who read the sky as second nature.
          </p>
{/*  Vision & Mission Side-by-Side  */}
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md mt-space-sm pt-space-md bg-surface-container-lowest p-space-md rounded-xl">
<div className="flex flex-col gap-1">
<div className="flex items-center gap-1.5 text-secondary">
<span className="material-symbols-outlined text-[18px]">visibility</span>
<span className="font-label-caps text-label-caps uppercase font-bold text-primary">Our Vision</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
                To be Southeast Asia's foremost flight training institution, shaping world-class aviators anchored in discipline, precision, and aeronautical mastery.
              </p>
</div>
<div className="flex flex-col gap-1">
<div className="flex items-center gap-1.5 text-secondary">
<span className="material-symbols-outlined text-[18px]">target</span>
<span className="font-label-caps text-label-caps uppercase font-bold text-primary">Our Mission</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
                Delivering uncompromising flight standards through high-hour flight instructors, modern glass-cockpit fleet, and seamless DGCA/FAA license conversion support.
              </p>
</div>
</div>
<div className="flex items-center gap-space-md pt-space-xs">
<a className="inline-flex items-center gap-2 text-primary font-label-md text-label-md hover:text-secondary transition-colors underline decoration-secondary underline-offset-8" href="#locations">
<span>Inspect Operational Airfields</span>
<span className="material-symbols-outlined text-[18px]">east</span>
</a>
</div>
</div>
</div>
</div>
</section>
{/*  ==========================================
       SECTION 04: TRAINING LOCATIONS (DUAL BASE)
       ==========================================  */}
<section className="w-full bg-surface py-space-xl lg:py-margin" id="locations">
<div className="max-w-7xl mx-auto px-gutter-mobile lg:px-gutter">
{/*  Section Title Header  */}
<div className="flex flex-col md:flex-row md:items-end justify-between mb-space-xl gap-space-md">
<div>
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block mb-2">STRATEGIC AERODROMES</span>
<h2 className="font-headline-lg text-headline-lg text-primary">Dual Flight Bases Designed for Real Airline Competency.</h2>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant max-w-md">
          Unlike single-airfield operations choked by airspace bottlenecks, our twin-base structure guarantees rapid progression from solo coastal circuits to high-density ATC instrument arrivals.
        </p>
</div>
{/*  Base Cards Grid  */}
<div className="grid grid-cols-1 lg:grid-cols-2 gap-space-lg">
{/*  Base 1: Laoag  */}
<div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_16px_36px_-16px_rgba(23,36,59,0.06)] flex flex-col justify-between">
<div className="p-space-lg">
<div className="flex items-center justify-between mb-space-sm">
<span className="px-space-sm py-0.5 rounded bg-primary text-on-primary font-label-caps text-label-caps tracking-wider uppercase">Northern Gateway</span>
<span className="font-label-caps text-label-caps text-secondary font-mono">ELEV 25 FT • 18°10′41″N</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary mb-1">Laoag International Airport (RPLC)</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
              Full-scale international commercial aerodrome giving cadets daily operational exposure to air traffic control, wide-body operations, and complex instrument approaches.
            </p>
{/*  Specs Grid  */}
<div className="grid grid-cols-2 sm:grid-cols-3 gap-space-sm bg-surface-container-low p-space-md rounded-lg font-body-sm text-body-sm mb-space-md">
<div>
<span className="block font-label-caps text-label-caps text-outline uppercase">Runway Length</span>
<span className="font-semibold text-primary">2,784 m (Concrete)</span>
</div>
<div>
<span className="block font-label-caps text-label-caps text-outline uppercase">Runway Headings</span>
<span className="font-semibold text-primary">RWY 01 / RWY 19</span>
</div>
<div>
<span className="block font-label-caps text-label-caps text-outline uppercase">ATC System</span>
<span className="font-semibold text-primary">Class D / Radar App</span>
</div>
<div>
<span className="block font-label-caps text-label-caps text-outline uppercase">Approach Aids</span>
<span className="font-semibold text-primary">ILS, VOR/DME, RNAV</span>
</div>
<div>
<span className="block font-label-caps text-label-caps text-outline uppercase">Tower Freq</span>
<span className="font-semibold text-primary">118.10 MHz</span>
</div>
<div>
<span className="block font-label-caps text-label-caps text-outline uppercase">Night Operations</span>
<span className="font-semibold text-primary">Full Cat-1 Runway Lighting</span>
</div>
</div>
<ul className="flex flex-col gap-2 font-body-sm text-body-sm text-on-surface-variant">
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-[16px] text-secondary">verified</span>
                Seamless integration with scheduled commercial traffic (Philippine Airlines, Cebu Pacific)
              </li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-[16px] text-secondary">verified</span>
                Direct access to northern mountain cross-country waypoints and oceanic flight paths
              </li>
</ul>
</div>
<div className="px-space-lg pb-space-lg pt-0">
<div className="flex items-center justify-between text-secondary font-label-caps text-label-caps pt-space-sm border-t border-surface-container">
<span>INSTRUMENT &amp; COMMERCIAL PHASE HUB</span>
<span className="material-symbols-outlined text-[18px]">flight</span>
</div>
</div>
</div>
{/*  Base 2: Mamburao  */}
<div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_16px_36px_-16px_rgba(23,36,59,0.06)] flex flex-col justify-between">
<div>
<div className="relative aspect-[16/9] w-full overflow-hidden">
<img alt="Mamburao Coastal Runway RPUM" className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" data-alt="Aerial bird's eye view of Mamburao airstrip runway hugging the sparkling turquoise coastline of Occidental Mindoro Philippines with parked training Cessna aircraft lined on the apron under bright tropical midday sunshine" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSLlD7WGlitll1fFqerj_LjQzvVSl2I4f4BS3gFtPCZo_l0JlgI9zsIy7C5ZzH7K6MDiFiTW2MdGDY3OnS_MDlC2Emg7nh2iTiZmYNSSSmbCleU7194MpX_cNHs-ubIrT5zef1MCphEcCTsJXbaMAovT7HIDIloxMwxFnPUFt86VPp18k90K0KoGWL-_eXeba3mxHTtSIAWAZhNnVnB839ssjjcixiV8yfVvyjJOA"/>
<div className="absolute top-3 left-3 bg-surface/90 backdrop-blur px-space-sm py-1 rounded text-primary font-label-caps text-label-caps">
                PRIMARY FLIGHT NURSERY
              </div>
</div>
<div className="p-space-lg">
<div className="flex items-center justify-between mb-space-sm">
<span className="px-space-sm py-0.5 rounded bg-secondary-container text-on-secondary-container font-label-caps text-label-caps tracking-wider uppercase">Coastal Sanctuary</span>
<span className="font-label-caps text-label-caps text-secondary font-mono">ELEV 13 FT • 13°12′32″N</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary mb-1">Mamburao Airport (RPUM)</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
                Uncongested coastal runway flanked by the West Philippine Sea and Mount Halcon. The premier training strip for rapid pre-solo circuit repetitions and cross-island navigation.
              </p>
{/*  Specs Grid  */}
<div className="grid grid-cols-2 sm:grid-cols-3 gap-space-sm bg-surface-container-low p-space-md rounded-lg font-body-sm text-body-sm mb-space-md">
<div>
<span className="block font-label-caps text-label-caps text-outline uppercase">Runway Length</span>
<span className="font-semibold text-primary">1,400 m (Asphalt)</span>
</div>
<div>
<span className="block font-label-caps text-label-caps text-outline uppercase">Runway Headings</span>
<span className="font-semibold text-primary">RWY 16 / RWY 34</span>
</div>
<div>
<span className="block font-label-caps text-label-caps text-outline uppercase">Traffic Flow</span>
<span className="font-semibold text-primary">Zero Holding Delays</span>
</div>
<div>
<span className="block font-label-caps text-label-caps text-outline uppercase">Primary Focus</span>
<span className="font-semibold text-primary">Ab-Initio / PPL Circuits</span>
</div>
<div>
<span className="block font-label-caps text-label-caps text-outline uppercase">Weather Pattern</span>
<span className="font-semibold text-primary">320+ Clear Flying Days</span>
</div>
<div>
<span className="block font-label-caps text-label-caps text-outline uppercase">Airstrip CTAF</span>
<span className="font-semibold text-primary">122.80 MHz</span>
</div>
</div>
<ul className="flex flex-col gap-2 font-body-sm text-body-sm text-on-surface-variant">
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-[16px] text-secondary">verified</span>
                  Zero wait-time at the hold short line — 100% of engine time is dedicated to training
                </li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-[16px] text-secondary">verified</span>
                  Scenic cross-country hops to Subic Bay, Lubang Island, and Clark
                </li>
</ul>
</div>
</div>
<div className="px-space-lg pb-space-lg pt-0">
<div className="flex items-center justify-between text-secondary font-label-caps text-label-caps pt-space-sm border-t border-surface-container">
<span>AB-INITIO SOLO CIRCUIT COMMAND</span>
<span className="material-symbols-outlined text-[18px]">beach_access</span>
</div>
</div>
</div>
</div>
</div>
</section>
{/*  ==========================================
       SECTION 05: WHY IP AVIATION (6 PILLARS)
       ==========================================  */}
<section className="w-full bg-surface-bright py-space-xl lg:py-margin">
<div className="max-w-7xl mx-auto px-gutter-mobile lg:px-gutter">
<div className="text-center max-w-3xl mx-auto mb-space-xl">
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block mb-2">THE INSTITUTIONAL ADVANTAGE</span>
<h2 className="font-headline-lg text-headline-lg text-primary mb-space-sm">Engineered for First-Officer Excellence.</h2>
<p className="font-body-md text-body-md text-on-surface-variant">
          We strip away operational friction to deliver an accelerated, rigorous training continuum that airline recruitment boards respect.
        </p>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-md">
{/*  Pillar 1  */}
<div className="p-space-lg bg-surface-container-lowest rounded-xl shadow-[0_12px_28px_-15px_rgba(23,36,59,0.03)] flex flex-col justify-between">
<div>
<div className="w-10 h-10 rounded bg-surface-container flex items-center justify-center text-primary mb-space-md">
<span className="material-symbols-outlined text-[22px]">workspace_premium</span>
</div>
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-wider block mb-1">01 / Efficacy</span>
<h3 className="font-title-lg text-title-lg text-primary mb-space-xs font-semibold">98% First-Time CAAP Pass Rate</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              Systematic question-bank immersion, automated procedural trainers, and thorough oral mock exams ensure cadets clear regulatory milestones with absolute confidence.
            </p>
</div>
<div className="mt-space-md pt-space-xs text-secondary font-label-caps text-label-caps">UNCOMPROMISING METRICS</div>
</div>
{/*  Pillar 2  */}
<div className="p-space-lg bg-surface-container-lowest rounded-xl shadow-[0_12px_28px_-15px_rgba(23,36,59,0.03)] flex flex-col justify-between">
<div>
<div className="w-10 h-10 rounded bg-surface-container flex items-center justify-center text-primary mb-space-md">
<span className="material-symbols-outlined text-[22px]">military_tech</span>
</div>
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-wider block mb-1">02 / Pedagogy</span>
<h3 className="font-title-lg text-title-lg text-primary mb-space-xs font-semibold">Dedicated Flight Instructors</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              Trained under senior flight captains and certified CFI/CFIIs with over 40,000 combined hours. We teach threat and error management (TEM) from day one.
            </p>
</div>
<div className="mt-space-md pt-space-xs text-secondary font-label-caps text-label-caps">CAPTAINCY MENTORSHIP</div>
</div>
{/*  Pillar 3  */}
<div className="p-space-lg bg-surface-container-lowest rounded-xl shadow-[0_12px_28px_-15px_rgba(23,36,59,0.03)] flex flex-col justify-between">
<div>
<div className="w-10 h-10 rounded bg-surface-container flex items-center justify-center text-primary mb-space-md">
<span className="material-symbols-outlined text-[22px]">wb_sunny</span>
</div>
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-wider block mb-1">03 / Climatology</span>
<h3 className="font-title-lg text-title-lg text-primary mb-space-xs font-semibold">300+ Tropical Flying Days</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              The geographical distribution of our dual airfields enables instant dispatch adjustments when seasonal squalls emerge. Cadets log flight hours predictably and steadily.
            </p>
</div>
<div className="mt-space-md pt-space-xs text-secondary font-label-caps text-label-caps">YEAR-ROUND FLIGHT STATUS</div>
</div>
{/*  Pillar 4  */}
<div className="p-space-lg bg-surface-container-lowest rounded-xl shadow-[0_12px_28px_-15px_rgba(23,36,59,0.03)] flex flex-col justify-between">
<div>
<div className="w-10 h-10 rounded bg-surface-container flex items-center justify-center text-primary mb-space-md">
<span className="material-symbols-outlined text-[22px]">developer_board</span>
</div>
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-wider block mb-1">04 / Avionics</span>
<h3 className="font-title-lg text-title-lg text-primary mb-space-xs font-semibold">Garmin G1000 Glass Cockpit</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              Skip obsolete steam gauges. Cadets train on synthetic vision, PFD/MFD integrated navigation screens identical to airline airliner flight decks.
            </p>
</div>
<div className="mt-space-md pt-space-xs text-secondary font-label-caps text-label-caps">AIRLINE READINESS</div>
</div>
{/*  Pillar 5  */}
<div className="p-space-lg bg-surface-container-lowest rounded-xl shadow-[0_12px_28px_-15px_rgba(23,36,59,0.03)] flex flex-col justify-between">
<div>
<div className="w-10 h-10 rounded bg-surface-container flex items-center justify-center text-primary mb-space-md">
<span className="material-symbols-outlined text-[22px]">group</span>
</div>
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-wider block mb-1">05 / Ratio</span>
<h3 className="font-title-lg text-title-lg text-primary mb-space-xs font-semibold">1:4 Instructor-to-Cadet Ratio</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              We cap batch admissions to preserve personalized one-on-one pre-flight briefings, post-flight telemetry analysis, and individual airmanship guidance.
            </p>
</div>
<div className="mt-space-md pt-space-xs text-secondary font-label-caps text-label-caps">INDIVIDUAL ATTENTION</div>
</div>
{/*  Pillar 6  */}
<div className="p-space-lg bg-surface-container-lowest rounded-xl shadow-[0_12px_28px_-15px_rgba(23,36,59,0.03)] flex flex-col justify-between">
<div>
<div className="w-10 h-10 rounded bg-surface-container flex items-center justify-center text-primary mb-space-md">
<span className="material-symbols-outlined text-[22px]">shield</span>
</div>
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-wider block mb-1">06 / Security</span>
<h3 className="font-title-lg text-title-lg text-primary mb-space-xs font-semibold">Safety Management System (SMS)</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              ICAO-compliant Safety Management System with non-punitive occurrence reporting, daily airworthiness inspections, and factory-authorized maintenance workshops.
            </p>
</div>
<div className="mt-space-md pt-space-xs text-secondary font-label-caps text-label-caps">ZERO COMPROMISE STANDARDS</div>
</div>
</div>
</div>
</section>
{/*  ==========================================
       SECTION 06: TRAINING PROGRAMMES
       ==========================================  */}
<section className="w-full bg-surface py-space-xl lg:py-margin" id="programmes">
<div className="max-w-7xl mx-auto px-gutter-mobile lg:px-gutter">
<div className="flex flex-col md:flex-row md:items-end justify-between mb-space-xl gap-space-md">
<div>
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block mb-2">CURRICULAR RIGOR</span>
<h2 className="font-headline-lg text-headline-lg text-primary">Flight Training Programmes.</h2>
</div>
<div className="flex items-center gap-2 p-1 bg-surface-container rounded-lg font-label-caps text-label-caps">
<button className="px-space-md py-1.5 rounded bg-primary text-on-primary font-semibold transition-all" id="btn-core" onClick={() => setProgrammeTab("core")}>Core Licences</button>
<button className="px-space-md py-1.5 rounded text-on-surface-variant hover:text-primary transition-all" id="btn-advanced" onClick={() => setProgrammeTab("advanced")}>Advanced &amp; Simulators</button>
</div>
</div>
{/*  Core Licences Grid  */}
<div id="tab-core-content" className={programmeTab === "core" ? "grid grid-cols-1 md:grid-cols-3 gap-space-md" : "hidden"}>
{/*  PPL  */}
<div className="p-space-lg bg-surface-container-lowest rounded-xl shadow-[0_16px_36px_-16px_rgba(23,36,59,0.05)] flex flex-col justify-between">
<div>
<div className="flex items-center justify-between mb-space-sm">
<span className="px-2.5 py-0.5 rounded bg-surface-container text-secondary font-label-caps text-label-caps uppercase">FOUNDATION</span>
<span className="font-label-caps text-label-caps text-outline">EST. 2–3 MONTHS</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary mb-2">Private Pilot Licence (PPL)</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
              The cornerstone of your aviation career. Master basic aerodynamics, air law, visual flight maneuvers, and achieve your historic first solo flight.
            </p>
<div className="space-y-2 py-space-sm border-t border-b border-surface-container font-body-sm text-body-sm">
<div className="flex justify-between"><span className="text-on-surface-variant">Flight Hours:</span><span className="font-medium text-primary">45 Hours Minimum</span></div>
<div className="flex justify-between"><span className="text-on-surface-variant">Ground School:</span><span className="font-medium text-primary">120 Academic Hours</span></div>
<div className="flex justify-between"><span className="text-on-surface-variant">Solo Requirement:</span><span className="font-medium text-primary">10 Solo Hours</span></div>
<div className="flex justify-between"><span className="text-on-surface-variant">Aircraft:</span><span className="font-medium text-primary">Cessna 152 / C172</span></div>
</div>
</div>
<div className="mt-space-md">
<a className="w-full inline-flex items-center justify-center py-2.5 px-space-md rounded bg-surface-container-high hover:bg-primary hover:text-on-primary text-primary font-label-md text-label-md transition-all" href="#admissions">
              Request PPL Syllabus
            </a>
</div>
</div>
{/*  CPL (Featured)  */}
<div className="p-space-lg bg-surface-container rounded-xl shadow-[0_20px_45px_-18px_rgba(23,36,59,0.08)] flex flex-col justify-between relative transform lg:-translate-y-2">
<div className="absolute -top-3 right-6 px-3 py-0.5 rounded-full bg-secondary text-surface-bright font-label-caps text-label-caps uppercase tracking-wider">
            PRIMARY AIRLINE TRACK
          </div>
<div>
<div className="flex items-center justify-between mb-space-sm">
<span className="px-2.5 py-0.5 rounded bg-primary text-on-primary font-label-caps text-label-caps uppercase">PROFESSIONAL</span>
<span className="font-label-caps text-label-caps text-secondary font-semibold">EST. 6–8 MONTHS</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary mb-2">Commercial Pilot Licence (CPL)</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
              Develop commanding professional airmanship, complex aircraft operations, commercial cross-country navigation, and rigorous precision maneuvers.
            </p>
<div className="space-y-2 py-space-sm border-t border-b border-surface-container-highest font-body-sm text-body-sm">
<div className="flex justify-between"><span className="text-on-surface-variant">Flight Hours:</span><span className="font-semibold text-primary">150–200 Hours</span></div>
<div className="flex justify-between"><span className="text-on-surface-variant">Cross Country:</span><span className="font-medium text-primary">300 NM Tri-Point Solo</span></div>
<div className="flex justify-between"><span className="text-on-surface-variant">Night Flying:</span><span className="font-medium text-primary">5 Night Flight Hours</span></div>
<div className="flex justify-between"><span className="text-on-surface-variant">Checkride:</span><span className="font-medium text-primary">CAAP Designated Examiner</span></div>
</div>
</div>
<div className="mt-space-md">
<a className="w-full inline-flex items-center justify-center py-2.5 px-space-md rounded bg-primary text-on-primary hover:bg-primary-container hover:text-secondary-fixed font-label-md text-label-md transition-all shadow-sm" href="#admissions">
              Enrol in CPL Pathway
            </a>
</div>
</div>
{/*  Instrument Rating  */}
<div className="p-space-lg bg-surface-container-lowest rounded-xl shadow-[0_16px_36px_-16px_rgba(23,36,59,0.05)] flex flex-col justify-between">
<div>
<div className="flex items-center justify-between mb-space-sm">
<span className="px-2.5 py-0.5 rounded bg-surface-container text-secondary font-label-caps text-label-caps uppercase">ADAPTATION</span>
<span className="font-label-caps text-label-caps text-outline">EST. 1–2 MONTHS</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary mb-2">Instrument Rating (IR)</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
              Learn to fly solely by reference to cockpit instruments under zero-visibility conditions (IMC), master ILS/VOR approaches and holding patterns.
            </p>
<div className="space-y-2 py-space-sm border-t border-b border-surface-container font-body-sm text-body-sm">
<div className="flex justify-between"><span className="text-on-surface-variant">Instrument Hours:</span><span className="font-medium text-primary">40 Instrument Hours</span></div>
<div className="flex justify-between"><span className="text-on-surface-variant">Sim / Aircraft:</span><span className="font-medium text-primary">20h Sim + 20h Flight</span></div>
<div className="flex justify-between"><span className="text-on-surface-variant">Navigation:</span><span className="font-medium text-primary">VOR / ILS / PBN / RNAV</span></div>
<div className="flex justify-between"><span className="text-on-surface-variant">Requirement:</span><span className="font-medium text-primary">Pre-requisite for Airlines</span></div>
</div>
</div>
<div className="mt-space-md">
<a className="w-full inline-flex items-center justify-center py-2.5 px-space-md rounded bg-surface-container-high hover:bg-primary hover:text-on-primary text-primary font-label-md text-label-md transition-all" href="#admissions">
              Request IR Syllabus
            </a>
</div>
</div>
</div>
{/*  Advanced Licences Grid (Hidden by default, toggled via JS)  */}
<div id="tab-advanced-content" className={programmeTab === "advanced" ? "grid grid-cols-1 md:grid-cols-2 gap-space-md" : "hidden"}>
{/*  Multi-Engine Rating  */}
<div className="p-space-lg bg-surface-container-lowest rounded-xl shadow-[0_16px_36px_-16px_rgba(23,36,59,0.05)] flex flex-col justify-between">
<div>
<div className="flex items-center justify-between mb-space-sm">
<span className="px-2.5 py-0.5 rounded bg-surface-container text-secondary font-label-caps text-label-caps uppercase">TWIN-ENGINE</span>
<span className="font-label-caps text-label-caps text-outline">EST. 3–4 WEEKS</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary mb-2">Multi-Engine Rating (MER)</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
              Handle twin-engine aerodynamics, critical engine failure drills, Vmc considerations, and asymmetric thrust cross-country flights.
            </p>
<div className="space-y-2 py-space-sm border-t border-b border-surface-container font-body-sm text-body-sm">
<div className="flex justify-between"><span className="text-on-surface-variant">Twin Flight Hours:</span><span className="font-medium text-primary">15–20 Multi-Engine Hours</span></div>
<div className="flex justify-between"><span className="text-on-surface-variant">Aircraft:</span><span className="font-medium text-primary">Piper PA-23 Aztec Twin</span></div>
<div className="flex justify-between"><span className="text-on-surface-variant">Focus:</span><span className="font-medium text-primary">Single-Engine Climb &amp; Drift</span></div>
</div>
</div>
<div className="mt-space-md">
<a className="w-full inline-flex items-center justify-center py-2.5 px-space-md rounded bg-surface-container-high hover:bg-primary text-primary hover:text-on-primary font-label-md text-label-md transition-all" href="#admissions">
              Inquire Multi-Engine
            </a>
</div>
</div>
{/*  Flight Instructor Rating  */}
<div className="p-space-lg bg-surface-container-lowest rounded-xl shadow-[0_16px_36px_-16px_rgba(23,36,59,0.05)] flex flex-col justify-between">
<div>
<div className="flex items-center justify-between mb-space-sm">
<span className="px-2.5 py-0.5 rounded bg-surface-container text-secondary font-label-caps text-label-caps uppercase">INSTRUCTION</span>
<span className="font-label-caps text-label-caps text-outline">EST. 2 MONTHS</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary mb-2">Flight Instructor (FI/CFI)</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
              Transform into an educator. Master right-hand seat flight operations, instructional psychology, critique protocols, and aerobatic spin recovery.
            </p>
<div className="space-y-2 py-space-sm border-t border-b border-surface-container font-body-sm text-body-sm">
<div className="flex justify-between"><span className="text-on-surface-variant">Right-Seat Hours:</span><span className="font-medium text-primary">25–30 Flight Hours</span></div>
<div className="flex justify-between"><span className="text-on-surface-variant">Career Pathway:</span><span className="font-medium text-primary">Academy Hire Opportunities</span></div>
<div className="flex justify-between"><span className="text-on-surface-variant">Hours Target:</span><span className="font-medium text-primary">Fast Log-Hours to 1,500</span></div>
</div>
</div>
<div className="mt-space-md">
<a className="w-full inline-flex items-center justify-center py-2.5 px-space-md rounded bg-surface-container-high hover:bg-primary text-primary hover:text-on-primary font-label-md text-label-md transition-all" href="#admissions">
              Inquire CFI Program
            </a>
</div>
</div>
{/*  Airbus A320 Simulator Prep  */}
<div className="p-space-lg bg-surface-container-lowest rounded-xl shadow-[0_16px_36px_-16px_rgba(23,36,59,0.05)] flex flex-col justify-between">
<div>
<div className="flex items-center justify-between mb-space-sm">
<span className="px-2.5 py-0.5 rounded bg-surface-container text-secondary font-label-caps text-label-caps uppercase">SIMULATION</span>
<span className="font-label-caps text-label-caps text-outline">EST. 10–14 DAYS</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary mb-2">Airbus A320 / ATR Prep</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
              Bridge the jump from general aviation to airline cockpits. Fly-by-wire familiarization, multi-crew cooperation (MCC), and ECAM abnormal procedures.
            </p>
<div className="space-y-2 py-space-sm border-t border-b border-surface-container font-body-sm text-body-sm">
<div className="flex justify-between"><span className="text-on-surface-variant">Sim Platform:</span><span className="font-medium text-primary">A320 FNPT II &amp; Redbird FMX</span></div>
<div className="flex justify-between"><span className="text-on-surface-variant">Curriculum:</span><span className="font-medium text-primary">Jet Orientation Course (JOC)</span></div>
<div className="flex justify-between"><span className="text-on-surface-variant">Assessment:</span><span className="font-medium text-primary">Airline Simulator Screening</span></div>
</div>
</div>
<div className="mt-space-md">
<a className="w-full inline-flex items-center justify-center py-2.5 px-space-md rounded bg-surface-container-high hover:bg-primary text-primary hover:text-on-primary font-label-md text-label-md transition-all" href="#admissions">
              Inquire Sim Courses
            </a>
</div>
</div>
</div>
</div>
</section>
{/*  ==========================================
       SECTION 07: FLEET & SIMULATORS
       ==========================================  */}
<section className="w-full bg-surface-bright py-space-xl lg:py-margin" id="fleet">
<div className="max-w-7xl mx-auto px-gutter-mobile lg:px-gutter">
<div className="flex flex-col md:flex-row md:items-end justify-between mb-space-xl gap-space-md">
<div>
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block mb-2">PRECISION APPARATUS</span>
<h2 className="font-headline-lg text-headline-lg text-primary">Modern Fleet &amp; Approved Flight Simulators.</h2>
</div>
<div className="font-label-caps text-label-caps text-on-surface-variant">
          MAINTAINED UNDER CAAP APPROVED AMO STANDARDS
        </div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
{/*  Fleet 1  */}
<div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_12px_30px_-15px_rgba(23,36,59,0.04)] flex flex-col">
<div className="p-space-md flex flex-col justify-between flex-grow">
<div>
<span className="font-label-caps text-label-caps text-secondary uppercase">FLAGSHIP TRAINER</span>
<h3 className="font-title-lg text-title-lg text-primary font-semibold mt-1">Cessna 172 Skyhawk G1000</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
                All-weather glass-cockpit trainer equipped with Garmin G1000 synthetic vision, autopilot, and dual-axis navigation displays.
              </p>
</div>
<div className="space-y-1.5 mt-space-md pt-space-sm border-t border-surface-container font-label-caps text-label-caps">
<div className="flex justify-between text-outline"><span>CRUISE SPEED</span><span className="text-primary font-bold">124 KTS</span></div>
<div className="flex justify-between text-outline"><span>RANGE</span><span className="text-primary font-bold">640 NM</span></div>
<div className="flex justify-between text-outline"><span>POWERPLANT</span><span className="text-primary font-bold">Lycoming IO-360-L2A</span></div>
</div>
</div>
</div>
{/*  Fleet 2  */}
<div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_12px_30px_-15px_rgba(23,36,59,0.04)] flex flex-col">
<div className="p-space-md flex flex-col justify-between flex-grow">
<div>
<span className="font-label-caps text-label-caps text-secondary uppercase">AB-INITIO WORKHORSE</span>
<h3 className="font-title-lg text-title-lg text-primary font-semibold mt-1">Cessna 152 Aerobat</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
                The world's most proven primary flight instruction airframe. Remarkable forgiving landing characteristics and intuitive stick-and-rudder tactile feedback.
              </p>
</div>
<div className="space-y-1.5 mt-space-md pt-space-sm border-t border-surface-container font-label-caps text-label-caps">
<div className="flex justify-between text-outline"><span>CRUISE SPEED</span><span className="text-primary font-bold">107 KTS</span></div>
<div className="flex justify-between text-outline"><span>SERVICE CEILING</span><span className="text-primary font-bold">14,700 FT</span></div>
<div className="flex justify-between text-outline"><span>CONFIGURATION</span><span className="text-primary font-bold">Dual Aerobatic Harnesses</span></div>
</div>
</div>
</div>
{/*  Fleet 3  */}
<div className="bg-surface-container-lowest rounded-xl shadow-[0_12px_30px_-15px_rgba(23,36,59,0.04)] flex flex-col">
<div className="p-space-md flex flex-col justify-between flex-grow">
<div>
<span className="font-label-caps text-label-caps text-secondary uppercase">TWIN ASYMMETRIC</span>
<h3 className="font-title-lg text-title-lg text-primary font-semibold mt-1">Piper PA-23 Aztec Twin</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
                Heavy twin-engine platform offering authentic transport-category handling, feathering propeller drills, and true high-workload multi-crew training.
              </p>
</div>
<div className="space-y-1.5 mt-space-md pt-space-sm border-t border-surface-container font-label-caps text-label-caps">
<div className="flex justify-between text-outline"><span>ENGINES</span><span className="text-primary font-bold">Twin 250 HP Lycomings</span></div>
<div className="flex justify-between text-outline"><span>CLIMB RATE</span><span className="text-primary font-bold">1,400 FPM</span></div>
<div className="flex justify-between text-outline"><span>ASYMMETRIC VMC</span><span className="text-primary font-bold">80 KTS</span></div>
</div>
</div>
</div>
{/*  Fleet 4 (Simulators)  */}
<div className="bg-surface-container rounded-xl shadow-[0_12px_30px_-15px_rgba(23,36,59,0.04)] flex flex-col">
<div className="p-space-md flex flex-col justify-between flex-grow">
<div>
<span className="font-label-caps text-label-caps text-secondary uppercase">LEVEL D FIDELITY</span>
<h3 className="font-title-lg text-title-lg text-primary font-semibold mt-1">Redbird FMX &amp; FNPT II</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
                Electric 3-axis full-motion enclosed cockpit simulator with 200° wrap-around visuals. Certified for zero-visibility instrument and system failure scenarios.
              </p>
</div>
<div className="space-y-1.5 mt-space-md pt-space-sm border-t border-surface-container-highest font-label-caps text-label-caps">
<div className="flex justify-between text-outline"><span>MOTION</span><span className="text-primary font-bold">Electric Full-Motion</span></div>
<div className="flex justify-between text-outline"><span>COCKPIT SWAP</span><span className="text-primary font-bold">C172 / Multi / Turboprop</span></div>
<div className="flex justify-between text-outline"><span>HOURS ACCREDITED</span><span className="text-primary font-bold">CAAP &amp; DGCA Approved</span></div>
</div>
</div>
</div>
</div>
</div>
</section>
{/*  ==========================================
       SECTION 08: PILOT TRAINING JOURNEY
       ==========================================  */}
<section className="w-full bg-surface py-space-xl lg:py-margin">
<div className="max-w-7xl mx-auto px-gutter-mobile lg:px-gutter">
<div className="text-center max-w-3xl mx-auto mb-space-xl">
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block mb-2">PROGRESSION PROTOCOL</span>
<h2 className="font-headline-lg text-headline-lg text-primary mb-space-sm">The 4-Stage Cadets' Flight Path.</h2>
<p className="font-body-md text-body-md text-on-surface-variant">
          From zero hours on day one to the captain's right-hand seat in modern commercial aviation.
        </p>
</div>
{/*  4 Stages Timeline  */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md relative">
{/*  Stage 1  */}
<div className="p-space-lg bg-surface-container-lowest rounded-xl shadow-[0_12px_30px_-15px_rgba(23,36,59,0.04)] flex flex-col justify-between relative">
<div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center font-label-caps text-label-caps font-bold text-secondary mb-space-md">01</div>
<div>
<span className="font-label-caps text-label-caps text-secondary uppercase">MONTHS 01 – 02</span>
<h3 className="font-title-lg text-title-lg text-primary font-semibold mt-1 mb-2">Ground School &amp; Foundation</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              Aviation English (ICAO Level 4+), Principles of Flight, Meteorology, Air Regulations, Navigation &amp; Radio Communications. Radiotelephony license qualification.
            </p>
</div>
<div className="mt-space-md pt-space-xs font-label-caps text-label-caps text-outline">
            120 ACADEMIC HOURS
          </div>
</div>
{/*  Stage 2  */}
<div className="p-space-lg bg-surface-container-lowest rounded-xl shadow-[0_12px_30px_-15px_rgba(23,36,59,0.04)] flex flex-col justify-between relative">
<div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center font-label-caps text-label-caps font-bold text-secondary mb-space-md">02</div>
<div>
<span className="font-label-caps text-label-caps text-secondary uppercase">MONTHS 03 – 04</span>
<h3 className="font-title-lg text-title-lg text-primary font-semibold mt-1 mb-2">PPL Dual &amp; First Solo</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              Initial air work in Mamburao. Stalls, slow flight, emergency descent procedures, traffic circuit repetitions, culminated by your maiden solo flight.
            </p>
</div>
<div className="mt-space-md pt-space-xs font-label-caps text-label-caps text-secondary font-bold">
            HISTORIC FIRST SOLO FLIGHT
          </div>
</div>
{/*  Stage 3  */}
<div className="p-space-lg bg-surface-container-lowest rounded-xl shadow-[0_12px_30px_-15px_rgba(23,36,59,0.04)] flex flex-col justify-between relative">
<div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center font-label-caps text-label-caps font-bold text-secondary mb-space-md">03</div>
<div>
<span className="font-label-caps text-label-caps text-secondary uppercase">MONTHS 05 – 08</span>
<h3 className="font-title-lg text-title-lg text-primary font-semibold mt-1 mb-2">Cross-Country &amp; Multi-Engine / IR</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              Transfer to Laoag International. Long-distance cross-country hops across northern archipelagos, night navigation, simulated IFR under foggles, twin-engine ratings.
            </p>
</div>
<div className="mt-space-md pt-space-xs font-label-caps text-label-caps text-outline">
            150+ FLIGHT HOURS LOGGED
          </div>
</div>
{/*  Stage 4  */}
<div className="p-space-lg bg-surface-container-high rounded-xl shadow-[0_12px_30px_-15px_rgba(23,36,59,0.04)] flex flex-col justify-between relative">
<div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center font-label-caps text-label-caps font-bold text-on-primary mb-space-md">04</div>
<div>
<span className="font-label-caps text-label-caps text-secondary uppercase">MONTHS 09 – 11</span>
<h3 className="font-title-lg text-title-lg text-primary font-semibold mt-1 mb-2">Checkride &amp; Reciprocity</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              Final CPL + Multi-Engine + Instrument flight examination with CAAP Designated Flight Examiner. Logbook certification, DGCA verification dossier completion.
            </p>
</div>
<div className="mt-space-md pt-space-xs font-label-caps text-label-caps text-primary font-bold">
            COMMERCIAL PILOT WINGS AWARDED
          </div>
</div>
</div>
</div>
</section>
{/*  ==========================================
       SECTION 09: AVIATION GALLERY (MASONRY)
       ==========================================  */}
<section className="w-full bg-surface-bright py-space-xl lg:py-margin" id="gallery">
<div className="max-w-7xl mx-auto px-gutter-mobile lg:px-gutter">
<div className="flex flex-col md:flex-row md:items-end justify-between mb-space-lg gap-space-md">
<div>
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block mb-2">ARCHIVE IN MOTION</span>
<h2 className="font-headline-lg text-headline-lg text-primary">Life Inside the Academy.</h2>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm">
          A glimpse into the daily operational tempo across flight lines, classrooms, and coastal Philippine skies.
        </p>
</div>
{/*  Masonry Grid Composition  */}
<div className="grid grid-cols-1 md:grid-cols-12 gap-space-md">
{/*  Large Left Card  */}
<div className="md:col-span-7 relative rounded-xl overflow-hidden shadow-sm group">
<div className="aspect-[16/10] w-full overflow-hidden">
<img alt="Archipelago Flight Training" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" data-alt="Wide panoramic aerial view of a single engine flight training aircraft banking smoothly over emerald green tropical waters and white sand coastal beaches of the Philippines at golden hour with serene atmosphere" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0CRvEvE6JUv8pHz7nmCiQBsvHeqsAwTh80z0jhzD-EC1Ou46NQMoL15F6IZCa2qd0emKSLAokotisbe95mXMNJxYmh_5q-7fZHLPeomo8IT8PKJmvORMbrcTwmaHdH5nT6HAlQX4EeWGDzR03pMVz-le4up_uyEx1YpOsh7nG9qfoEnczP-0656tdkv2f9Tc-NqzaWZO5hzGj01xTjJAVZ7UgXLynpKT3QLOe1-Y"/>
<div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent"></div>
<div className="absolute bottom-4 left-4 text-surface-bright">
<span className="font-label-caps text-label-caps text-secondary-fixed uppercase tracking-wider">MAMBURAO SECTOR</span>
<p className="font-title-md text-title-md font-semibold">Visual Coastal Solo Flight Maneuvers</p>
</div>
</div>
</div>
{/*  Medium Right Card 1  */}
<div className="md:col-span-5 relative rounded-xl overflow-hidden shadow-sm group">
<div className="aspect-[16/10] md:aspect-auto md:h-full w-full overflow-hidden">
<img alt="Cadet and Instructor Briefing" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" data-alt="Flight instructor and aviation student reviewing aeronautical charts and tablet navigation software in a brightly lit modern academy flight briefing room with flight instruments models in background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcqhTkrYoAGe00SPU9BzEiuru76trug3sgrIKs0Rg2Xb1Sr1ufqNfzCycUET70M3db6FVYwRZizLTFUrGsH9fvbRwWOWjaxOEtHchjtNpO--nlnsYoUTsGuBY2T_TgSzru5isqpF_E6Mbni4bhQSXMzZwW2u3p1HGmy2kqMTbA_gtgPKVaKTal5spAyXD1aCKwh5KEBJQCE87M9_BPYJYbn6jc-LGlWwaatA7pMI8"/>
<div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent"></div>
<div className="absolute bottom-4 left-4 text-surface-bright">
<span className="font-label-caps text-label-caps text-secondary-fixed uppercase tracking-wider">BRIEFING ROOM 02</span>
<p className="font-title-md text-title-md font-semibold">Tactical Pre-Flight Debriefing</p>
</div>
</div>
</div>
{/*  Medium Bottom Card 1  */}
<div className="md:col-span-4 relative rounded-xl overflow-hidden shadow-sm group">
<div className="aspect-[4/3] w-full overflow-hidden">
<img alt="Preflight walkaround inspection" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" data-alt="Student pilot performing aircraft exterior pre-flight walkaround inspection on a Cessna 172 propeller and nose landing gear at sunset on Laoag airport tarmac" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsv45JC1rGrLtOrVf4oP1ViSsyYwOSmy11aGk0uKLn4YPLnUtIpA3WN1YX2x_J5V7vhkV00sr2w8waJUPTmJHhvC3N3AmXRFuemapSRI5vSl8V8wS1-0WpFCavnUS3lPPGljggV5zPlJ21MV4khIu45o7KR16rm6eLFVCqtNzocJ-EFwD3F553YMXsdRVDuqsjpv-671dSYfmv1tfnBrqSC1kfmFA_zvhxZi50Sec"/>
<div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent"></div>
<div className="absolute bottom-4 left-4 text-surface-bright">
<span className="font-label-caps text-label-caps text-secondary-fixed uppercase tracking-wider">LINE INSPECTION</span>
<p className="font-title-md text-title-md font-semibold">Pre-Flight Airworthiness Check</p>
</div>
</div>
</div>
{/*  Medium Bottom Card 2  */}
<div className="md:col-span-4 relative rounded-xl overflow-hidden shadow-sm group">
<div className="aspect-[4/3] w-full overflow-hidden">
<img alt="Garmin Avionics during twilight" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" data-alt="Modern aircraft cockpit avionics panel glowing with primary flight displays, altitude tape, attitude indicator, and magenta flight route during twilight approach into runway" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRY02Nmjz_IjfLMRZYvkhimL6DZ1iKwBSPoIu7Y0Q8VkPTNllzMIRGubu--fcZchX_QYPIvHInm2Tqg0fA0DOL5yR4SPPORVN4vFDZhbVRMmDi5YvOn5U02E47zTDHf2fa92p4mrT66M81wCMEG_cBeDVLn-O368cdK0sAWtBxi8g7sSQ5dJqb56dlVYC7IEGUEu4y0b-hrZcd_xAaNicQ8Om9aaz5NRg2eFM32c8"/>
<div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent"></div>
<div className="absolute bottom-4 left-4 text-surface-bright">
<span className="font-label-caps text-label-caps text-secondary-fixed uppercase tracking-wider">AVIONICS SCAN</span>
<p className="font-title-md text-title-md font-semibold">ILS Night Intercept Drill</p>
</div>
</div>
</div>
{/*  Medium Bottom Card 3  */}
<div className="md:col-span-4 relative rounded-xl overflow-hidden shadow-sm group">
<div className="aspect-[4/3] w-full overflow-hidden">
<img alt="Graduating cadet cohort" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" data-alt="Group of smiling multinational flight academy cadets in white epaulette pilot shirts standing proudly in front of a modern twin engine training airplane on an airport ramp with blue sky" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAni1-zGgs46UBY_6CCDpVbUGYDAwPn79CSQBshMroACawOdRvFfw0_5-THrhANBEa05AtyeGzhVtOF4tb9VSDxKXIsCbxExX70D_yL31IxLrzDiszjhC1nPg5AP9MnBpomitv3nwZuY_LEoCDCbnUcm-lM77LuziC2nJ8JTfLcDi7DOgn7at-C1getTZR6W25R0v_V6jjU7S04D8F94yq7fLUjh4c8o5W9pm49OF0"/>
<div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent"></div>
<div className="absolute bottom-4 left-4 text-surface-bright">
<span className="font-label-caps text-label-caps text-secondary-fixed uppercase tracking-wider">CADET COHORT</span>
<p className="font-title-md text-title-md font-semibold">Graduating Class of Wings</p>
</div>
</div>
</div>
</div>
</div>
</section>
{/*  ==========================================
       SECTION 10: INDIA PARTNERSHIP & DGCA
       ==========================================  */}
<section className="w-full bg-surface py-space-xl lg:py-margin" id="india-pathway">
<div className="max-w-7xl mx-auto px-gutter-mobile lg:px-gutter">
<div className="bg-surface-container-lowest rounded-2xl p-space-lg lg:p-space-xl shadow-[0_20px_45px_-20px_rgba(23,36,59,0.06)]">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center mb-space-lg">
<div className="lg:col-span-8">
<div className="flex items-center gap-2 mb-2">
<span className="px-2.5 py-0.5 rounded bg-secondary-container text-on-secondary-container font-label-caps text-label-caps uppercase font-bold">DEDICATED ADMISSIONS PIPELINE</span>
<span className="text-secondary font-label-caps text-label-caps">NEW DELHI LIAISON OFFICE</span>
</div>
<h2 className="font-headline-lg text-headline-lg text-primary leading-tight">
              India Cadet Pathway &amp; DGCA License Conversion.
            </h2>
<p className="font-body-md text-body-md text-on-surface-variant mt-2 max-w-2xl">
              Engineered specifically for Indian nationals seeking DGCA CPL issuance without bureaucratic delay. We handle Class 1 medicals guidance, computer numbers, 200-hour logbook alignment, and seamless RTR verification.
            </p>
</div>
<div className="lg:col-span-4 flex flex-col gap-2 bg-surface-container p-space-md rounded-xl font-body-sm text-body-sm">
<div className="flex items-center gap-2 font-semibold text-primary">
<span className="material-symbols-outlined text-secondary">flight_takeoff</span>
<span>100% DGCA Hour Compliant</span>
</div>
<p className="text-on-surface-variant">
              Every solo, cross-country, and instrument hour logged strictly conforms to DGCA CAR Section 7 Series B requirements.
            </p>
</div>
</div>
{/*  5-Step Process Timeline  */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-space-md pt-space-md border-t border-surface-container">
{/*  Step 1  */}
<div className="flex flex-col gap-1">
<span className="font-label-caps text-label-caps text-secondary font-mono">PHASE 01</span>
<h4 className="font-title-md text-body-md text-primary font-semibold">India Pre-Clearance</h4>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              Obtain DGCA Class 1 Medical, Computer Number registration, and initial New Delhi briefing.
            </p>
</div>
{/*  Step 2  */}
<div className="flex flex-col gap-1">
<span className="font-label-caps text-label-caps text-secondary font-mono">PHASE 02</span>
<h4 className="font-title-md text-body-md text-primary font-semibold">Visa &amp; Philippines ATO</h4>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              9(f) Student Visa processing, CAAP SPL issuance, NBI security clearance, and campus check-in.
            </p>
</div>
{/*  Step 3  */}
<div className="flex flex-col gap-1">
<span className="font-label-caps text-label-caps text-secondary font-mono">PHASE 03</span>
<h4 className="font-title-md text-body-md text-primary font-semibold">200-Hour Training</h4>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              Dual-base progression, 100 solo hours, 300 NM cross-country, and multi-engine IR endorsements.
            </p>
</div>
{/*  Step 4  */}
<div className="flex flex-col gap-1">
<span className="font-label-caps text-label-caps text-secondary font-mono">PHASE 04</span>
<h4 className="font-title-md text-body-md text-primary font-semibold">CAAP CPL Issuance</h4>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              Official checkride completion and CAAP license release with certified logbook notarization.
            </p>
</div>
{/*  Step 5  */}
<div className="flex flex-col gap-1">
<span className="font-label-caps text-label-caps text-secondary font-mono">PHASE 05</span>
<h4 className="font-title-md text-body-md text-primary font-semibold">DGCA Conversion Check</h4>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              RTR (Aero) exam endorsement, Indian CPL cross-verification, and airline interview induction.
            </p>
</div>
</div>
</div>
</div>
</section>
{/*  ==========================================
       SECTION 11: PROGRAMME INVESTMENT & TUITION
       ==========================================  */}
<section className="w-full bg-surface-bright py-space-xl lg:py-margin">
<div className="max-w-7xl mx-auto px-gutter-mobile lg:px-gutter">
<div className="max-w-4xl mx-auto bg-surface-container-lowest rounded-2xl p-space-lg lg:p-space-xl shadow-[0_24px_50px_-20px_rgba(23,36,59,0.07)]">
<div className="flex flex-col md:flex-row md:items-center justify-between pb-space-lg border-b border-surface-container gap-space-md">
<div>
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block mb-1">TRANSPARENT CADET INVESTMENT</span>
<h2 className="font-headline-md text-headline-md text-primary">All-Inclusive CPL + ME + IR Airline Package.</h2>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
              Zero hidden fuel surcharges, zero unexpected landing fees. Complete end-to-end fee predictability.
            </p>
</div>
<div className="bg-surface-container-low px-space-lg py-space-md rounded-xl text-right">
<span className="font-label-caps text-label-caps text-secondary uppercase block">TOTAL INVESTMENT</span>
<div className="font-headline-lg text-headline-lg text-primary font-normal leading-tight">
              USD 55,000 <span className="font-body-sm text-body-sm text-on-surface-variant">to $65,000</span>
</div>
<span className="font-label-caps text-label-caps text-outline">DEPENDING ON AIRCRAFT TYPE COMBINATION</span>
</div>
</div>
{/*  Inclusions & Installments Grid  */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg py-space-lg border-b border-surface-container">
<div>
<h3 className="font-title-md text-title-md text-primary font-semibold mb-space-sm">What's Fully Included:</h3>
<ul className="space-y-2 font-body-sm text-body-sm text-on-surface-variant">
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-[18px] text-secondary">check_circle</span>
                200 Logged Flight Hours (Glass Cockpit &amp; Twin Engine)
              </li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-[18px] text-secondary">check_circle</span>
                All Ground School Theory, Books &amp; Navigation Equipment
              </li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-[18px] text-secondary">check_circle</span>
                All CAAP Examination &amp; Practical Flight Checkride Fees
              </li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-[18px] text-secondary">check_circle</span>
                Student Housing &amp; Campus Accommodation Assistance
              </li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-[18px] text-secondary">check_circle</span>
                Full Academy Pilot Uniforms, Epaulettes, Flight Bag &amp; Headset
              </li>
</ul>
</div>
<div>
<h3 className="font-title-md text-title-md text-primary font-semibold mb-space-sm">Milestone Installment Schedule:</h3>
<div className="space-y-space-sm font-body-sm text-body-sm">
<div className="p-space-sm bg-surface-container-low rounded-lg flex items-center justify-between">
<div>
<span className="font-semibold text-primary block">Tranche 1: 50%</span>
<span className="text-on-surface-variant text-body-sm">Enrolment &amp; Ground School Commencement</span>
</div>
<span className="font-mono text-secondary font-bold">50%</span>
</div>
<div className="p-space-sm bg-surface-container-low rounded-lg flex items-center justify-between">
<div>
<span className="font-semibold text-primary block">Tranche 2: 25%</span>
<span className="text-on-surface-variant text-body-sm">Post-First Solo &amp; Solo Navigation Stage</span>
</div>
<span className="font-mono text-secondary font-bold">25%</span>
</div>
<div className="p-space-sm bg-surface-container-low rounded-lg flex items-center justify-between">
<div>
<span className="font-semibold text-primary block">Tranche 3: 25%</span>
<span className="text-on-surface-variant text-body-sm">Prior to Final Multi-Engine / CAAP Checkride</span>
</div>
<span className="font-mono text-secondary font-bold">25%</span>
</div>
</div>
</div>
</div>
<div className="pt-space-md flex flex-col sm:flex-row items-center justify-between gap-space-md">
<span className="font-body-sm text-body-sm text-on-surface-variant">
            Education loan advisory available through partnered Philippine &amp; Indian banking partners.
          </span>
<button className="px-space-md py-space-sm bg-primary text-on-primary rounded font-label-md text-label-md hover:bg-primary-container transition-all" onClick={() => document.getElementById("admissions")?.scrollIntoView({behavior: "smooth"})}>
            Download Itemized Fee Schedule
          </button>
</div>
</div>
</div>
</section>
{/*  ==========================================
       SECTION 12: ACADEMY LEADERSHIP
       ==========================================  */}
<section className="w-full bg-surface py-space-xl lg:py-margin">
<div className="max-w-7xl mx-auto px-gutter-mobile lg:px-gutter">
<div className="text-center max-w-3xl mx-auto mb-space-xl">
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block mb-2">FLIGHT STANDARDS BOARD</span>
<h2 className="font-headline-lg text-headline-lg text-primary mb-space-sm">Commanded by Proven Airline Captains.</h2>
<p className="font-body-md text-body-md text-on-surface-variant">
          Instruction is only as reputable as the commanders who set the bar. Our executive board brings decades of airline command experience.
        </p>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
{/*  Leader 1  */}
<div className="p-space-lg bg-surface-container-lowest rounded-xl shadow-[0_12px_28px_-15px_rgba(23,36,59,0.04)] flex flex-col justify-between">
<div>
<span className="font-label-caps text-label-caps text-secondary uppercase">PRESIDENT &amp; HEAD OF TRAINING</span>
<h3 className="font-title-lg text-title-lg text-primary font-semibold mt-1">Capt. Rafael M. Santos</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
              Former Boeing 777 Senior Airline Captain for Philippine Airlines. Over 18,000 command hours with extensive international long-haul operations across transpacific sectors.
            </p>
</div>
<div className="mt-space-md pt-space-xs border-t border-surface-container font-label-caps text-label-caps text-outline">
            ATPL #10482 • 18,000+ TOTAL HOURS
          </div>
</div>
{/*  Leader 2  */}
<div className="p-space-lg bg-surface-container-lowest rounded-xl shadow-[0_12px_28px_-15px_rgba(23,36,59,0.04)] flex flex-col justify-between">
<div>
<span className="font-label-caps text-label-caps text-secondary uppercase">CHIEF FLIGHT INSTRUCTOR (CFI)</span>
<h3 className="font-title-lg text-title-lg text-primary font-semibold mt-1">Maria Elena Cruz</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
              Specialized in aerobatic spin recovery, complex glass-cockpit transitions, and multi-engine checkride preparation. Over 6,500 hours dedicated purely to ab-initio instruction.
            </p>
</div>
<div className="mt-space-md pt-space-xs border-t border-surface-container font-label-caps text-label-caps text-outline">
            CFI / CFII / MEI • 6,500+ DUAL HOURS
          </div>
</div>
{/*  Leader 3  */}
<div className="p-space-lg bg-surface-container-lowest rounded-xl shadow-[0_12px_28px_-15px_rgba(23,36,59,0.04)] flex flex-col justify-between">
<div>
<span className="font-label-caps text-label-caps text-secondary uppercase">DIRECTOR OF SAFETY &amp; MAINTENANCE</span>
<h3 className="font-title-lg text-title-lg text-primary font-semibold mt-1">Engr. Vikram Joshi</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
              B.Tech in Aeronautical Engineering with extensive experience liaising between CAAP and DGCA regulatory compliance frameworks. Oversees daily airworthiness standards.
            </p>
</div>
<div className="mt-space-md pt-space-xs border-t border-surface-container font-label-caps text-label-caps text-outline">
            A&amp;P / SAFETY AUDITOR • DGCA LIAISON
          </div>
</div>
</div>
</div>
</section>
{/*  ==========================================
       SECTION 13: FINAL CALL TO ACTION & FORM
       ==========================================  */}
<section className="w-full bg-surface-bright py-space-xl lg:py-margin" id="admissions">
<div className="max-w-7xl mx-auto px-gutter-mobile lg:px-gutter">
<div className="bg-surface-container-lowest rounded-2xl p-space-lg lg:p-space-xl shadow-[0_24px_50px_-20px_rgba(23,36,59,0.08)]">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl">
{/*  Editorial Left Column  */}
<div className="lg:col-span-6 flex flex-col justify-between">
<div>
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block mb-2">CADET ADMISSIONS 2025</span>
<h2 className="font-headline-lg text-headline-lg text-primary leading-tight mb-space-sm">
                The Sky Is Waiting <br/><span className="italic font-normal text-secondary">for You.</span>
</h2>
<p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
                Admissions are now open for the upcoming 2025 Cadet Batches. Spaces are strictly capped to maintain individual flight time allocation and personalized instruction standards.
              </p>
<div className="space-y-space-sm pt-space-sm">
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-secondary">
<span className="material-symbols-outlined text-[18px]">call</span>
</div>
<div>
<span className="font-label-caps text-label-caps text-outline uppercase block">Direct Line / Manila Dispatch</span>
<span className="font-body-md text-body-md text-primary font-semibold">+63 (2) 8800 2345</span>
</div>
</div>
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-secondary">
<span className="material-symbols-outlined text-[18px]">chat</span>
</div>
<div>
<span className="font-label-caps text-label-caps text-outline uppercase block">International Admissions WhatsApp</span>
<span className="font-body-md text-body-md text-primary font-semibold">+63 917 554 8920</span>
</div>
</div>
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-secondary">
<span className="material-symbols-outlined text-[18px]">mail</span>
</div>
<div>
<span className="font-label-caps text-label-caps text-outline uppercase block">Admissions Registrar</span>
<span className="font-body-md text-body-md text-primary font-semibold">admissions@ipaviation.com</span>
</div>
</div>
</div>
</div>
<div className="mt-space-lg pt-space-md border-t border-surface-container font-label-caps text-label-caps text-on-surface-variant flex items-center gap-2">
<span className="w-2 h-2 rounded-full bg-secondary"></span>
<span>BATCH 2025-A: ENROLLING NOW • 8 SEATS REMAINING</span>
</div>
</div>
{/*  Application Form Column  */}
<div className="lg:col-span-6 bg-surface-container-low p-space-lg rounded-xl">
<h3 className="font-title-lg text-title-lg text-primary font-semibold mb-space-sm">Cadet Application Inquiry</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">Complete this initial consultation request to receive the full curriculum prospectus and syllabus breakdown.</p>
<form className="space-y-space-sm" onSubmit={handleSubmit}>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
<div>
<label className="block font-label-caps text-label-caps text-secondary uppercase mb-1">Full Legal Name</label>
<input className="w-full px-space-sm py-2 rounded bg-surface-container-lowest border-0 font-body-sm text-body-sm text-primary focus:ring-1 focus:ring-secondary focus:outline-none" placeholder="e.g. Captain Ananya Sharma" required type="text"/>
</div>
<div>
<label className="block font-label-caps text-label-caps text-secondary uppercase mb-1">Email Address</label>
<input className="w-full px-space-sm py-2 rounded bg-surface-container-lowest border-0 font-body-sm text-body-sm text-primary focus:ring-1 focus:ring-secondary focus:outline-none" placeholder="cadet@email.com" required type="email"/>
</div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
<div>
<label className="block font-label-caps text-label-caps text-secondary uppercase mb-1">Phone / WhatsApp</label>
<input className="w-full px-space-sm py-2 rounded bg-surface-container-lowest border-0 font-body-sm text-body-sm text-primary focus:ring-1 focus:ring-secondary focus:outline-none" placeholder="+91 98765 43210" required type="tel"/>
</div>
<div>
<label className="block font-label-caps text-label-caps text-secondary uppercase mb-1">Citizenship / Country</label>
<input className="w-full px-space-sm py-2 rounded bg-surface-container-lowest border-0 font-body-sm text-body-sm text-primary focus:ring-1 focus:ring-secondary focus:outline-none" placeholder="India / Philippines / Intl" required type="text"/>
</div>
</div>
<div>
<label className="block font-label-caps text-label-caps text-secondary uppercase mb-1">Programme of Interest</label>
<select className="w-full px-space-sm py-2 rounded bg-surface-container-lowest border-0 font-body-sm text-body-sm text-primary focus:ring-1 focus:ring-secondary focus:outline-none">
<option>Complete CPL + ME + IR (Full Airline Package)</option>
<option>Private Pilot Licence (PPL)</option>
<option>Commercial Pilot Licence (CPL Only)</option>
<option>Instrument Rating (IR)</option>
<option>Multi-Engine Rating (MER)</option>
<option>Flight Instructor (CFI/FI)</option>
<option>India DGCA License Conversion Only</option>
</select>
</div>
<div>
<label className="block font-label-caps text-label-caps text-secondary uppercase mb-1">Flight Experience / Notes</label>
<textarea className="w-full px-space-sm py-2 rounded bg-surface-container-lowest border-0 font-body-sm text-body-sm text-primary focus:ring-1 focus:ring-secondary focus:outline-none" placeholder="State current flight hours (if any), target start month, or specific DGCA / visa queries..." rows={3}></textarea>
</div>
<button className="w-full py-3 px-space-md rounded bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container hover:text-secondary-fixed transition-all shadow-sm" type="submit">
                Submit Cadet Application Dossier
              </button>
<div className="hidden text-center text-secondary font-label-caps text-label-caps mt-2" id="form-msg">
                ✓ INQUIRY RECEIVED. ADMISSIONS OFFICER WILL CONTACT YOU WITHIN 24 HOURS.
              </div>
</form>
</div>
</div>
</div>
</div>
</section>
{/*  Interactive Logic  */}

</div>
    </div>
  );
}
