"use client";

import React from "react";
import EnquiryForm from "@/components/EnquiryForm";

const OFFICES = [
  {
    tag: "Headquarters",
    title: "Laoag International Airport (RPLI)",
    detail: "KG Kirk Aeronautics Hangar, Laoag International Airport, Laoag City, Philippines",
    icon: "flight_takeoff",
  },
  {
    tag: "Flight Operations",
    title: "Mamburao Airport",
    detail: "Mamburao Airport, Occidental Mindoro, Philippines",
    icon: "airplanemode_active",
  },
  {
    tag: "Administration & Mailing",
    title: "Quezon City Office",
    detail: "130 BBG Bldg. Road 20, Barangay Bahay Toro, Project 8, Quezon City - 1106, Philippines",
    icon: "apartment",
  },
  {
    tag: "India Strategic Partner",
    title: "Capt. Sushant Sonuley",
    detail: "Admissions, Fee Processing (Zero Exchange Charges) & DGCA Conversion Support · +91 996 093 6007",
    icon: "support_agent",
  },
];

export default function ContactPage() {
  return (
    <div className="flex flex-col w-full bg-[#f7f4ed] text-[#090909]">
      {/* ==========================================
          01. DARK NAVY HERO HEADER
          ========================================== */}
      <section className="w-full bg-[#090e1a] text-[#fffaf3] py-14 sm:py-20 border-b border-[#020e25]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-[#e4a83b]/40 text-[11px] font-bold uppercase tracking-widest text-[#e4a83b] mb-5">
            <span className="w-2 h-2 rounded-full bg-[#e4a83b] animate-pulse"></span>
            Admissions &amp; Support
          </span>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-white mb-4">
                Get in touch with{" "}
                <span className="font-headline-lg italic font-normal text-[#e4a83b]">
                  IP Aviation.
                </span>
              </h1>
              <p className="text-sm sm:text-base text-[#dcdad1] leading-relaxed max-w-2xl">
                Have questions about CPL + IR fees, eligibility, hostel stay, or DGCA conversion? Connect directly with our admissions advisors in India and the Philippines.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-4 rounded-xl bg-[#151b2b] border border-white/15">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#e4a83b] block mb-1">
                  Admissions Hotline
                </span>
                <div className="text-base font-bold text-white">+1 800-FLY-HIGH</div>
                <div className="text-xs text-[#a5aab8] mt-0.5">India: +91 996 093 6007</div>
              </div>
              <div className="p-4 rounded-xl bg-[#151b2b] border border-white/15">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#e4a83b] block mb-1">
                  Admissions Email
                </span>
                <div className="text-xs sm:text-sm font-bold text-white break-all">
                  ipaviationsolutions@gmail.com
                </div>
                <div className="text-xs text-[#a5aab8] mt-0.5">PH CEO: +63 916 392 0816</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          02. SIMPLIFIED ENQUIRY FORM & OFFICES
          ========================================== */}
      <section className="w-full py-14 sm:py-20 bg-[#f7f4ed]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Simplified 6-Field Form */}
            <div className="lg:col-span-7 bg-[#fffaf3] p-6 sm:p-8 lg:p-10 rounded-3xl border border-[#020e25] shadow-[6px_8px_0_#020e25]">
              <span className="text-xs font-bold uppercase tracking-widest text-[#b98222] block mb-1.5">
                Quick Enquiry
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#020e25] mb-2">
                Request a Free{" "}
                <span className="font-headline-lg italic font-normal text-[#b98222]">
                  Callback.
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-[#62615d] mb-6">
                Fill in 6 quick details below and our admissions counselor will reach out with batch dates, fee breakdown, and eligibility guidance.
              </p>

              <EnquiryForm />
            </div>

            {/* Right: Offices & Direct Contacts */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {OFFICES.map((office) => (
                <div
                  key={office.title}
                  className="p-5 rounded-2xl bg-[#fffaf3] border border-[#d8d4ca] tactile-card flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#090e1a] text-[#e4a83b] flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">{office.icon}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#b98222] block">
                      {office.tag}
                    </span>
                    <h3 className="text-base font-bold text-[#020e25] mt-0.5">{office.title}</h3>
                    <p className="text-xs text-[#62615d] leading-relaxed mt-1">{office.detail}</p>
                  </div>
                </div>
              ))}

              <div className="p-5 rounded-2xl bg-[#fbe2c4] border border-[#020e25] text-[#020e25]">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#795f20] block mb-1">
                  Direct Leadership Emails
                </span>
                <div className="text-xs font-semibold space-y-1">
                  <div>India Partner: captsushant@hotmail.com</div>
                  <div>Philippines CEO: jmlumdang@gmail.com</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
