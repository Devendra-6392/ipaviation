"use client";

import React, { useState, useRef } from "react";

export default function ComparisonSlider() {
  const [position, setPosition] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(88, Math.max(12, pct)));
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = () => {
    isDragging.current = false;
  };

  return (
    <div className="w-full">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        className="relative w-full min-h-[360px] sm:min-h-[340px] rounded-3xl border border-[#020e25] shadow-[6px_8px_0_#020e25] overflow-hidden select-none touch-none cursor-ew-resize bg-[#fbe2c4]"
      >
        {/* RIGHT LAYER (Full Width Underneath): IP AVIATION PHILIPPINES */}
        <div className="absolute inset-0 bg-[#fbe2c4] p-6 sm:p-10 flex flex-col justify-between items-end text-right">
          <div className="max-w-xs sm:max-w-sm ml-auto">
            <span className="inline-block px-3 py-1 rounded-full bg-[#020e25] text-[#e4a83b] text-[10px] font-bold uppercase tracking-widest mb-3">
              IP Aviation • Philippines
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#020e25] tracking-tight mb-2">
              9–12 Months CPL
            </h3>
            <p className="text-xs sm:text-sm text-[#4a3a28] leading-relaxed">
              Structured small batches, 3 runway bases (Laoag · Mamburao · Subic Bay), and favourable flying weather.
            </p>
          </div>

          <div className="flex flex-col gap-2 items-end w-full max-w-xs ml-auto">
            <div className="px-3.5 py-2 rounded-xl bg-white/90 border border-[#020e25]/15 text-xs font-bold text-[#020e25] flex items-center gap-2 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
              <span>300+ Clear Flying Days</span>
            </div>
            <div className="px-3.5 py-2 rounded-xl bg-white/90 border border-[#020e25]/15 text-xs font-bold text-[#020e25] flex items-center gap-2 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
              <span>Hotel/Resort Rooms &amp; Meals Included</span>
            </div>
            <div className="px-3.5 py-2 rounded-xl bg-white/90 border border-[#020e25]/15 text-xs font-bold text-[#020e25] flex items-center gap-2 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
              <span>DGCA Conversion Support in India</span>
            </div>
          </div>
        </div>

        {/* LEFT LAYER (Clipped by slider position): TYPICAL WAITING-LIST ROUTE */}
        <div
          className="absolute inset-0 bg-[#e4e2f5] p-6 sm:p-10 flex flex-col justify-between items-start text-left"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <div className="max-w-xs sm:max-w-sm">
            <span className="inline-block px-3 py-1 rounded-full bg-white/90 text-[#020e25] text-[10px] font-bold uppercase tracking-widest border border-[#020e25]/15 mb-3">
              Conventional Congestion
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#020e25] tracking-tight mb-2">
              18–24+ Months
            </h3>
            <p className="text-xs sm:text-sm text-[#3c3b46] leading-relaxed">
              High demand creates waiting lists, aircraft serviceability delays, and unpredictable schedules.
            </p>
          </div>

          <div className="flex flex-col gap-2 items-start w-full max-w-xs">
            <div className="px-3.5 py-2 rounded-xl bg-white/70 border border-[#020e25]/15 text-xs font-semibold text-[#3c3b46] -rotate-1">
              ⏳ Waiting list delays (&gt;2 yrs)
            </div>
            <div className="px-3.5 py-2 rounded-xl bg-white/70 border border-[#020e25]/15 text-xs font-semibold text-[#3c3b46] rotate-1">
              🌧️ Seasonal weather interruptions
            </div>
            <div className="px-3.5 py-2 rounded-xl bg-white/70 border border-[#020e25]/15 text-xs font-semibold text-[#3c3b46]">
              🏠 Separate housing &amp; commute
            </div>
          </div>
        </div>

        {/* DRAGGABLE VERTICAL DIVIDER & HANDLE */}
        <div
          className="absolute top-0 bottom-0 w-[3px] bg-[#020e25] z-20 pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#e4a83b] border-2 border-[#020e25] shadow-[3px_4px_0_#020e25] flex items-center justify-center text-[#020e25] font-bold text-xs">
            ⇄
          </div>
        </div>
      </div>

      {/* Helper prompt & quick preset buttons for keyboard/tap */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#62615d]">
        <span className="font-medium flex items-center gap-1.5">
          <span className="material-symbols-outlined text-[16px] text-[#b98222]">swipe</span>
          Drag the handle left or right to compare training timelines
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPosition(82)}
            className="px-3 py-1 rounded-full bg-white border border-[#d8d4ca] text-[11px] font-bold text-[#020e25] hover:bg-[#eee8dd] cursor-pointer"
          >
            See Conventional
          </button>
          <button
            type="button"
            onClick={() => setPosition(18)}
            className="px-3 py-1 rounded-full bg-[#020e25] text-white text-[11px] font-bold hover:bg-[#17243b] cursor-pointer"
          >
            See IP Aviation
          </button>
        </div>
      </div>
    </div>
  );
}
