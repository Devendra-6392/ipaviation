import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-low mt-space-xl pt-space-xl pb-space-lg shadow-[0_-1px_12px_rgba(23,36,59,0.02)] border-t border-surface-container">
      <div className="max-w-7xl mx-auto px-gutter-mobile lg:px-gutter">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter mb-space-xl">
          {/* Brand Info */}
          <div className="lg:col-span-4 flex flex-col gap-space-md">
            <div className="flex items-center gap-space-sm">
              <img
                alt="IP Aviation Solutions Logo"
                className="h-8 w-auto object-contain"
                src="https://lh3.googleusercontent.com/aida/ALJJyrABR1bpNhbST3BbWlBcOu8SIYesvxjOC_hFmfHR9nOgnqW0Gj18CWhqxpZTz2WjDtwHwcqqUNXczEw4h10uMWZK8zPjs5xXiLYwu59x50F76P8D--HpkfD1yts5hdCnybM-TELUPDn9mJBhZfiJQK6sQu5WM2SuBh_ylNIHjHVT6TsD_5wRJjY3yqsLHVWIP-oKtiIPrQIZDh87VS-859GuxrTLHH_S1spRpnNZ6kQZ"
              />
              <span className="font-title-md text-title-md tracking-tight text-primary font-semibold">
                IP AVIATION SOLUTIONS
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm">
              Premier aviation training academy developing elite flight officers for international air carriers. Precision Swiss instructional philosophy paired with world-class tropical flight environments.
            </p>
            <div className="flex flex-wrap gap-space-xs mt-space-xs">
              <span className="px-space-sm py-1 rounded bg-surface-container text-secondary font-label-caps text-label-caps">
                CAAP ATO #120-21
              </span>
              <span className="px-space-sm py-1 rounded bg-surface-container text-secondary font-label-caps text-label-caps">
                ICAO Standards
              </span>
              <span className="px-space-sm py-1 rounded bg-surface-container text-secondary font-label-caps text-label-caps">
                DGCA Aligned
              </span>
            </div>
          </div>

          {/* Operational Bases */}
          <div className="lg:col-span-3 flex flex-col gap-space-sm">
            <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase font-semibold">
              Flight Operational Bases
            </span>
            <div className="flex flex-col gap-space-xs">
              <span className="font-title-md text-body-md text-on-surface font-medium">
                Laoag International (RPLC)
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                Ilocos Norte, Northern Flight Operations Center
              </span>
            </div>
            <div className="flex flex-col gap-space-xs mt-space-xs">
              <span className="font-title-md text-body-md text-on-surface font-medium">
                Mamburao Airport (RPUM)
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                Occidental Mindoro, Primary Flight Base
              </span>
            </div>
            <div className="flex flex-col gap-space-xs mt-space-xs">
              <span className="font-title-md text-body-md text-on-surface font-medium">
                International Liaison Office
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                New Delhi, India Admissions & DGCA Advisory
              </span>
            </div>
          </div>

          {/* Curricula Links */}
          <div className="lg:col-span-2 flex flex-col gap-space-sm">
            <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase font-semibold">
              Curricula
            </span>
            <div className="flex flex-col gap-space-xs">
              <Link
                className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
                href="/#programmes"
              >
                Private Pilot License (PPL)
              </Link>
              <Link
                className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
                href="/#programmes"
              >
                Commercial Pilot (CPL)
              </Link>
              <Link
                className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
                href="/#programmes"
              >
                Instrument Rating (IR)
              </Link>
              <Link
                className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
                href="/#programmes"
              >
                Multi-Engine Rating (MER)
              </Link>
              <Link
                className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
                href="/admissions"
              >
                India DGCA Conversion
              </Link>
              <Link
                className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
                href="/routes"
              >
                Archipelago Airspace Map
              </Link>
            </div>
          </div>

          {/* Admissions Direct Line */}
          <div className="lg:col-span-3 flex flex-col gap-space-sm">
            <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase font-semibold">
              Admissions & Direct Line
            </span>
            <div className="flex flex-col gap-space-xs">
              <span className="font-title-md text-body-md text-on-surface font-medium">
                +63 (2) 8800 2345
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                admissions@ipaviation.com
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                Mon - Fri: 08:00 - 18:00 PHT
              </span>
            </div>
            <div className="mt-space-sm">
              <Link
                className="inline-flex items-center justify-center px-space-md py-space-sm rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-primary font-label-md text-label-md transition-colors"
                href="/admissions"
              >
                Candidate Portal Access
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Copyright and Legals */}
        <div className="pt-space-lg border-t border-surface-container flex flex-col md:flex-row items-center justify-between gap-space-md">
          <p className="font-body-sm text-body-sm text-on-surface-variant text-center md:text-left">
            © 2025–2026 IP Aviation Solutions Inc. All rights reserved. Registered Civil Aviation Training Organization.
          </p>
          <div className="flex items-center gap-space-md">
            <Link
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
              href="/#contact"
            >
              Compliance & Privacy
            </Link>
            <span className="text-outline-variant">•</span>
            <Link
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
              href="/#contact"
            >
              Aviation Terms
            </Link>
            <span className="text-outline-variant">•</span>
            <Link
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
              href="/#contact"
            >
              Safety Management System
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
