"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";

interface TrackPricing {
  total: number;
  flight: number;
  sim: number;
  ground: number;
  housing: number;
  label: string;
}

const TRACK_PRICING: Record<string, TrackPricing> = {
  cpl_me_ir: {
    total: 58500,
    flight: 41500,
    sim: 4200,
    ground: 3800,
    housing: 5500,
    label: "CPL + Multi-Engine + IR (Ab-Initio, 200h)",
  },
  dgca_fasttrack: {
    total: 63200,
    flight: 44500,
    sim: 4500,
    ground: 4800,
    housing: 5500,
    label: "DGCA India Reciprocal Track (200h)",
  },
  ppl_foundation: {
    total: 17800,
    flight: 12500,
    sim: 1500,
    ground: 1800,
    housing: 2000,
    label: "Private Pilot Licence Foundation (45h)",
  },
  cfi_cfii: {
    total: 14200,
    flight: 10200,
    sim: 1200,
    ground: 1600,
    housing: 1200,
    label: "Flight Instructor Licence (Post-CPL $3,000 Off)",
  },
};

const FAQ_ITEMS = [
  {
    q: "What is the official CPL + IR training fee and instalment schedule?",
    a: "The CPL + IR training package ranges between USD 55,000 – 65,000 (confirmed in your written student agreement), payable in 3 instalments: 50% (USD 27,500–32,500) at enrolment, 25% (USD 13,750–16,250) at mid-programme, and 25% (USD 13,750–16,250) before final training/completion.",
  },
  {
    q: "Are there any extra bank exchange charges for Indian cadets?",
    a: "No. Payments and documentation are assisted by our strategic partner in India, so your seat is confirmed and you avoid international transaction and bank exchange service charges.",
  },
  {
    q: "How long does it take to complete CPL in the Philippines vs India?",
    a: "In India, high demand and waiting lists often extend CPL completion to 18–24+ months. At IP Aviation in the Philippines, full-time CPL programmes target 9–12 months (10–14 months overall) thanks to structured small batches and favourable flying weather.",
  },
  {
    q: "Do you assist with Indian DGCA licence conversion after graduation?",
    a: "Yes. After you complete your CAAP CPL/IR and return to India, our strategic partner assists you with DGCA conversion paperwork and DGCA check rides so you earn your Indian Pilot Licence.",
  },
];

