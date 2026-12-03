"use client";

import React from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";

const PILLARS = [
  {
    icon: "workspace_premium",
    title: "Proven Track Record",
    desc: "Our leadership has successfully trained and produced more than 2,000 graduates advancing in aviation careers in the Philippines and internationally.",
  },
  {
    icon: "groups",
    title: "Dedicated Aviation Team",
    desc: "Learn from experienced flight instructors and captains who bring strong industry knowledge, practical flying hours, and a student-first approach.",
  },
  {
    icon: "flight_takeoff",
    title: "Ideal Dual-Base Locations",
    desc: "Train at Laoag International Airport (RPLI) for ATC & international procedures, paired with coastal Mamburao Airport for uncongested circuit & visual flying.",
  },
  {
    icon: "airplanemode_active",
    title: "Growing Fleet & Simulators",
    desc: "Cessna 152, Cessna 172, Piper PA-23 Aztec twin-engine aircraft, plus FAA-approved Redbird and ATR / Airbus A320 fixed-base simulators.",
  },
  {
    icon: "public",
    title: "Multicultural Environment",
    desc: "Accessible training programmes welcoming students from India, Vietnam, the Middle East, and worldwide with dedicated student support.",
  },
  {
    icon: "verified_user",
    title: "Safety & Discipline",
    desc: "A training culture built on safety, professionalism, responsibility, and disciplined aviation standards from day one.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full bg-[#f7f4ed] text-[#090909]">
      {/* ==========================================
          01. DARK NAVY HERO HEADER
          ========================================== */}
      <section className="w-full bg-[#090e1a] text-[#fffaf3] py-14 sm:py-20 border-b border-[#020e25]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-[#e4a83b]/40 text-[11px] font-bold uppercase tracking-widest text-[#e4a83b] mb-5">
            <span className="w-2 h-2 rounded-full bg-[#e4a83b] animate-pulse"></span>
            About IP Aviation Solutions Inc.
          </span>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-white mb-4">
                Excellence. Quality.{" "}
                <span className="font-headline-lg italic font-normal text-[#e4a83b]">
                  Safety.
                </span>
              </h1>
              <p className="text-sm sm:text-base text-[#dcdad1] leading-relaxed max-w-2xl">
                IP Aviation Solutions Inc. is a trusted pilot training academy in the Philippines, combining quality ground instruction with practical flight training across 3 runway bases: Laoag (RPLI), Mamburao, and Subic Bay.
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 gap-3">
              <div className="p-4 rounded-xl bg-[#151b2b] border border-white/15">
                <div className="text-2xl font-bold text-[#e4a83b]">2,000+</div>
                <div className="text-xs text-[#a5aab8] mt-0.5">Graduates Trained</div>
              </div>
              <div className="p-4 rounded-xl bg-[#151b2b] border border-white/15">
                <div className="text-2xl font-bold text-white">9–12 Mos</div>
                <div className="text-xs text-[#a5aab8] mt-0.5">CPL Course Duration</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          02. OUR HISTORY, VISION & MISSION
          ========================================== */}
      <section className="w-full py-14 sm:py-20 bg-[#f7f4ed] border-b border-[#d8d4ca]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#b98222] block">
                Our History &amp; Purpose
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#020e25]">
                A Legacy of{" "}
                <span className="font-headline-lg italic font-normal text-[#b98222]">
                  Aviation Excellence.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#62615d] leading-relaxed">
                Located near the ocean-view runway of Mamburao Airport and Laoag International Airport (RPLI), Philippines, IP Aviation Solutions Inc. offers an ideal environment for aspiring pilots to pursue their dream of flying.
              </p>
              <p className="text-sm sm:text-base text-[#62615d] leading-relaxed">
                Over the years, our academy has remained committed to preparing students to become safe, skilled, and professional aviators. We welcome students from India and other countries, offering a supportive, multicultural learning environment with CAAP accreditation and DGCA India compliance.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <span className="px-3.5 py-1.5 rounded-full bg-[#090e1a] text-[#e4a83b] text-xs font-bold">
                  CAAP Accredited
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-[#eee8dd] border border-[#d8d4ca] text-[#020e25] text-xs font-bold">
                  DGCA India Compliant
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="p-6 rounded-2xl bg-[#090e1a] text-white border border-[#020e25] shadow-[4px_5px_0_#020e25]">
                <span className="text-[#e4a83b] text-xs font-bold uppercase tracking-widest block mb-2">
                  Our Vision
                </span>
                <h3 className="text-xl font-bold mb-2">Shaping the Future of Aviation</h3>
                <p className="text-xs sm:text-sm text-[#a5aab8] leading-relaxed">
                  To become a trusted global destination for quality pilot training, developing skilled, confident, and safety-conscious pilots ready to pursue careers in aviation.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#fbe2c4] text-[#020e25] border border-[#020e25] shadow-[4px_5px_0_#020e25]">
                <span className="text-[#795f20] text-xs font-bold uppercase tracking-widest block mb-2">
                  Our Mission
                </span>
                <h3 className="text-xl font-bold mb-2">Turning Aviation Dreams into Reality</h3>
                <p className="text-xs sm:text-sm text-[#4a3a28] leading-relaxed">
                  To deliver quality ground and flight training through practical experience, professional guidance, and personalized student support.
                </p>
              </div>

              <div className="sm:col-span-2 p-6 rounded-2xl bg-[#fffaf3] border border-[#d8d4ca]">
                <span className="text-[#b98222] text-xs font-bold uppercase tracking-widest block mb-1.5">
                  India Office &amp; DGCA Conversion Support
                </span>
                <h3 className="text-lg font-bold text-[#020e25] mb-1.5">
                  &ldquo;We are with you in India.&rdquo;
                </h3>
                <p className="text-xs sm:text-sm text-[#62615d] leading-relaxed">
                  Admissions and documentation are handled smoothly via our Indian partner with zero extra international exchange fees. After CPL completion, we also assist you back in India with DGCA licence conversion and checkride support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          03. WHY CHOOSE IP AVIATION?
          ========================================== */}
      <section className="w-full py-14 sm:py-20 bg-[#fffaf3] border-b border-[#d8d4ca]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#b98222] block mb-2">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#020e25]">
              Built for{" "}
              <span className="font-headline-lg italic font-normal text-[#b98222]">
                confident pilots.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PILLARS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 60}>
                <div className="p-6 rounded-2xl bg-[#f7f4ed] border border-[#d8d4ca] tactile-card h-full flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#090e1a] text-[#e4a83b] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#020e25]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#62615d] leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          04. LEADERSHIP TEAM (3 IN ONE ROW)
          ========================================== */}
      <section className="w-full py-14 sm:py-16 bg-[#f7f4ed] border-b border-[#d8d4ca]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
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

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="group rounded-2xl bg-[#090e1a] text-white border border-[#020e25] shadow-[4px_5px_0_#020e25] overflow-hidden flex flex-col justify-between">
              <div>
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src="/images/capt-sushant.png"
                    alt="Capt. Sushant Sonuley"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090e1a] via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#e4a83b] text-[#020e25] text-[10px] font-bold uppercase tracking-wider">
                    India • Co-Founder
                  </span>
                </div>
                <div className="px-4 pt-2 pb-3">
                  <h3 className="text-lg font-bold text-white">Capt. Sushant Sonuley</h3>
                  <p className="text-[11px] text-[#a5aab8] mb-2">Strategic Partner · IP Aviation</p>
                  <p className="text-xs text-[#dcdad1] leading-relaxed">
                    <span className="text-[#e4a83b] font-semibold">Focus:</span> Enrollment · International Relations · Students Welfare · DGCA Conversion
                  </p>
                </div>
              </div>
              <div className="px-4 py-3 bg-[#151b2b]/80 border-t border-white/10 text-[11px] text-[#dcdad1] flex flex-col gap-1">
                <span>✉ captsushant@hotmail.com</span>
                <span>✆ +91 996 093 6007</span>
              </div>
            </div>

            <div className="group rounded-2xl bg-[#090e1a] text-white border border-[#020e25] shadow-[4px_5px_0_#020e25] overflow-hidden flex flex-col justify-between">
              <div>
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src="/images/capt-john.jpg"
                    alt="Capt. John Marie Lumdang"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090e1a] via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#fbe2c4] text-[#020e25] text-[10px] font-bold uppercase tracking-wider">
                    Philippines • CEO
                  </span>
                </div>
                <div className="px-4 pt-2 pb-3">
                  <h3 className="text-lg font-bold text-white">Capt. John Marie Lumdang</h3>
                  <p className="text-[11px] text-[#a5aab8] mb-2">Chief Executive Officer · IP Aviation</p>
                  <p className="text-xs text-[#dcdad1] leading-relaxed">
                    <span className="text-[#e4a83b] font-semibold">Focus:</span> Safety · Training Quality · Workforce Development · Sustainable Growth
                  </p>
                </div>
              </div>
              <div className="px-4 py-3 bg-[#151b2b]/80 border-t border-white/10 text-[11px] text-[#dcdad1] flex flex-col gap-1">
                <span>✉ jmlumdang@gmail.com</span>
                <span>✆ +63 916 392 0816</span>
              </div>
            </div>

            <div className="group rounded-2xl bg-[#090e1a] text-white border border-[#020e25] shadow-[4px_5px_0_#020e25] overflow-hidden flex flex-col justify-between">
              <div>
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src="/images/leaders-team.jpg"
                    alt="Core Leaders Team"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090e1a] via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-[#020e25] text-[10px] font-bold uppercase tracking-wider">
                    Core Leaders Team
                  </span>
                </div>
                <div className="px-4 pt-2 pb-3">
                  <h3 className="text-lg font-bold text-white">Flight Mentors &amp; Operations</h3>
                  <p className="text-[11px] text-[#a5aab8] mb-2">
                    Atty. Jay · Capt. John Lumdang · Capt. Dennis Baltazar · Capt. Eirel Red
                  </p>
                  <p className="text-xs text-[#dcdad1] leading-relaxed">
                    <span className="text-[#e4a83b] font-semibold">Focus:</span> Experienced Pilots · Dedicated Mentors · Student-First Training
                  </p>
                </div>
              </div>
              <div className="px-4 py-3 bg-[#151b2b]/80 border-t border-white/10 flex items-center justify-between text-[11px]">
                <span className="text-[#a5aab8]">Laoag &amp; Mamburao</span>
                <Link href="/campus-life" className="text-[#e4a83b] font-bold hover:text-white">
                  View Gallery →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          05. WARM PEACH CLOSING CTA
          ========================================== */}
      <section className="w-full py-16 sm:py-20 bg-[#fbe2c4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#020e25] mb-3">
            Ready to start your{" "}
            <span className="font-headline-lg italic font-normal text-[#795f20]">
              aviation journey?
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#4a3a28] max-w-xl mb-7">
            Explore our transparent CPL + IR fee packages or speak directly with our admissions team in India and the Philippines.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link
              href="/admissions"
              className="inline-flex items-center justify-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#e4a83b] text-[#020e25] text-sm font-bold tracking-wide border border-[#020e25] shadow-[4px_5px_0_#020e25] hover:-translate-y-0.5 transition-all group"
            >
              <span>Fees &amp; Admissions</span>
              <span className="w-8 h-8 rounded-full bg-[#020e25] text-white flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                <span className="material-symbols-outlined text-[16px]">north_east</span>
              </span>
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-full bg-[#fffaf3] text-[#020e25] border border-[#020e25] text-sm font-bold hover:bg-[#020e25] hover:text-white transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
