import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#090e1a] text-[#dcdad1] border-t border-[#020e25] relative overflow-hidden">
      {/* Subtle luxury glow effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-secondary/5 blur-3xl pointer-events-none rounded-full"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-10 sm:pb-12 relative z-10">
        {/* Top Feature Banner */}
        <div className="bg-gradient-to-r from-[#0d182e] via-[#111f3b] to-[#0d182e] border border-secondary/25 rounded-2xl p-6 sm:p-8 mb-12 sm:mb-16 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex flex-col text-center md:text-left">
            <span className="text-secondary text-xs uppercase tracking-widest font-bold mb-1">
              Admissions Open • 2025–2026 Cohorts
            </span>
            <h3 className="font-headline-md text-2xl lg:text-3xl text-white font-normal">
              Ready to take command of the sky?
            </h3>
            <p className="text-sm text-[#a5aab8] mt-1 max-w-xl">
              Accelerate your journey from zero hours to airline commercial pilot with dual-base coastal training in the Philippines.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto shrink-0">
            <Link
              href="/admissions"
              className="px-6 py-3 rounded-full bg-secondary hover:bg-secondary/90 text-white text-xs font-bold uppercase tracking-wider text-center transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              Calculate Tuition
            </Link>
            <Link
              href="/campus-life"
              className="px-5 py-3 rounded-full bg-white/5 hover:bg-white/10 text-white text-xs font-semibold tracking-wider text-center transition-all duration-300 border border-white/10"
            >
              Explore Campus
            </Link>
          </div>
        </div>

        {/* 4 Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3">
              <img
                alt="IP Aviation Logo"
                className="h-8 w-auto object-contain brightness-110"
                src="https://lh3.googleusercontent.com/aida/ALJJyrABR1bpNhbST3BbWlBcOu8SIYesvxjOC_hFmfHR9nOgnqW0Gj18CWhqxpZTz2WjDtwHwcqqUNXczEw4h10uMWZK8zPjs5xXiLYwu59x50F76P8D--HpkfD1yts5hdCnybM-TELUPDn9mJBhZfiJQK6sQu5WM2SuBh_ylNIHjHVT6TsD_5wRJjY3yqsLHVWIP-oKtiIPrQIZDh87VS-859GuxrTLHH_S1spRpnNZ6kQZ"
              />
              <div className="flex flex-col">
                <span className="font-headline-sm text-lg font-bold text-white tracking-wider leading-tight">
                  IP AVIATION SOLUTIONS INC.
                </span>
                <span className="text-[10px] text-secondary font-semibold tracking-widest uppercase">
                  Excellence. Quality. Safety.
                </span>
              </div>
            </Link>
            <p className="text-sm text-[#9aa0b0] leading-relaxed">
              Trusted pilot training academy in the Philippines. 2,000+ graduates trained under experienced leadership with 3 runway bases: Laoag (RPLI), Mamburao, and Subic Bay.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="px-3 py-1 rounded-full bg-white/5 text-secondary text-[11px] font-semibold tracking-wide border border-secondary/20">
                CAAP Accredited
              </span>
              <span className="px-3 py-1 rounded-full bg-white/5 text-secondary text-[11px] font-semibold tracking-wide border border-secondary/20">
                DGCA Compliant
              </span>
              <span className="px-3 py-1 rounded-full bg-white/5 text-secondary text-[11px] font-semibold tracking-wide border border-secondary/20">
                9–12 Months CPL
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <span className="text-white text-xs uppercase tracking-widest font-bold">
              Navigation
            </span>
            <div className="flex flex-col gap-2 text-sm text-[#9aa0b0]">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <Link href="/#programmes" className="hover:text-white transition-colors">
                Programmes
              </Link>
              <Link href="/#fleet" className="hover:text-white transition-colors">
                Fleet & Glass Cockpits
              </Link>
              <Link href="/campus-life" className="hover:text-white transition-colors">
                Campus & Housing
              </Link>
              <Link href="/routes" className="hover:text-white transition-colors">
                Flight Routes & Airspace
              </Link>
              <Link href="/admissions" className="hover:text-white transition-colors">
                Tuition Estimator
              </Link>
            </div>
          </div>

          {/* Aerodromes & Bases */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <span className="text-white text-xs uppercase tracking-widest font-bold">
              Headquarters &amp; Bases
            </span>
            <div className="flex flex-col gap-3 text-sm">
              <div className="flex flex-col">
                <span className="text-white font-medium">Laoag HQ (RPLI)</span>
                <span className="text-xs text-[#8c92a4]">KG Kirk Aeronautics Hangar, Laoag Int&apos;l Airport, Laoag City</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-medium">Mamburao Operations</span>
                <span className="text-xs text-[#8c92a4]">Mamburao Airport, Occidental Mindoro, Philippines</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-medium">Administration &amp; Mailing</span>
                <span className="text-xs text-[#8c92a4]">130 BBG Bldg. Rd 20, Brgy. Bahay Toro, Quezon City - 1106</span>
              </div>
            </div>
          </div>

          {/* Direct Support */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <span className="text-white text-xs uppercase tracking-widest font-bold">
              Contact Admissions
            </span>
            <div className="flex flex-col gap-2 text-sm text-[#9aa0b0]">
              <div className="flex items-center gap-2 text-white font-medium">
                <span className="material-symbols-outlined text-secondary text-[18px]">
                  call
                </span>
                <span>+1 800-FLY-HIGH</span>
              </div>
              <div className="flex items-center gap-2 text-white font-medium break-all">
                <span className="material-symbols-outlined text-secondary text-[18px] shrink-0">
                  mail
                </span>
                <span>ipaviationsolutions@gmail.com</span>
              </div>
              <p className="text-xs text-[#8c92a4] pt-1">
                India Partner: +91 996 093 6007 • PH CEO: +63 916 392 0816
              </p>
              <div className="pt-2">
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-1.5 text-xs text-secondary hover:text-white font-semibold transition-colors"
                >
                  <span>Open Cadet Evaluation Portal</span>
                  <span className="material-symbols-outlined text-[14px]">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Credits & Status */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7e8597]">
          <p>© 2025–2026 IP Aviation Solutions Inc. All rights reserved.</p>
          <div className="flex items-center gap-2 bg-white/5 px-3 py-1 rounded-full border border-white/10">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-white text-[11px] font-medium">
              Flight Operations: Nominal • VFR CAVOK
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