export default function AdmissionsPage() {
  const [currency, setCurrency] = useState<"USD" | "INR" | "PHP">("USD");
  const [programTrack, setProgramTrack] = useState<string>("cpl_me_ir");
  const [flightBase, setFlightBase] = useState<string>("laoag_and_mamburao");
  const [housing, setHousing] = useState<string>("twin_dorm");
  const [addonG1000, setAddonG1000] = useState<boolean>(true);
  const [addonTwinExtra, setAddonTwinExtra] = useState<boolean>(false);
  const [addonDgcaConcierge, setAddonDgcaConcierge] = useState<boolean>(true);
  const [plannedIntake, setPlannedIntake] = useState<string>(
    "Q3 July 2025 (Monsoon Ilocos Window)"
  );
  const [activeFaq, setActiveFaq] = useState<number>(0);
  const [fileNotice, setFileNotice] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);

  const formatPrice = (usdAmount: number) => {
    if (currency === "INR") {
      return "₹" + Math.round(usdAmount * 83.5).toLocaleString("en-IN");
    } else if (currency === "PHP") {
      return "₱" + Math.round(usdAmount * 58.2).toLocaleString();
    }
    return "$" + Math.round(usdAmount).toLocaleString();
  };

  const calculation = useMemo(() => {
    const baseData = TRACK_PRICING[programTrack] || TRACK_PRICING.cpl_me_ir;
    let baseTotal = baseData.total;
    let flightCost = baseData.flight;
    const simCost = baseData.sim;
    const groundCost = baseData.ground;
    let housingCost = baseData.housing;
    let addonCost = 0;

    if (flightBase === "laoag_only") {
      flightCost += 1500;
      baseTotal += 1500;
    }

    if (housing === "private_suite") {
      housingCost += 3400;
      baseTotal += 3400;
    }

    if (addonG1000) addonCost += 2200;
    if (addonTwinExtra) addonCost += 4800;
    if (addonDgcaConcierge) addonCost += 1850;

    const grandTotal = baseTotal + addonCost;
    return {
      grandTotal,
      flightCost,
      simCost,
      groundCost,
      housingCost,
      addonCost,
      label: baseData.label,
      housingLabel: housing === "private_suite" ? "Private Suite" : "Twin Dorm",
      tranche1: grandTotal * 0.5,
      tranche2: grandTotal * 0.25,
      tranche3: grandTotal * 0.25,
    };
  }, [
    programTrack,
    flightBase,
    housing,
    addonG1000,
    addonTwinExtra,
    addonDgcaConcierge,
  ]);

  const handleFileChosen = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFileNotice(`${e.target.files.length} document(s) staged for transfer`);
    }
  };

  const handleCadetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col w-full bg-[#f7f4ed] text-[#090909]">
      {/* ==========================================
          01. ASYMMETRIC TACTILE HERO
          ========================================== */}
      <section className="w-full pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col items-start">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#eee8dd] border border-[#d8d4ca] text-[11px] font-bold tracking-wider uppercase text-[#020e25] mb-6">
                <span className="w-2 h-2 rounded-full bg-[#e4a83b] animate-pulse"></span>
                Programme Investment &amp; Admissions
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold tracking-[-0.035em] leading-[1.08] text-[#020e25] mb-4">
                Invest in your aviation career,
                <span className="block mt-1 font-headline-lg italic font-normal text-[#b98222] tracking-normal">
                  clear fees, zero surprises.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#62615d] leading-relaxed max-w-xl mb-6">
                CPL + IR training package from <strong>USD 55,000 – 65,000</strong> with a transparent 50% / 25% / 25% instalment schedule and zero bank exchange fees through our Indian strategic partner.
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#d8d4ca] text-xs font-semibold text-[#020e25]">
                  50% / 25% / 25% Instalments
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#d8d4ca] text-xs font-semibold text-[#020e25]">
                  No Extra Exchange Fees
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#d8d4ca] text-xs font-semibold text-[#020e25]">
                  $3,000 Post-CPL FI Discount
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <a
                  href="#tuition-calculator"
                  className="inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-full bg-[#020e25] text-white text-sm font-bold tracking-wide border border-[#020e25] tactile-shadow group"
                >
                  <span>Configure Your Estimate</span>
                  <span className="material-symbols-outlined text-[18px] text-[#e4a83b]">
                    calculate
                  </span>
                </a>
                <span className="text-xs text-[#62615d] font-medium">
                  ipaviationsolutions@gmail.com • +1 800-FLY-HIGH
                </span>
              </div>
            </div>

            {/* Right Summary Card with Tilted Sticky Note */}
            <div className="lg:col-span-5 relative">
              <div className="bg-[#090e1a] text-white rounded-3xl p-6 sm:p-8 border border-[#020e25] tactile-card relative">
                <div className="hidden sm:block absolute -top-4 -right-3 bg-[#f9ea78] text-[#090909] px-4 py-2 rounded-lg border border-[#090909] shadow-[3px_4px_0_#090909] animate-float-slow font-headline-sm italic text-sm font-bold">
                  $3,000 off post-CPL FI!
                </div>

                <span className="text-[#e4a83b] text-xs font-bold uppercase tracking-widest block mb-2">
                  CPL + IR Training Package
                </span>
                <div className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
                  USD 55,000 – 65,000
                </div>
                <p className="text-xs text-[#a5aab8] mb-6">
                  Final fee confirmed in your written student agreement.
                </p>

                <div className="space-y-3 pt-4 border-t border-white/15 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#a5aab8]">1. At Enrolment (50%)</span>
                    <span className="font-bold text-[#e4a83b]">USD 27,500 – 32,500</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#a5aab8]">2. Mid-Programme (25%)</span>
                    <span className="font-bold text-white">USD 13,750 – 16,250</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#a5aab8]">3. Before Completion (25%)</span>
                    <span className="font-bold text-white">USD 13,750 – 16,250</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          02. INTERACTIVE TUITION ESTIMATOR (DARK BREAK)
          ========================================== */}
      <section
        id="tuition-calculator"
        className="w-full bg-[#090e1a] text-[#fffaf3] py-16 sm:py-20 border-y border-[#020e25]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header & Currency Switcher */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[#e4a83b] text-xs font-bold uppercase tracking-widest block mb-2">
                Interactive Ledger
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white">
                Configure your{" "}
                <span className="font-headline-lg italic font-normal text-[#e4a83b]">
                  cadet syllabus.
                </span>
              </h2>
            </div>

            <div className="inline-flex items-center gap-1 bg-[#151b2b] p-1.5 rounded-full border border-white/15 self-start sm:self-auto">
              {(["USD", "INR", "PHP"] as const).map((curr) => (
                <button
                  key={curr}
                  type="button"
                  onClick={() => setCurrency(curr)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    currency === curr
                      ? "bg-[#e4a83b] text-[#020e25]"
                      : "text-white/75 hover:text-white"
                  }`}
                >
                  {curr}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Configurator Controls */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              {/* Step 1: Track */}
              <div className="p-6 rounded-2xl bg-[#151b2b] border border-white/15">
                <span className="text-xs font-bold uppercase tracking-widest text-[#e4a83b] block mb-4">
                  01 / Select Course Track
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {Object.entries(TRACK_PRICING).map(([key, info]) => {
                    const active = programTrack === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setProgramTrack(key)}
                        className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                          active
                            ? "bg-[#e4a83b] text-[#090909] border-[#090909] shadow-[3px_4px_0_#fffaf3]"
                            : "bg-[#090e1a] text-white border-white/15 hover:border-[#e4a83b]/50"
                        }`}
                      >
                        <div className="text-xs font-bold mb-1">{info.label}</div>
                        <div
                          className={`text-base font-bold ${
                            active ? "text-[#090909]" : "text-[#e4a83b]"
                          }`}
                        >
                          {formatPrice(info.total)}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Base & Housing */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="p-6 rounded-2xl bg-[#151b2b] border border-white/15">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#e4a83b] block mb-3">
                    02 / Runway Base
                  </span>
                  <div className="space-y-2.5">
                    {[
                      { val: "laoag_and_mamburao", label: "Laoag + Mamburao (Standard)" },
                      { val: "laoag_only", label: "Laoag Int'l Dedicated (+$1,500)" },
                    ].map((opt) => (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => setFlightBase(opt.val)}
                        className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                          flightBase === opt.val
                            ? "bg-[#e4a83b] text-[#090909] border-[#090909]"
                            : "bg-[#090e1a] text-white border-white/15"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[#151b2b] border border-white/15">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#e4a83b] block mb-3">
                    03 / Student Room
                  </span>
                  <div className="space-y-2.5">
                    {[
                      { val: "twin_dorm", label: "Twin-Share AC Room (Included)" },
                      { val: "private_suite", label: "Private Officer Suite (+$3,400)" },
                    ].map((opt) => (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => setHousing(opt.val)}
                        className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                          housing === opt.val
                            ? "bg-[#e4a83b] text-[#090909] border-[#090909]"
                            : "bg-[#090e1a] text-white border-white/15"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Step 4: Add-ons */}
              <div className="p-6 rounded-2xl bg-[#151b2b] border border-white/15">
                <span className="text-xs font-bold uppercase tracking-widest text-[#e4a83b] block mb-3">
                  04 / Optional Training Enhancements
                </span>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => setAddonG1000(!addonG1000)}
                    className={`px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                      addonG1000
                        ? "bg-[#e4a83b] text-[#090909] border-[#090909]"
                        : "bg-[#090e1a] text-white border-white/20"
                    }`}
                  >
                    {addonG1000 ? "✓ " : "+ "}Glass Cockpit Pack ({formatPrice(2200)})
                  </button>
                  <button
                    type="button"
                    onClick={() => setAddonTwinExtra(!addonTwinExtra)}
                    className={`px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                      addonTwinExtra
                        ? "bg-[#e4a83b] text-[#090909] border-[#090909]"
                        : "bg-[#090e1a] text-white border-white/20"
                    }`}
                  >
                    {addonTwinExtra ? "✓ " : "+ "}PA-23 Multi-Engine +15h ({formatPrice(4800)})
                  </button>
                  <button
                    type="button"
                    onClick={() => setAddonDgcaConcierge(!addonDgcaConcierge)}
                    className={`px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                      addonDgcaConcierge
                        ? "bg-[#e4a83b] text-[#090909] border-[#090909]"
                        : "bg-[#090e1a] text-white border-white/20"
                    }`}
                  >
                    {addonDgcaConcierge ? "✓ " : "+ "}India DGCA Liaison ({formatPrice(1850)})
                  </button>
                </div>
              </div>
            </div>

            {/* Right Sticky Live Summary Card */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 bg-[#f7f4ed] text-[#020e25] rounded-3xl p-6 sm:p-8 border border-[#020e25] shadow-[6px_8px_0_#e4a83b]">
              <span className="text-xs font-bold uppercase tracking-widest text-[#b98222] block mb-1">
                Estimated Total Investment
              </span>
              <div className="text-3xl sm:text-4xl font-bold tracking-tight text-[#020e25] mb-1">
                {formatPrice(calculation.grandTotal)}
              </div>
              <p className="text-xs text-[#62615d] mb-6">
                {calculation.label} • {calculation.housingLabel}
              </p>

              <div className="space-y-2.5 py-4 border-y border-[#d8d4ca] text-xs">
                <div className="flex justify-between">
                  <span className="text-[#62615d]">Flight Operations &amp; Fuel</span>
                  <span className="font-bold">{formatPrice(calculation.flightCost)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#62615d]">Redbird / Fixed-Base Simulators</span>
                  <span className="font-bold">{formatPrice(calculation.simCost)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#62615d]">Ground School &amp; Exams</span>
                  <span className="font-bold">{formatPrice(calculation.groundCost)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#62615d]">Cadet Accommodation</span>
                  <span className="font-bold">{formatPrice(calculation.housingCost)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#62615d]">Selected Enhancements</span>
                  <span className="font-bold">{formatPrice(calculation.addonCost)}</span>
                </div>
              </div>

              <div className="mt-5 mb-6">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#020e25] block mb-2.5">
                  3-Instalment Schedule (50% / 25% / 25%)
                </span>
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2.5 rounded-xl bg-white border border-[#d8d4ca]">
                    <span className="text-[10px] text-[#62615d] block">50% Start</span>
                    <span className="font-bold text-[#020e25]">
                      {formatPrice(calculation.tranche1)}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-[#d8d4ca]">
                    <span className="text-[10px] text-[#62615d] block">25% Mid</span>
                    <span className="font-bold text-[#020e25]">
                      {formatPrice(calculation.tranche2)}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-[#d8d4ca]">
                    <span className="text-[10px] text-[#62615d] block">25% Final</span>
                    <span className="font-bold text-[#020e25]">
                      {formatPrice(calculation.tranche3)}
                    </span>
                  </div>
                </div>
              </div>

              <a
                href="#application-intake"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#e4a83b] text-[#020e25] border border-[#020e25] text-xs font-bold uppercase tracking-wider tactile-shadow"
              >
                <span>Lock In This Estimate</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          03. GOLD MARQUEE STRIP
          ========================================== */}
      <div className="w-full bg-[#e4a83b] text-[#020e25] py-3.5 border-b border-[#020e25] overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 text-xs sm:text-sm font-bold uppercase tracking-wider whitespace-nowrap">
          <span>CPL + IR Package: USD 55,000 – 65,000</span>
          <span>✳</span>
          <span>50% / 25% / 25% Instalment Plan</span>
          <span>✳</span>
          <span>No Extra Bank Exchange Charges</span>
          <span>✳</span>
          <span>USD 3,000 Post-CPL FI Discount</span>
          <span>✳</span>
          <span>CPL + IR Package: USD 55,000 – 65,000</span>
          <span>✳</span>
          <span>50% / 25% / 25% Instalment Plan</span>
          <span>✳</span>
          <span>No Extra Bank Exchange Charges</span>
          <span>✳</span>
          <span>USD 3,000 Post-CPL FI Discount</span>
          <span>✳</span>
        </div>
      </div>

      {/* ==========================================
          04. 3-TONE ELIGIBILITY & INDIA PATHWAY CARDS
          ========================================== */}
      <section className="w-full py-16 sm:py-24 bg-[#f7f4ed]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#b98222] block mb-2">
                Basic Eligibility Criteria
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#020e25]">
                Clear standards for{" "}
                <span className="font-headline-lg italic font-normal text-[#b98222]">
                  every intake.
                </span>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* PPL Eligibility */}
            <div className="p-7 rounded-2xl bg-[#e4e2f5] border border-[#090909]/15 tactile-card">
              <span className="text-xs font-bold uppercase tracking-widest text-[#020e25]/70 block mb-3">
                01 / For PPL &amp; Pre-CPL
              </span>
              <h3 className="text-2xl font-bold text-[#020e25] mb-4">PPL Prerequisites</h3>
              <ul className="space-y-2.5 text-sm text-[#3c3b46]">
                <li>• Valid PPL is a core prerequisite to begin CPL training</li>
                <li>• Student Pilot Authorization (SPA) or pilot logbook</li>
                <li>• Radio Telephony (NTC) licence</li>
                <li>• Completion of PPL flight-hour requirements</li>
              </ul>
            </div>

            {/* CPL Eligibility */}
            <div className="p-7 rounded-2xl bg-[#fbe2c4] border border-[#090909]/15 tactile-card">
              <span className="text-xs font-bold uppercase tracking-widest text-[#020e25]/70 block mb-3">
                02 / For CPL Intake
              </span>
              <h3 className="text-2xl font-bold text-[#020e25] mb-4">CPL Requirements</h3>
              <ul className="space-y-2.5 text-sm text-[#4a3a28]">
                <li>• At least 18 years old</li>
                <li>• Minimum Class 12 / 10+2 (Physics &amp; Maths)</li>
                <li>• English Language Proficiency (ELP) Level 4 (ICAO)</li>
                <li>• Class 1 Medical Certificate</li>
              </ul>
            </div>

            {/* Indian Office & DGCA */}
            <div className="p-7 rounded-2xl bg-[#090e1a] text-white border border-[#090909] tactile-card">
              <span className="text-xs font-bold uppercase tracking-widest text-[#e4a83b] block mb-3">
                03 / Benefits of Indian Office
              </span>
              <h3 className="text-2xl font-bold text-white mb-4">
                &ldquo;We are with you in India.&rdquo;
              </h3>
              <ul className="space-y-2.5 text-sm text-[#a5aab8]">
                <li>• No Exchange Service Fees via our India partner</li>
                <li>• Smooth documentation &amp; admission consultation</li>
                <li>• DGCA conversion &amp; check-ride support in India</li>
                <li>• Optional FI path with USD 3,000 discount</li>
              </ul>
            </div>
          </div>

          {/* India vs Philippines Comparison */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#d8d4ca] tactile-card">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#b98222] block">
                  India vs Philippines
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#020e25]">
                  A Practical Comparison for CPL Students
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#e4a83b]/20 text-[#020e25] text-xs font-bold self-start">
                9–12 Months vs 18–24+ Months
              </span>
            </div>

            <div className="overflow-x-auto">
              <div className="min-w-[500px] divide-y divide-[#eee8dd] text-xs sm:text-sm">
                <div className="grid grid-cols-12 gap-4 py-3 font-bold uppercase text-xs text-[#020e25] bg-[#eee8dd]/70 px-4 rounded-xl">
                  <div className="col-span-3">Factor</div>
                  <div className="col-span-4">Training in India</div>
                  <div className="col-span-5 text-[#b98222]">Training in Philippines</div>
                </div>
                <div className="grid grid-cols-12 gap-4 py-3.5 px-4">
                  <div className="col-span-3 font-bold text-[#020e25]">Student demand</div>
                  <div className="col-span-4 text-[#62615d]">High demand creates waiting lists &amp; scheduling delays.</div>
                  <div className="col-span-5 text-[#020e25] font-medium">Structured small batches &amp; dedicated instructors.</div>
                </div>
                <div className="grid grid-cols-12 gap-4 py-3.5 px-4">
                  <div className="col-span-3 font-bold text-[#020e25]">Flying continuity</div>
                  <div className="col-span-4 text-[#62615d]">Serviceability, instructor &amp; weather interruptions.</div>
                  <div className="col-span-5 text-[#020e25] font-medium">Favourable weather supports consistent flying days.</div>
                </div>
                <div className="grid grid-cols-12 gap-4 py-3.5 px-4">
                  <div className="col-span-3 font-bold text-[#020e25]">Training duration</div>
                  <div className="col-span-4 text-[#62615d]">Often 18–24 months; waiting lists exceed 2 years.</div>
                  <div className="col-span-5 text-[#020e25] font-medium">Full-time CPL programmes target 9–12 / 10–14 months.</div>
                </div>
                <div className="grid grid-cols-12 gap-4 py-3.5 px-4">
                  <div className="col-span-3 font-bold text-[#020e25]">Living support</div>
                  <div className="col-span-4 text-[#62615d]">Accommodation varies by school and location.</div>
                  <div className="col-span-5 text-[#020e25] font-medium">Hotel/resort rooms, food, shuttle &amp; student support.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          05. FAQ ACCORDION (WARM STONE SECTION)
          ========================================== */}
      <section className="w-full py-16 bg-[#eee8dd]/70 border-y border-[#d8d4ca]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#b98222] block mb-1">
              Admissions FAQ
            </span>
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#020e25]">
              Frequently asked questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={item.q}
                  className="bg-white rounded-2xl border border-[#d8d4ca] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#020e25] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <span
                      className={`material-symbols-outlined text-[#b98222] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      expand_more
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-xs sm:text-sm text-[#62615d] leading-relaxed border-t border-[#eee8dd] pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==========================================
          06. CLOSING WARM-PEACH CADET APPLICATION FORM
          ========================================== */}
      <section
        id="application-intake"
        className="w-full py-16 sm:py-20 bg-[#fbe2c4] border-t border-[#020e25]/15"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#f7f4ed] p-6 sm:p-10 lg:p-12 rounded-3xl border border-[#020e25] shadow-[6px_8px_0_#020e25]">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#b98222] block mb-1">
                Formal Cadet Dossier
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#020e25]">
                Begin your{" "}
                <span className="font-headline-lg italic font-normal text-[#b98222]">
                  formal evaluation.
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-[#62615d] mt-2">
                Selected Estimate: <strong>{formatPrice(calculation.grandTotal)}</strong> ({calculation.label})
              </p>
            </div>

            {submitted ? (
              <div className="p-8 bg-[#e4a83b]/20 rounded-2xl border border-[#020e25] text-center animate-fadeIn">
                <span className="material-symbols-outlined text-[#020e25] text-4xl mb-2">
                  check_circle
                </span>
                <h3 className="text-2xl font-bold text-[#020e25] mb-1">
                  Cadet Dossier Submitted
                </h3>
                <p className="text-xs sm:text-sm text-[#62615d] max-w-md mx-auto mb-4">
                  Our Admissions Board (ipaviationsolutions@gmail.com) has received your dossier for {plannedIntake}.
                </p>
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#020e25] underline"
                >
                  Return to Home
                </Link>
              </div>
            ) : (
              <form onSubmit={handleCadetSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#020e25] uppercase mb-1">
                      Full Legal Name
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Ananya Sharma"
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
                      WhatsApp / Phone
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="+91 996 093 6007"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#d8d4ca] text-sm text-[#020e25] focus:outline-none focus:border-[#020e25]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#020e25] uppercase mb-1">
                      Preferred Intake Batch
                    </label>
                    <select
                      value={plannedIntake}
                      onChange={(e) => setPlannedIntake(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#d8d4ca] text-sm text-[#020e25] focus:outline-none focus:border-[#020e25]"
                    >
                      <option>Q3 July 2025 (Monsoon Ilocos Window)</option>
                      <option>Q4 October 2025 (Peak Flying Season)</option>
                      <option>Q1 January 2026 (New Year Cohort)</option>
                    </select>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white border border-dashed border-[#020e25]/40 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="text-xs text-[#62615d]">
                    <strong className="text-[#020e25] block">
                      Optional: Passport &amp; 10+2 Marksheets
                    </strong>
                    {fileNotice || "PDF, JPG up to 15MB — or submit post-interview"}
                  </div>
                  <input
                    id="fileUploadInput"
                    type="file"
                    multiple
                    onChange={handleFileChosen}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => document.getElementById("fileUploadInput")?.click()}
                    className="px-4 py-2 rounded-full bg-[#eee8dd] border border-[#d8d4ca] text-xs font-bold text-[#020e25] cursor-pointer shrink-0"
                  >
                    Choose Files
                  </button>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-[#e4a83b] text-[#020e25] border border-[#020e25] text-xs font-bold uppercase tracking-wider tactile-shadow cursor-pointer"
                  >
                    Submit Cadet Application ↗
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
