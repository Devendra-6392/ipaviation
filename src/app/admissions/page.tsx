"use client";

import React, { useState, useMemo } from "react";

interface TrackPricing {
  total: number;
  flight: number;
  sim: number;
  ground: number;
  housing: number;
  label: string;
}

const TRACK_PRICING: Record<string, TrackPricing> = {
  cpl_me_ir: { total: 58500, flight: 41500, sim: 4200, ground: 3800, housing: 5500, label: "CPL + Multi-Engine + IR (Ab-Initio, 200h)" },
  dgca_fasttrack: { total: 63200, flight: 44500, sim: 4500, ground: 4800, housing: 5500, label: "DGCA India Reciprocal Track (200h)" },
  ppl_foundation: { total: 17800, flight: 12500, sim: 1500, ground: 1800, housing: 2000, label: "Private Pilot Licence Foundation (45h)" },
  cfi_cfii: { total: 14200, flight: 10200, sim: 1200, ground: 1600, housing: 1200, label: "Flight Instructor Dual Rating (CFI/CFII)" }
};

export default function AdmissionsPage() {
  const [currency, setCurrency] = useState<"USD" | "INR" | "PHP">("USD");
  const [programTrack, setProgramTrack] = useState<string>("cpl_me_ir");
  const [flightBase, setFlightBase] = useState<string>("laoag_and_mamburao");
  const [housing, setHousing] = useState<string>("twin_dorm");
  const [addonG1000, setAddonG1000] = useState<boolean>(true);
  const [addonTwinExtra, setAddonTwinExtra] = useState<boolean>(false);
  const [addonDgcaConcierge, setAddonDgcaConcierge] = useState<boolean>(true);
  const [plannedIntake, setPlannedIntake] = useState<string>("Q3 July 2025 (Monsoon Ilocos Window)");
  const [activeFaqs, setActiveFaqs] = useState<Record<number, boolean>>({ 1: true });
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
    const baseData = TRACK_PRICING[programTrack] || TRACK_PRICING["cpl_me_ir"];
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
  }, [programTrack, flightBase, housing, addonG1000, addonTwinExtra, addonDgcaConcierge]);

  const selectCohort = (cohortName: string) => {
    setPlannedIntake(cohortName);
    document.getElementById("admissions-form")?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleFaq = (index: number) => {
    setActiveFaqs(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const handleFileChosen = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFileNotice(`${e.target.files.length} document(s) staged for encrypted transfer`);
    }
  };

  const handleCadetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    document.getElementById("formSuccessNotice")?.scrollIntoView({ behavior: "smooth" });
  };

  const downloadSyllabusPdf = () => {
    alert("Preparing official Cadet Investment Prospectus & CAAP ATO Fee Schedule PDF for instant download.");
  };

  const openConsultModal = () => {
    alert("Connecting to Admissions Consultation with Capt. Sushant Sonuley (+91 996 093 6007 / captsushant@hotmail.com).");
  };

  const recalculateTuition = () => { };

  return (
    <div className="flex flex-col w-full">
      <div className="flex flex-col w-full">
        {/*  Telemetry Bar  */}
        <section className="w-full bg-surface-container-low py-space-sm px-gutter-mobile lg:px-gutter shadow-[0_1px_0_0_rgba(23,36,59,0.06)]">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-y-2 text-on-surface-variant font-label-caps text-label-caps">
            <div className="flex items-center gap-space-sm">
              <span className="inline-flex w-2 h-2 rounded-full bg-secondary"></span>
              <span className="tracking-widest uppercase">ADMISSIONS PORTAL // CADET CLASS 2025–2026</span>
              <span className="hidden sm:inline text-outline-variant">•</span>
              <span className="hidden sm:inline tracking-widest uppercase">CAAP ATO #120-21</span>
            </div>
            <div className="flex items-center gap-space-md text-secondary font-semibold">
              <span className="tracking-widest uppercase flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">verified</span>
                FIXED-PRICE TRANSPARENCY PROTOCOL
              </span>
              <span className="text-outline-variant">•</span>
              <span className="tracking-widest uppercase text-on-surface-variant">ICAO ANNEX 1</span>
            </div>
          </div>
        </section>
        {/*  Editorial Page Hero  */}
        <section className="w-full px-gutter-mobile lg:px-gutter pt-space-xl pb-space-lg bg-surface">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter items-end">
            <div className="lg:col-span-8 flex flex-col gap-space-md">
              <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-secondary-container/30 text-secondary font-label-caps text-label-caps">
                <span className="material-symbols-outlined text-[14px]">calculate</span>
                ACADEMIC FISCAL YEAR 2025–2026
              </div>
              <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                Tuition Architecture &amp; Dynamic Cadet Estimator
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl">
                Calculate your comprehensive pilot training investment with institutional transparency. Zero undisclosed fuel surcharges, zero surprise touch-and-go landing billing, and streamlined CAAP to DGCA reciprocal conversion pathways.
              </p>
            </div>
            {/*  Trust Indicator Pills / Micro-Summary  */}
            <div className="lg:col-span-4 flex flex-col gap-space-sm">
              <div className="bg-surface-container p-space-md rounded-xl flex items-start gap-space-sm shadow-sm">
                <span className="material-symbols-outlined text-secondary text-[24px]">verified_user</span>
                <div>
                  <span className="font-label-caps text-label-caps text-primary uppercase block">Contractual Guarantee</span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">100% Fixed Contract Pricing with indexed fuel protection caps.</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-space-sm">
                <div className="bg-surface-container p-space-sm rounded-lg flex flex-col">
                  <span className="font-label-caps text-label-caps text-secondary uppercase">DGCA Desk</span>
                  <span className="font-title-lg text-body-md text-primary font-semibold">New Delhi Support</span>
                </div>
                <div className="bg-surface-container p-space-sm rounded-lg flex flex-col">
                  <span className="font-label-caps text-label-caps text-secondary uppercase">Installments</span>
                  <span className="font-title-lg text-body-md text-primary font-semibold">3-Stage Escrow</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/*  Interactive Calculator Engine Section  */}
        <section className="w-full px-gutter-mobile lg:px-gutter py-space-xl bg-surface-container-low" id="tuition-calculator">
          <div className="max-w-6xl mx-auto flex flex-col gap-space-lg">
            {/*  Currency Switcher Header  */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-space-md gap-4">
              <div>
                <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block">Interactive Ledger</span>
                <h2 className="font-headline-md text-headline-md text-primary">Configure Your Cadet Syllabus</h2>
              </div>
              <div className="flex items-center gap-space-xs bg-surface-container p-1 rounded-xl shadow-inner">
                <span className="font-label-caps text-label-caps text-on-surface-variant px-space-xs">Currency:</span>
                <button id="curr-btn-USD" type="button" className={currency === "USD" ? "curr-pill px-3 py-1.5 rounded-lg font-label-caps text-label-caps bg-primary text-on-primary shadow-sm transition-all" : "curr-pill px-3 py-1.5 rounded-lg font-label-caps text-label-caps text-on-surface hover:text-primary transition-all"} onClick={() => setCurrency("USD")}>USD ($)</button>
                <button id="curr-btn-INR" type="button" className={currency === "INR" ? "curr-pill px-3 py-1.5 rounded-lg font-label-caps text-label-caps bg-primary text-on-primary shadow-sm transition-all" : "curr-pill px-3 py-1.5 rounded-lg font-label-caps text-label-caps text-on-surface hover:text-primary transition-all"} onClick={() => setCurrency("INR")}>INR (₹)</button>
                <button id="curr-btn-PHP" type="button" className={currency === "PHP" ? "curr-pill px-3 py-1.5 rounded-lg font-label-caps text-label-caps bg-primary text-on-primary shadow-sm transition-all" : "curr-pill px-3 py-1.5 rounded-lg font-label-caps text-label-caps text-on-surface hover:text-primary transition-all"} onClick={() => setCurrency("PHP")}>PHP (₱)</button>
              </div>
            </div>
            {/*  2-Column Calculator: Configurator Left (7 cols), Sticky Summary Right (5 cols)  */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
              {/*  Left: Configuration Controls  */}
              <div className="lg:col-span-7 flex flex-col gap-space-xl">
                {/*  Step 1: Syllabus Track  */}
                <div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-lg lg:p-space-xl rounded-xl shadow-sm flex flex-col gap-space-md">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-space-sm">
                      <span className="w-7 h-7 rounded-full bg-secondary-container text-secondary flex items-center justify-center font-label-caps text-label-caps font-bold">01</span>
                      <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase">Flight Training Syllabus &amp; Pathway</span>
                    </div>
                    <span className="font-body-sm text-body-sm text-secondary font-medium">CAAP Syllabus 2025</span>
                  </div>
                  <div className="grid grid-cols-1 gap-space-sm" id="track-options">
                    {/*  Option 1: Flagship CPL ME IR  */}
                    <label className="cursor-pointer block">
                      <input className="peer sr-only" name="programTrack" onChange={recalculateTuition} type="radio" value="cpl_me_ir" />
                      <div className="p-space-md rounded-xl bg-surface-container-low peer-checked:bg-secondary-container/20 peer-checked:shadow-sm transition-all flex flex-col gap-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <span className="inline-block px-2 py-0.5 mb-1 rounded bg-secondary/10 text-secondary font-label-caps text-label-caps font-semibold">Flagship Commercial Pilot</span>
                            <h3 className="font-title-lg text-title-lg text-primary">CPL + Multi-Engine + Instrument Rating (Ab-Initio)</h3>
                          </div>
                          <span className="font-title-lg text-title-lg text-primary font-semibold" data-amount="58500">$58,500</span>
                        </div>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">200 Certified Flight Hours • Redbird FMX Simulator • Laoag &amp; Mamburao Dual Flight Base.</p>
                        <div className="flex items-center gap-space-sm mt-1 text-on-surface-variant font-label-caps text-label-caps">
                          <span>140h C172 G1000</span>
                          <span>•</span>
                          <span>30h Dual Aztec Twin</span>
                          <span>•</span>
                          <span>30h Sim</span>
                        </div>
                      </div>
                    </label>
                    {/*  Option 2: DGCA India Direct Fast-Track  */}
                    <label className="cursor-pointer block">
                      <input className="peer sr-only" name="programTrack" onChange={recalculateTuition} type="radio" value="dgca_fasttrack" />
                      <div className="p-space-md rounded-xl bg-surface-container-low peer-checked:bg-secondary-container/20 peer-checked:shadow-sm transition-all flex flex-col gap-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <span className="inline-block px-2 py-0.5 mb-1 rounded bg-secondary-container text-on-secondary-fixed font-label-caps text-label-caps font-semibold">DGCA India Pathway</span>
                            <h3 className="font-title-lg text-title-lg text-primary">India Reciprocal CPL + DGCA Pre-Exam Mentorship</h3>
                          </div>
                          <span className="font-title-lg text-title-lg text-primary font-semibold" data-amount="63200">$63,200</span>
                        </div>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">200 Hours conforming strictly to CAR Section 7 Series B • 100h PIC Navigation • Full New Delhi Docket Assured.</p>
                        <div className="flex items-center gap-space-sm mt-1 text-on-surface-variant font-label-caps text-label-caps">
                          <span>DGCA Ground Classes</span>
                          <span>•</span>
                          <span>Technical Spec Exams</span>
                          <span>•</span>
                          <span>Visa Concierge</span>
                        </div>
                      </div>
                    </label>
                    {/*  Option 3: Private Pilot Foundation  */}
                    <label className="cursor-pointer block">
                      <input className="peer sr-only" name="programTrack" onChange={recalculateTuition} type="radio" value="ppl_foundation" />
                      <div className="p-space-md rounded-xl bg-surface-container-low peer-checked:bg-secondary-container/20 peer-checked:shadow-sm transition-all flex flex-col gap-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <span className="inline-block px-2 py-0.5 mb-1 rounded bg-surface-container text-on-surface-variant font-label-caps text-label-caps">Executive Foundation</span>
                            <h3 className="font-title-lg text-title-lg text-primary">Private Pilot Licence (PPL) Solo Wings</h3>
                          </div>
                          <span className="font-title-lg text-title-lg text-primary font-semibold" data-amount="17800">$17,800</span>
                        </div>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">45 Flight Hours • Aerodynamics ground theory • Solo endorsement across Western Luzon air corridor.</p>
                      </div>
                    </label>
                    {/*  Option 4: Flight Instructor Dual Rating  */}
                    <label className="cursor-pointer block">
                      <input className="peer sr-only" name="programTrack" onChange={recalculateTuition} type="radio" value="cfi_cfii" />
                      <div className="p-space-md rounded-xl bg-surface-container-low peer-checked:bg-secondary-container/20 peer-checked:shadow-sm transition-all flex flex-col gap-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <span className="inline-block px-2 py-0.5 mb-1 rounded bg-surface-container text-on-surface-variant font-label-caps text-label-caps">Advanced Instructional</span>
                            <h3 className="font-title-lg text-title-lg text-primary">Certified Flight Instructor (CFI + CFII Dual)</h3>
                          </div>
                          <span className="font-title-lg text-title-lg text-primary font-semibold" data-amount="14200">$14,200</span>
                        </div>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">30 Instructional Flight Hours + Right-Seat Spin Certification and FOI Ground School pedagogy.</p>
                      </div>
                    </label>
                  </div>
                </div>
                {/*  Step 2: Base & Accommodation Tier  */}
                <div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-lg lg:p-space-xl rounded-xl shadow-sm flex flex-col gap-space-md">
                  <div className="flex items-center gap-space-sm">
                    <span className="w-7 h-7 rounded-full bg-secondary-container text-secondary flex items-center justify-center font-label-caps text-label-caps font-bold">02</span>
                    <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase">Flight Base &amp; Residence Environment</span>
                  </div>
                  {/*  Flight Operational Base Selection  */}
                  <div className="flex flex-col gap-space-xs">
                    <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Select Operational Base Cadence</span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-space-sm">
                      <label className="cursor-pointer">
                        <input className="peer sr-only" name="flightBase" onChange={recalculateTuition} type="radio" value="dual_base" />
                        <div className="p-space-md rounded-lg bg-surface-container-low peer-checked:bg-secondary-container/20 peer-checked:text-primary transition-all">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-title-lg text-body-md font-semibold">Dual-Base Hybrid (Recommended)</span>
                            <span className="font-label-caps text-label-caps text-secondary">Included</span>
                          </div>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">Laoag International (Towered/Radar) + Mamburao Coastal (Uncongested Crosswind Box).</p>
                        </div>
                      </label>
                      <label className="cursor-pointer">
                        <input className="peer sr-only" name="flightBase" onChange={recalculateTuition} type="radio" value="laoag_only" />
                        <div className="p-space-md rounded-lg bg-surface-container-low peer-checked:bg-secondary-container/20 peer-checked:text-primary transition-all">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-title-lg text-body-md font-semibold">Laoag Intensive Solo Base</span>
                            <span className="font-label-caps text-label-caps text-primary font-semibold">+$1,500</span>
                          </div>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">Continuous commercial ILS approach sequencing and high-density airline mix at RPLC.</p>
                        </div>
                      </label>
                    </div>
                  </div>
                  {/*  Housing Tier  */}
                  <div className="flex flex-col gap-space-xs pt-space-xs">
                    <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Cadet Residential Quarters &amp; Full Board</span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-space-sm">
                      <label className="cursor-pointer">
                        <input className="peer sr-only" name="housing" onChange={recalculateTuition} type="radio" value="twin_sharing" />
                        <div className="p-space-md rounded-lg bg-surface-container-low peer-checked:bg-secondary-container/20 peer-checked:text-primary transition-all">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-title-lg text-body-md font-semibold">Standard Officer Dorm (Twin)</span>
                            <span className="font-label-caps text-label-caps text-secondary font-semibold">Included</span>
                          </div>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">Twin-occupancy suite, high-speed flight-plan Wi-Fi, laundry service, and 3x chef-prepared meals daily.</p>
                        </div>
                      </label>
                      <label className="cursor-pointer">
                        <input className="peer sr-only" name="housing" onChange={recalculateTuition} type="radio" value="private_suite" />
                        <div className="p-space-md rounded-lg bg-surface-container-low peer-checked:bg-secondary-container/20 peer-checked:text-primary transition-all">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-title-lg text-body-md font-semibold">Private Officer Suite</span>
                            <span className="font-label-caps text-label-caps text-primary font-semibold">+$3,400</span>
                          </div>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">Single-cadet ensuite study room, dedicated desk, balcony, daily housekeeping &amp; VIP catering tier.</p>
                        </div>
                      </label>
                    </div>
                  </div>
                </div>
                {/*  Step 3: Aircraft Avionics & Sim Upgrades  */}
                <div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-lg lg:p-space-xl rounded-xl shadow-sm flex flex-col gap-space-md">
                  <div className="flex items-center gap-space-sm">
                    <span className="w-7 h-7 rounded-full bg-secondary-container text-secondary flex items-center justify-center font-label-caps text-label-caps font-bold">03</span>
                    <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase">Fleet Glass Cockpit &amp; Sim Package</span>
                  </div>
                  <div className="flex flex-col gap-space-sm">
                    {/*  Add-on 1: Garmin G1000 Glass Avionics Suite Guarantee  */}
                    <label className="flex items-start gap-space-sm p-space-md rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors cursor-pointer">
                      <input className="mt-1 rounded text-primary focus:ring-secondary" id="addon-g1000" onChange={recalculateTuition} type="checkbox" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-title-lg text-body-md font-semibold text-primary">100% Garmin G1000 NXi Avionics Fleet Guarantee</span>
                          <span className="font-label-caps text-label-caps text-primary font-bold">+$2,200</span>
                        </div>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">Lock in high-resolution Dual MFD/PFD glass cockpit for every primary single-engine navigation hour.</p>
                      </div>
                    </label>
                    {/*  Add-on 2: Airline Ready Multi-Engine 25h Package  */}
                    <label className="flex items-start gap-space-sm p-space-md rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors cursor-pointer">
                      <input className="mt-1 rounded text-primary focus:ring-secondary" id="addon-twin-extra" onChange={recalculateTuition} type="checkbox" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-title-lg text-body-md font-semibold text-primary">Airline Preparation ME Upgrade (+10 Aztec Twin Hours)</span>
                          <span className="font-label-caps text-label-caps text-primary font-bold">+$4,800</span>
                        </div>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">Expands total multi-engine command to 25.0 logged hours to meet Asian/Gulf carrier initial screening minimums.</p>
                      </div>
                    </label>
                    {/*  Add-on 3: Comprehensive DGCA Liaison Concierge  */}
                    <label className="flex items-start gap-space-sm p-space-md rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors cursor-pointer">
                      <input className="mt-1 rounded text-primary focus:ring-secondary" id="addon-dgca-concierge" onChange={recalculateTuition} type="checkbox" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-title-lg text-body-md font-semibold text-primary">New Delhi DGCA Conversion &amp; Verification Desk</span>
                          <span className="font-label-caps text-label-caps text-primary font-bold">+$1,850</span>
                        </div>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">Includes CAAP verification apostille dispatch, e-GCA portal management, and direct New Delhi office document handling.</p>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
              {/*  Right: Dynamic Investment Summary Panel (Sticky)  */}
              <div className="lg:col-span-5 sticky top-28 flex flex-col gap-space-md">
                <div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-lg lg:p-space-xl rounded-xl shadow-lg flex flex-col gap-space-md">
                  {/*  Header of card  */}
                  <div className="flex items-center justify-between pb-space-sm">
                    <div>
                      <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block">Cadet Escrow Ledger</span>
                      <span className="font-title-lg text-body-md text-primary font-semibold">Total Training Allocation</span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-secondary-container/40 text-secondary font-label-caps text-label-caps font-semibold">
                      Guaranteed Cap
                    </span>
                  </div>
                  {/*  Big Price Output  */}
                  <div className="flex flex-col">
                    <span className="font-display text-display text-primary leading-none tracking-tight font-serif" id="calculated-total-display">
                      $60,700
                    </span>
                    <div className="flex items-center justify-between mt-2 text-on-surface-variant font-body-sm text-body-sm">
                      <span id="calculated-sub-info">CPL + ME + IR Track • Twin Housing</span>
                      <span className="font-label-caps text-label-caps text-secondary uppercase font-semibold">Tax &amp; CAAP Fees Included</span>
                    </div>
                  </div>
                  {/*  Live Itemized Breakdown  */}
                  <div className="flex flex-col gap-space-xs pt-space-sm text-body-sm text-on-surface">
                    <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">Itemized Line Items</span>
                    <div className="flex items-center justify-between py-1">
                      <span className="text-on-surface-variant">Flight Training (Single &amp; Multi Dual/Solo)</span>
                      <span className="font-medium text-primary" id="line-flight-hours">{formatPrice(calculation.flightCost)}</span>
                    </div>
                    <div className="flex items-center justify-between py-1">
                      <span className="text-on-surface-variant">Redbird FMX Sim &amp; Pre-Flight Briefing</span>
                      <span className="font-medium text-primary" id="line-sim">{formatPrice(calculation.simCost)}</span>
                    </div>
                    <div className="flex items-center justify-between py-1">
                      <span className="text-on-surface-variant">Ground School, Nav Computers &amp; Uniforms</span>
                      <span className="font-medium text-primary" id="line-ground">{formatPrice(calculation.groundCost)}</span>
                    </div>
                    <div className="flex items-center justify-between py-1">
                      <span className="text-on-surface-variant">On-Campus Residence &amp; Full Board (Meals)</span>
                      <span className="font-medium text-primary" id="line-housing">{formatPrice(calculation.housingCost)}</span>
                    </div>
                    <div className="flex items-center justify-between py-1">
                      <span className="text-on-surface-variant">Selected Avionics &amp; Specialty Modules</span>
                      <span className="font-medium text-primary" id="line-addons">$5,700</span>
                    </div>
                    <div className="flex items-center justify-between py-1">
                      <span className="text-on-surface-variant">CAAP Flight Test &amp; Checkride Fees</span>
                      <span className="font-medium text-secondary">Waived in Package</span>
                    </div>
                  </div>
                  {/*  3-Stage Milestone Plan preview  */}
                  <div className="bg-surface-container-low p-space-md rounded-lg flex flex-col gap-space-xs">
                    <span className="font-label-caps text-label-caps text-primary uppercase tracking-widest font-semibold flex items-center justify-between">
                      <span>Structured 3-Stage Milestone Plan</span>
                      <span className="text-secondary">Escrow Protected</span>
                    </span>
                    <div className="grid grid-cols-3 gap-2 text-center pt-2">
                      <div className="bg-surface-container-lowest border border-[#d8d4ca] p-2 rounded flex flex-col shadow-xs">
                        <span className="font-label-caps text-label-caps text-on-surface-variant">STAGE 1 (50%)</span>
                        <span className="font-title-lg text-body-sm font-semibold text-primary" id="tranche-1-val">$30,350</span>
                        <span className="text-[10px] text-on-surface-variant leading-tight mt-0.5">Enrolment &amp; PPL</span>
                      </div>
                      <div className="bg-surface-container-lowest border border-[#d8d4ca] p-2 rounded flex flex-col shadow-xs">
                        <span className="font-label-caps text-label-caps text-on-surface-variant">STAGE 2 (25%)</span>
                        <span className="font-title-lg text-body-sm font-semibold text-primary" id="tranche-2-val">$15,175</span>
                        <span className="text-[10px] text-on-surface-variant leading-tight mt-0.5">Solo Cross-Country</span>
                      </div>
                      <div className="bg-surface-container-lowest border border-[#d8d4ca] p-2 rounded flex flex-col shadow-xs">
                        <span className="font-label-caps text-label-caps text-on-surface-variant">STAGE 3 (25%)</span>
                        <span className="font-title-lg text-body-sm font-semibold text-primary" id="tranche-3-val">$15,175</span>
                        <span className="text-[10px] text-on-surface-variant leading-tight mt-0.5">Multi-Engine/CPL</span>
                      </div>
                    </div>
                  </div>
                  {/*  CTA Actions  */}
                  <div className="flex flex-col gap-space-sm pt-space-xs">
                    <a className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-space-md rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md tracking-wider transition-all shadow-sm" href="#application-intake">
                      <span>PROCEED TO CADET APPLICATION</span>
                      <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                    </a>
                    <button className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-space-md rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-label-md text-label-md transition-colors" onClick={downloadSyllabusPdf} type="button">
                      <span className="material-symbols-outlined text-[18px] text-secondary">description</span>
                      <span>Download Itemized Fee Schedule PDF</span>
                    </button>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-on-surface-variant text-[11px] uppercase tracking-wider">
                    <span className="material-symbols-outlined text-[14px] text-secondary">lock</span>
                    Bank Wire, Escrow &amp; Educational Loan Facilitation via Axis / HDFC / BDO
                  </div>
                </div>
                {/*  Micro Quick Help Card  */}
                <div className="bg-surface p-space-md rounded-xl flex items-center justify-between shadow-xs">
                  <div className="flex items-center gap-space-sm">
                    <div className="w-10 h-10 rounded-full bg-secondary-container/40 text-secondary flex items-center justify-center">
                      <span className="material-symbols-outlined text-[20px]">headset_mic</span>
                    </div>
                    <div>
                      <span className="font-title-lg text-body-sm font-semibold text-primary block">Need bespoke flight hour tailoring?</span>
                      <span className="font-body-sm text-[12px] text-on-surface-variant">Speak with Capt. Sushant Sonuley (+91 996 093 6007)</span>
                    </div>
                  </div>
                  <a className="text-secondary font-label-caps text-label-caps font-semibold underline hover:text-primary transition-colors" href="#application-intake">Consult</a>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/*  Editorial Section: Cadet Admissions Journey & Eligibility Criteria  */}
        <section className="w-full px-gutter-mobile lg:px-gutter py-space-xl bg-surface">
          <div className="max-w-6xl mx-auto flex flex-col gap-space-xl">
            {/*  Section Title  */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
              <div className="max-w-2xl">
                <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block">Entry Criteria &amp; Standards</span>
                <h2 className="font-headline-md text-headline-md text-primary mt-1">Rigorous Standards. Seamless Transition.</h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-2">
                  Admissions to IP Aviation Solutions are evaluated on aptitude, psychological resilience, and academic integrity. We accept a maximum of 14 cadets per flight cohort to maintain an optimal 1:3 instructor-to-student cockpit ratio.
                </p>
              </div>
              <div className="flex items-center gap-space-sm bg-surface-container px-space-md py-space-sm rounded-xl">
                <span className="material-symbols-outlined text-secondary text-[28px]">military_tech</span>
                <div>
                  <span className="font-label-caps text-label-caps text-primary uppercase block">Class Size Cap</span>
                  <span className="font-title-lg text-body-md text-secondary font-semibold">14 Cadets / Intake</span>
                </div>
              </div>
            </div>
            {/*  4 Eligibility Pillars  */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
              {/*  Pillar 1  */}
              <div className="bg-surface-container-low p-space-lg rounded-xl flex flex-col gap-space-sm shadow-xs hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center text-primary shadow-xs">
                  <span className="material-symbols-outlined text-[22px]">school</span>
                </div>
                <span className="font-title-lg text-title-lg text-primary font-semibold">Academic Foundation</span>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Completion of 10+2 (Higher Secondary) or equivalent international schooling with a minimum aggregate of 50% in Physics and Mathematics. NIOS transcripts accepted for DGCA conversions.
                </p>
                <div className="mt-auto pt-space-xs text-secondary font-label-caps text-label-caps font-semibold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">check_circle</span>
                  Physics &amp; Maths Mandated
                </div>
              </div>
              {/*  Pillar 2  */}
              <div className="bg-surface-container-low p-space-lg rounded-xl flex flex-col gap-space-sm shadow-xs hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center text-primary shadow-xs">
                  <span className="material-symbols-outlined text-[22px]">cardiology</span>
                </div>
                <span className="font-title-lg text-title-lg text-primary font-semibold">Medical Fitness</span>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Valid CAAP Class 1 Flight Medical Examination (conducted at our Manila Aeromedical Center) or initial DGCA Class 2/Class 1 medical clearance for Indian nationals prior to dispatch.
                </p>
                <div className="mt-auto pt-space-xs text-secondary font-label-caps text-label-caps font-semibold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">check_circle</span>
                  Class 1 Aeromedical
                </div>
              </div>
              {/*  Pillar 3  */}
              <div className="bg-surface-container-low p-space-lg rounded-xl flex flex-col gap-space-sm shadow-xs hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center text-primary shadow-xs">
                  <span className="material-symbols-outlined text-[22px]">translate</span>
                </div>
                <span className="font-title-lg text-title-lg text-primary font-semibold">Language &amp; Age</span>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Minimum age of 17 years at time of ground school enrolment. Minimum ICAO English Language Proficiency (ELP) Level 4 verified through our COMPASS linguistic screening panel.
                </p>
                <div className="mt-auto pt-space-xs text-secondary font-label-caps text-label-caps font-semibold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">check_circle</span>
                  ICAO English Level 4+
                </div>
              </div>
              {/*  Pillar 4  */}
              <div className="bg-surface-container-low p-space-lg rounded-xl flex flex-col gap-space-sm shadow-xs hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center text-primary shadow-xs">
                  <span className="material-symbols-outlined text-[22px]">flight_takeoff</span>
                </div>
                <span className="font-title-lg text-title-lg text-primary font-semibold">Consular Clearance</span>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Valid international passport with at least 18 months remaining validity. CAAP Security Clearance, National Bureau of Investigation (NBI) clearance, and 9(f) Student Visa assistance.
                </p>
                <div className="mt-auto pt-space-xs text-secondary font-label-caps text-label-caps font-semibold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">check_circle</span>
                  9(f) Visa Concierge
                </div>
              </div>
            </div>

            {/* Official PDF Data: CPL + IR Package ($55,000 - $65,000) & 3-Instalment Schedule */}
            <div className="bg-[#090e1a] text-white p-6 sm:p-8 rounded-2xl border border-[#020e25] flex flex-col gap-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/15 pb-6">
                <div>
                  <span className="text-[#e4a83b] text-xs font-bold uppercase tracking-widest block mb-1">
                    Programme Investment • CPL + IR Training Package
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">
                    USD 55,000 – 65,000
                  </h3>
                  <p className="text-xs text-[#a5aab8] mt-1">
                    Final fee confirmed in your written student agreement. No extra bank exchange charges via our strategic partner in India.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#e4a83b]/15 border border-[#e4a83b]/40 max-w-sm">
                  <span className="text-[#e4a83b] text-xs font-bold uppercase tracking-wider block">
                    Build Beyond CPL — USD 3,000 Discount
                  </span>
                  <p className="text-xs text-[#dcdad1] mt-1">
                    Additional package available post-CPL: USD 3,000 discount for existing candidates who want to become a Flight Instructor (FI) or build flying hours.
                  </p>
                </div>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#e4a83b] block mb-3">
                  3-Instalment Payment Schedule (50% / 25% / 25%)
                </span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-[#151b2b] border border-white/10">
                    <span className="text-xs font-bold text-[#e4a83b] block">1. 50% Share</span>
                    <div className="text-lg font-bold text-white my-1">USD 27,500 – 32,500</div>
                    <p className="text-xs text-[#a5aab8]">At enrolment / programme commencement</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#151b2b] border border-white/10">
                    <span className="text-xs font-bold text-[#e4a83b] block">2. 25% Share</span>
                    <div className="text-lg font-bold text-white my-1">USD 13,750 – 16,250</div>
                    <p className="text-xs text-[#a5aab8]">At the mid-programme milestone</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#151b2b] border border-white/10">
                    <span className="text-xs font-bold text-[#e4a83b] block">3. 25% Share</span>
                    <div className="text-lg font-bold text-white my-1">USD 13,750 – 16,250</div>
                    <p className="text-xs text-[#a5aab8]">Before final training / completion, as agreed in writing</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Official PDF Data: India vs Philippines Comparison & Indian Office Benefits */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-[#d8d4ca] flex flex-col gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#b98222] block mb-1">
                    India vs Philippines
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#020e25]">
                    A Practical Comparison for CPL Students
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <div className="min-w-[460px] divide-y divide-[#eee8dd] text-xs">
                    <div className="grid grid-cols-12 gap-3 py-2.5 font-bold uppercase text-[#020e25] bg-[#eee8dd]/60 px-3 rounded-lg">
                      <div className="col-span-3">Factor</div>
                      <div className="col-span-4">Training in India</div>
                      <div className="col-span-5 text-[#b98222]">Training in Philippines</div>
                    </div>
                    <div className="grid grid-cols-12 gap-3 py-3 px-3">
                      <div className="col-span-3 font-bold text-[#020e25]">Student demand</div>
                      <div className="col-span-4 text-[#62615d]">High demand can create waiting lists and scheduling delays.</div>
                      <div className="col-span-5 text-[#020e25] font-medium">Cadet-focused programmes offer structured small batches and dedicated instructors.</div>
                    </div>
                    <div className="grid grid-cols-12 gap-3 py-3 px-3">
                      <div className="col-span-3 font-bold text-[#020e25]">Flying continuity</div>
                      <div className="col-span-4 text-[#62615d]">Aircraft serviceability, instructor availability &amp; weather can interrupt.</div>
                      <div className="col-span-5 text-[#020e25] font-medium">Favourable weather supports consistent flying days with well-maintained aircraft.</div>
                    </div>
                    <div className="grid grid-cols-12 gap-3 py-3 px-3">
                      <div className="col-span-3 font-bold text-[#020e25]">Training duration</div>
                      <div className="col-span-4 text-[#62615d]">Often 18–24 months; waiting lists can extend beyond 2 years.</div>
                      <div className="col-span-5 text-[#020e25] font-medium">Full-time programmes target 9–12 / 10–14 months depending on progress.</div>
                    </div>
                    <div className="grid grid-cols-12 gap-3 py-3 px-3">
                      <div className="col-span-3 font-bold text-[#020e25]">Living support</div>
                      <div className="col-span-4 text-[#62615d]">Accommodation and support vary by school and location.</div>
                      <div className="col-span-5 text-[#020e25] font-medium">Residential packages include hotel/resort rooms, food, shuttle &amp; student support.</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#fbe2c4] p-6 sm:p-8 rounded-2xl border border-[#020e25]/15 flex flex-col justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#795f20] block mb-1">
                    Your India Connection
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#020e25] mb-3">
                    Benefits of Our Indian Office
                  </h3>
                  <div className="space-y-3 text-xs text-[#4a3a28]">
                    <div className="p-3 rounded-xl bg-white/80 border border-[#020e25]/10">
                      <strong className="text-[#020e25] block">No Exchange Service Fees</strong>
                      Documentation and fee transactions are assisted by our strategic partner in India — saving international transaction charges.
                    </div>
                    <div className="p-3 rounded-xl bg-white/80 border border-[#020e25]/10">
                      <strong className="text-[#020e25] block">Smooth Documentation &amp; Admission</strong>
                      Our Indian office ensures smooth documentation and consultation to confirm your admission.
                    </div>
                    <div className="p-3 rounded-xl bg-white/80 border border-[#020e25]/10">
                      <strong className="text-[#020e25] block">DGCA Conversion Support</strong>
                      After you return to India, we assist you with DGCA conversion and DGCA check rides so you get your Indian Pilot Licence.
                    </div>
                  </div>
                </div>
                <p className="text-xs font-bold italic text-[#020e25]">
                  &ldquo;We are with you in India.&rdquo; — Optional Career Pathway: CPL+IR → Flight Instructor → Hour Building → ATPL
                </p>
              </div>
            </div>
            {/*  5-Phase Admissions Timeline Graphic  */}
            <div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-lg lg:p-space-xl rounded-xl shadow-sm flex flex-col gap-space-lg">
              <div className="flex flex-col gap-1">
                <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">Chronological Roadmap</span>
                <h3 className="font-headline-sm text-headline-sm text-primary">The 5 Phases of Cadet Induction</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-space-md relative">
                {/*  Step 1  */}
                <div className="flex flex-col gap-space-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-primary text-on-primary font-label-caps text-label-caps font-bold flex items-center justify-center">01</span>
                    <span className="font-label-caps text-label-caps text-secondary uppercase">Week 1–2</span>
                  </div>
                  <span className="font-title-lg text-body-md font-semibold text-primary mt-2">Dossier Evaluation</span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">Submission of transcripts, identity records, and preliminary interview with admissions board.</p>
                </div>
                {/*  Step 2  */}
                <div className="flex flex-col gap-space-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-primary text-on-primary font-label-caps text-label-caps font-bold flex items-center justify-center">02</span>
                    <span className="font-label-caps text-label-caps text-secondary uppercase">Week 3</span>
                  </div>
                  <span className="font-title-lg text-body-md font-semibold text-primary mt-2">COMPASS &amp; Psych</span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">Virtual or in-person computerized pilot aptitude battery, spatial orientation, and psychometrics.</p>
                </div>
                {/*  Step 3  */}
                <div className="flex flex-col gap-space-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-primary text-on-primary font-label-caps text-label-caps font-bold flex items-center justify-center">03</span>
                    <span className="font-label-caps text-label-caps text-secondary uppercase">Week 4–6</span>
                  </div>
                  <span className="font-title-lg text-body-md font-semibold text-primary mt-2">Visa &amp; Escrow</span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">Official Letter of Acceptance (LOA), Philippine 9(f) cadet visa processing, and Tranche 1 escrow.</p>
                </div>
                {/*  Step 4  */}
                <div className="flex flex-col gap-space-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-primary text-on-primary font-label-caps text-label-caps font-bold flex items-center justify-center">04</span>
                    <span className="font-label-caps text-label-caps text-secondary uppercase">Month 2–3</span>
                  </div>
                  <span className="font-title-lg text-body-md font-semibold text-primary mt-2">Ground Inception</span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">Arrival in Manila, CAAP Aeromedical clearance, issuance of pilot kits, and intensive Ground School.</p>
                </div>
                {/*  Step 5  */}
                <div className="flex flex-col gap-space-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-secondary text-on-secondary font-label-caps text-label-caps font-bold flex items-center justify-center">05</span>
                    <span className="font-label-caps text-label-caps text-secondary uppercase">Month 4+</span>
                  </div>
                  <span className="font-title-lg text-body-md font-semibold text-primary mt-2">Flight Line Dispatch</span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">Transfer to Laoag/Mamburao flight line. First dual instruction sortie on Cessna 172 Glass Cockpit.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/*  Editorial Section: Upcoming Batch Cadences & Live Seat Availability  */}
        <section className="w-full px-gutter-mobile lg:px-gutter py-space-xl bg-surface-container-low">
          <div className="max-w-6xl mx-auto flex flex-col gap-space-lg">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
              <div>
                <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block">Cadet Cohorts</span>
                <h2 className="font-headline-md text-headline-md text-primary">2025–2026 Academic Intake Cadences</h2>
              </div>
              <div className="text-on-surface-variant font-body-sm text-body-sm max-w-sm">
                Strictly limited to 14 slots per squadron to ensure guaranteed aircraft availability and zero waitlists for checkrides.
              </div>
            </div>
            {/*  Cohorts Table/Cards  */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
              {/*  Batch Alpha 2025  */}
              <div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-lg rounded-xl shadow-sm flex flex-col justify-between gap-space-md relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-error text-on-error px-3 py-1 font-label-caps text-[10px] uppercase font-bold tracking-widest rounded-bl-lg">
                  Final 3 Slots
                </div>
                <div>
                  <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block">Cohort 2025.4</span>
                  <h3 className="font-headline-sm text-headline-sm text-primary mt-1">Batch Alpha 2025</h3>
                  <div className="flex items-center gap-2 mt-3">
                    <span className="material-symbols-outlined text-[18px] text-secondary">calendar_today</span>
                    <span className="font-body-sm text-body-sm text-primary font-medium">Commencement: October 15, 2025</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="material-symbols-outlined text-[18px] text-outline">location_on</span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">Laoag Base • Manila Orientation</span>
                  </div>
                </div>
                <div className="bg-surface-container-low p-space-sm rounded-lg flex items-center justify-between">
                  <div>
                    <span className="font-label-caps text-label-caps text-on-surface-variant block">Status</span>
                    <span className="font-title-lg text-body-sm font-semibold text-error">Enrolling (Closing Soon)</span>
                  </div>
                  <div className="text-right">
                    <span className="font-label-caps text-label-caps text-on-surface-variant block">Visa Cutoff</span>
                    <span className="font-body-sm text-body-sm font-medium text-primary">Aug 30, 2025</span>
                  </div>
                </div>
                <a className="w-full inline-flex items-center justify-center py-2.5 px-space-md rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md transition-all" href="#application-intake" onClick={() => selectCohort("Batch Alpha 2025 (Oct 15, 2025)")}>
                  Lock In Alpha Seat
                </a>
              </div>
              {/*  Batch Bravo 2026  */}
              <div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-lg rounded-xl shadow-sm flex flex-col justify-between gap-space-md relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-secondary text-on-secondary px-3 py-1 font-label-caps text-[10px] uppercase font-bold tracking-widest rounded-bl-lg">
                  Recommended
                </div>
                <div>
                  <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block">Cohort 2026.1</span>
                  <h3 className="font-headline-sm text-headline-sm text-primary mt-1">Batch Bravo 2026</h3>
                  <div className="flex items-center gap-2 mt-3">
                    <span className="material-symbols-outlined text-[18px] text-secondary">calendar_today</span>
                    <span className="font-body-sm text-body-sm text-primary font-medium">Commencement: January 12, 2026</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="material-symbols-outlined text-[18px] text-outline">location_on</span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">Dual-Base Hybrid Track</span>
                  </div>
                </div>
                <div className="bg-surface-container-low p-space-sm rounded-lg flex items-center justify-between">
                  <div>
                    <span className="font-label-caps text-label-caps text-on-surface-variant block">Status</span>
                    <span className="font-title-lg text-body-sm font-semibold text-secondary">7 Seats Remaining</span>
                  </div>
                  <div className="text-right">
                    <span className="font-label-caps text-label-caps text-on-surface-variant block">Visa Cutoff</span>
                    <span className="font-body-sm text-body-sm font-medium text-primary">Nov 15, 2025</span>
                  </div>
                </div>
                <a className="w-full inline-flex items-center justify-center py-2.5 px-space-md rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md transition-all" href="#application-intake" onClick={() => selectCohort("Batch Bravo 2026 (Jan 12, 2026)")}>
                  Apply for Bravo Cohort
                </a>
              </div>
              {/*  Batch Charlie 2026  */}
              <div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-lg rounded-xl shadow-sm flex flex-col justify-between gap-space-md relative overflow-hidden">
                <div>
                  <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block">Cohort 2026.2</span>
                  <h3 className="font-headline-sm text-headline-sm text-primary mt-1">Batch Charlie 2026</h3>
                  <div className="flex items-center gap-2 mt-3">
                    <span className="material-symbols-outlined text-[18px] text-secondary">calendar_today</span>
                    <span className="font-body-sm text-body-sm text-primary font-medium">Commencement: April 06, 2026</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="material-symbols-outlined text-[18px] text-outline">location_on</span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">Dual-Base / High Summer Flying</span>
                  </div>
                </div>
                <div className="bg-surface-container-low p-space-sm rounded-lg flex items-center justify-between">
                  <div>
                    <span className="font-label-caps text-label-caps text-on-surface-variant block">Status</span>
                    <span className="font-title-lg text-body-sm font-semibold text-primary">Early Enrolment (11 Slots)</span>
                  </div>
                  <div className="text-right">
                    <span className="font-label-caps text-label-caps text-on-surface-variant block">Visa Cutoff</span>
                    <span className="font-body-sm text-body-sm font-medium text-primary">Feb 10, 2026</span>
                  </div>
                </div>
                <a className="w-full inline-flex items-center justify-center py-2.5 px-space-md rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-label-md text-label-md transition-all" href="#application-intake" onClick={() => selectCohort("Batch Charlie 2026 (Apr 06, 2026)")}>
                  Reserve Early Slot
                </a>
              </div>
            </div>
          </div>
        </section>
        {/*  Editorial Section: Direct Cadet Application Intake Form  */}
        <section className="w-full px-gutter-mobile lg:px-gutter py-space-xl bg-surface" id="application-intake">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
            {/*  Left Column: Context, Advisory & Contact  */}
            <div className="lg:col-span-5 flex flex-col gap-space-lg">
              <div>
                <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block">Cadet Dossier Submission</span>
                <h2 className="font-headline-md text-headline-md text-primary mt-1">Begin Your Formal Evaluation</h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-3">
                  Submitting this pre-evaluation dossier initiates your flight aptitude review with the Directorate of Training. No application fee is levied for initial transcript assessment.
                </p>
              </div>
              {/*  Admissions Office Credentials Box  */}
              <div className="bg-surface-container-low p-space-md rounded-xl flex flex-col gap-space-sm shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-title-lg font-serif">
                    IP
                  </div>
                  <div>
                    <span className="font-title-lg text-body-md font-semibold text-primary block">Admissions Liaison Board</span>
                    <span className="font-body-sm text-body-sm text-secondary">Manila HQ • New Delhi Representative Office</span>
                  </div>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Direct Line: <strong className="text-primary">+63 (2) 8800 2345</strong><br />
                  India Liaison Helpline: <strong className="text-primary">+91 11 4988 7200</strong><br />
                  Confidential Admissions Desk: <strong className="text-primary">admissions@ipaviation.com</strong>
                </p>
                <div className="flex items-center gap-2 pt-2 text-on-surface-variant font-label-caps text-[11px] uppercase tracking-wider">
                  <span className="material-symbols-outlined text-[16px] text-secondary">shield</span>
                  Encrypted Document Transport (ISO 27001 Aligned)
                </div>
              </div>
              {/*  Testimonial Editorial Snip  */}
              <div className="bg-surface-container-lowest border border-[#d8d4ca] p-space-md rounded-xl shadow-xs border-l-2 border-secondary flex flex-col gap-2">
                <p className="font-body-sm text-body-sm text-on-surface italic">
                  "The transparent milestone payment schedule and the seamless DGCA reciprocal conversion docket from IP Aviation allowed me to clear my India airline exams within 90 days of returning from Laoag."
                </p>
                <span className="font-label-caps text-label-caps text-secondary uppercase font-semibold">
                  First Officer Rohan Kapoor • IndiGo A320 Fleet (Class of 2023)
                </span>
              </div>
            </div>
            {/*  Right Column: Structured Intake Form  */}
            <div className="lg:col-span-7 bg-surface-container-lowest border border-[#d8d4ca] p-space-lg lg:p-space-xl rounded-xl shadow-sm">
              <form className="flex flex-col gap-space-md" id="cadet-application-form" onSubmit={handleCadetSubmit}>
                <div className="flex items-center justify-between pb-space-xs">
                  <span className="font-title-lg text-title-lg text-primary font-semibold">Cadet Candidate Dossier</span>
                  <span className="font-label-caps text-label-caps text-secondary uppercase">Confidential File</span>
                </div>
                {/*  Name & Email  */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                  <div className="flex flex-col gap-1">
                    <label className="font-label-caps text-label-caps text-primary uppercase" htmlFor="fullName">Full Legal Name (as in Passport) *</label>
                    <input className="w-full px-3 py-2.5 rounded-lg bg-surface border border-outline-variant focus:outline-none focus:border-secondary text-primary font-body-sm" id="fullName" placeholder="e.g. Capt. Rajesh V. Menon" required type="text" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-label-caps text-label-caps text-primary uppercase" htmlFor="email">Primary Email Address *</label>
                    <input className="w-full px-3 py-2.5 rounded-lg bg-surface border border-outline-variant focus:outline-none focus:border-secondary text-primary font-body-sm" id="email" placeholder="cadet.applicant@domain.com" required type="email" />
                  </div>
                </div>
                {/*  Phone/WhatsApp & Nationality  */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                  <div className="flex flex-col gap-1">
                    <label className="font-label-caps text-label-caps text-primary uppercase" htmlFor="whatsapp">WhatsApp / Contact (with Country Code) *</label>
                    <input className="w-full px-3 py-2.5 rounded-lg bg-surface border border-outline-variant focus:outline-none focus:border-secondary text-primary font-body-sm" id="whatsapp" placeholder="+91 98765 43210" required type="tel" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-label-caps text-label-caps text-primary uppercase" htmlFor="nationality">Country of Domicile / Nationality *</label>
                    <select className="w-full px-3 py-2.5 rounded-lg bg-surface border border-outline-variant focus:outline-none focus:border-secondary text-primary font-body-sm" id="nationality" required>
                      <option value="India">India (DGCA Direct Conversion)</option>
                      <option value="Philippines">Philippines (CAAP Native)</option>
                      <option value="United Arab Emirates">United Arab Emirates (GCAA)</option>
                      <option value="Singapore">Singapore (CAAS Pathway)</option>
                      <option value="Saudi Arabia">Saudi Arabia (GACA)</option>
                      <option value="Other">Other International Jurisdiction</option>
                    </select>
                  </div>
                </div>
                {/*  Programme Track & Preferred Intake  */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                  <div className="flex flex-col gap-1">
                    <label className="font-label-caps text-label-caps text-primary uppercase" htmlFor="desiredProgram">Desired Training Programme *</label>
                    <select className="w-full px-3 py-2.5 rounded-lg bg-surface border border-outline-variant focus:outline-none focus:border-secondary text-primary font-body-sm" id="desiredProgram" required>
                      <option value="CPL + Multi-Engine + IR (Ab-Initio)">CPL + Multi-Engine + IR (Ab-Initio)</option>
                      <option value="DGCA India Direct Fast-Track (200h)">DGCA India Direct Fast-Track (200h)</option>
                      <option value="Private Pilot License (PPL) Foundation">Private Pilot License (PPL) Foundation</option>
                      <option value="Certified Flight Instructor (CFI/CFII)">Certified Flight Instructor (CFI/CFII)</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-label-caps text-label-caps text-primary uppercase" htmlFor="plannedIntake">Planned Target Cohort *</label>
                    <select className="w-full px-3 py-2.5 rounded-lg bg-surface border border-outline-variant focus:outline-none focus:border-secondary text-primary font-body-sm" id="plannedIntake" required>
                      <option value="Batch Alpha 2025 (Oct 15, 2025)">Batch Alpha 2025 (Oct 15, 2025)</option>
                      <option value="Batch Bravo 2026 (Jan 12, 2026)">Batch Bravo 2026 (Jan 12, 2026)</option>
                      <option value="Batch Charlie 2026 (Apr 06, 2026)">Batch Charlie 2026 (Apr 06, 2026)</option>
                      <option value="Flexible / Later 2026">Flexible / Later 2026</option>
                    </select>
                  </div>
                </div>
                {/*  Current Flight Experience Radio  */}
                <div className="flex flex-col gap-1">
                  <span className="font-label-caps text-label-caps text-primary uppercase">Current Flight Experience</span>
                  <div className="grid grid-cols-3 gap-space-sm pt-1">
                    <label className="cursor-pointer">
                      <input className="peer sr-only" name="flightExp" type="radio" value="zero" />
                      <div className="p-2 text-center rounded bg-surface border border-outline-variant peer-checked:bg-secondary-container/30 peer-checked:border-secondary font-body-sm text-primary transition-all">
                        Zero Hours (Ab-Initio)
                      </div>
                    </label>
                    <label className="cursor-pointer">
                      <input className="peer sr-only" name="flightExp" type="radio" value="some_ppl" />
                      <div className="p-2 text-center rounded bg-surface border border-outline-variant peer-checked:bg-secondary-container/30 peer-checked:border-secondary font-body-sm text-primary transition-all">
                        PPL Holder (10–50h)
                      </div>
                    </label>
                    <label className="cursor-pointer">
                      <input className="peer sr-only" name="flightExp" type="radio" value="hour_building" />
                      <div className="p-2 text-center rounded bg-surface border border-outline-variant peer-checked:bg-secondary-container/30 peer-checked:border-secondary font-body-sm text-primary transition-all">
                        Time-Building (50h+)
                      </div>
                    </label>
                  </div>
                </div>
                {/*  Special Requests / Notes  */}
                <div className="flex flex-col gap-1">
                  <label className="font-label-caps text-label-caps text-primary uppercase" htmlFor="candidateNotes">Academic Background, DGCA Roll No. or Special Requirements</label>
                  <textarea className="w-full px-3 py-2.5 rounded-lg bg-surface border border-outline-variant focus:outline-none focus:border-secondary text-primary font-body-sm" id="candidateNotes" placeholder="Please outline your 10+2 scores in Physics &amp; Maths, DGCA Computer Number (if issued), or queries regarding bank loans." rows={3}></textarea>
                </div>
                {/*  Document Upload Placeholder Box  */}
                <div className="p-space-md rounded-xl bg-surface border border-dashed border-outline-variant flex flex-col items-center justify-center text-center gap-1">
                  <span className="material-symbols-outlined text-secondary text-[28px]">cloud_upload</span>
                  <span className="font-title-lg text-body-sm font-medium text-primary">Upload Passport Copy &amp; 10+2 Marksheets (Optional Pre-Evaluation)</span>
                  <span className="font-body-sm text-[12px] text-on-surface-variant">PDF, JPG up to 15MB • Can also be provided post-interview</span>
                  <input className="hidden" id="fileUploadInput" multiple onChange={handleFileChosen} type="file" />
                  <button className="mt-2 px-3 py-1 bg-surface-container hover:bg-surface-container-high rounded text-primary font-label-caps text-label-caps uppercase transition-colors" onClick={() => document.getElementById('fileUploadInput')?.click()} type="button">
                    Choose Files
                  </button>
                  {fileNotice && <span className="font-body-sm text-[11px] text-secondary mt-1 block">{fileNotice}</span>}
                </div>
                {/*  Submit Buttons  */}
                <div className="flex flex-col sm:flex-row items-center gap-space-sm pt-space-xs">
                  <button className="w-full sm:flex-1 py-3.5 px-space-md rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md tracking-wider transition-all shadow-sm" type="submit">
                    SUBMIT CADET DOSSIER FOR EVALUATION
                  </button>
                  <button className="w-full sm:w-auto py-3.5 px-space-md rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-label-md text-label-md transition-colors flex items-center justify-center gap-1.5" onClick={openConsultModal} type="button">
                    <span className="material-symbols-outlined text-[18px] text-secondary">videocam</span>
                    <span>1-on-1 Virtual Consultation</span>
                  </button>
                </div>
                <div className="hidden p-space-md bg-secondary-container/40 rounded-lg text-primary text-body-sm" id="formSuccessNotice">
                  <strong className="font-title-lg text-body-md block text-secondary">Dossier Received Successfully!</strong>
                  Your preliminary file has been assigned reference <strong>#IP-2025-CADET-884</strong>. An Admissions Captain will contact you via WhatsApp &amp; Email within 24 operational hours.
                </div>
              </form>
            </div>
          </div>
        </section>
        {/*  Editorial Section: Frequently Asked Questions Accordion  */}
        <section className="w-full px-gutter-mobile lg:px-gutter py-space-xl bg-surface-container-low">
          <div className="max-w-5xl mx-auto flex flex-col gap-space-lg">
            <div className="text-center flex flex-col items-center gap-2">
              <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">Institutional Advisory</span>
              <h2 className="font-headline-md text-headline-md text-primary">Frequently Addressed Tuition Matters</h2>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
                Everything you need to know about fixed pricing covenants, fuel hedging, and DGCA reciprocal certification.
              </p>
            </div>
            <div className="flex flex-col gap-space-sm" id="faq-container">
              {/*  FAQ 1  */}
              <div className="bg-surface-container-lowest rounded-2xl border border-[#d8d4ca] shadow-xs overflow-hidden">
                <button className="w-full p-space-md text-left flex items-center justify-between gap-space-sm hover:bg-surface-container-low/50 transition-colors" onClick={() => toggleFaq(1)} type="button">
                  <span className="font-title-lg text-body-md font-semibold text-primary">Are there any hidden costs (fuel surcharges, landing fees, or checkride retakes)?</span>
                  <span className="material-symbols-outlined text-secondary transition-transform duration-200" id="faq-icon-1">expand_more</span>
                </button>
                <div className="px-space-md pb-space-md hidden font-body-sm text-body-sm text-on-surface-variant" id="faq-answer-1">
                  <p>
                    No. IP Aviation operates strictly under a Fixed Contract Pricing covenant. All landing and parking fees at Laoag International (RPLC) and Mamburao (RPUM), fuel within indexed operating bands, standard CAAP written examinations, initial checkride examiner fees, and complete flight kit essentials are bundled into the quoted program total.
                  </p>
                </div>
              </div>
              {/*  FAQ 2  */}
              <div className="bg-surface-container-lowest rounded-2xl border border-[#d8d4ca] shadow-xs overflow-hidden">
                <button className="w-full p-space-md text-left flex items-center justify-between gap-space-sm hover:bg-surface-container-low/50 transition-colors" onClick={() => toggleFaq(2)} type="button">
                  <span className="font-title-lg text-body-md font-semibold text-primary">How does the DGCA conversion process work once I return to India?</span>
                  <span className="material-symbols-outlined text-secondary transition-transform duration-200" id="faq-icon-2">expand_more</span>
                </button>
                <div className="px-space-md pb-space-md hidden font-body-sm text-body-sm text-on-surface-variant" id="faq-answer-2">
                  <p>
                    Our flight syllabi are calibrated to fulfill India CAR Section 7 Series B Part I criteria: precisely 200 logged hours, comprising 100 hours Pilot-in-Command (PIC), including 300 NM cross-country sorties with two full-stop landings at alternate aerodromes and verified 10 hours instrument flight time. Upon course graduation, our New Delhi liaison office prepares your e-GCA verification dossier and authenticates your CAAP logbook directly with the Philippine Embassy.
                  </p>
                </div>
              </div>
              {/*  FAQ 3  */}
              <div className="bg-surface-container-lowest rounded-2xl border border-[#d8d4ca] shadow-xs overflow-hidden">
                <button className="w-full p-space-md text-left flex items-center justify-between gap-space-sm hover:bg-surface-container-low/50 transition-colors" onClick={() => toggleFaq(3)} type="button">
                  <span className="font-title-lg text-body-md font-semibold text-primary">Can I pay in instalments and what educational financing options exist?</span>
                  <span className="material-symbols-outlined text-secondary transition-transform duration-200" id="faq-icon-3">expand_more</span>
                </button>
                <div className="px-space-md pb-space-md hidden font-body-sm text-body-sm text-on-surface-variant" id="faq-answer-3">
                  <p>
                    Yes. All professional tracks are structured on an escrowed 3-Stage Milestone Payment Schedule: 50% upon enrolment and ground school inception, 25% following your first solo and cross-country navigation phase, and the final 25% upon commencement of Multi-Engine / Instrument checkride preparations. We issue formalized bonafide student cost breakdown certificates enabling education loans via major national and private banks (including SBI, Axis Bank, HDFC Credila, and BDO).
                  </p>
                </div>
              </div>
              {/*  FAQ 4  */}
              <div className="bg-surface-container-lowest rounded-2xl border border-[#d8d4ca] shadow-xs overflow-hidden">
                <button className="w-full p-space-md text-left flex items-center justify-between gap-space-sm hover:bg-surface-container-low/50 transition-colors" onClick={() => toggleFaq(4)} type="button">
                  <span className="font-title-lg text-body-md font-semibold text-primary">What happens if weather conditions delay my flight training schedule?</span>
                  <span className="material-symbols-outlined text-secondary transition-transform duration-200" id="faq-icon-4">expand_more</span>
                </button>
                <div className="px-space-md pb-space-md hidden font-body-sm text-body-sm text-on-surface-variant" id="faq-answer-4">
                  <p>
                    Our unique dual-base operational model in Laoag (Northern Luzon) and Mamburao (Mindoro Island) delivers over 320 flyable days per calendar year. When seasonal tropical weather systems impact one regional corridor, fleet dispatches and cadet squadrons shift across the mountain range to the leeward operational base, preventing stalled flight hours.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/*  Interactive JavaScript for Live Calculator, Currency, & Modals  */}

      </div>
    </div>
  );
}
