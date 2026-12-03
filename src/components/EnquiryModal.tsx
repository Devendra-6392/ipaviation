"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import EnquiryForm from "@/components/EnquiryForm";

export const OPEN_ENQUIRY_EVENT = "ipaviation:open-enquiry";

export function openEnquiryModal() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_ENQUIRY_EVENT));
  }
}

export default function EnquiryModal() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const closeModal = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };

    window.addEventListener(OPEN_ENQUIRY_EVENT, handleOpen);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener(OPEN_ENQUIRY_EVENT, handleOpen);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Automatically open popup 7 seconds after initial load or any page change
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 7000);

    return () => clearTimeout(timer);
  }, [pathname]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[90] bg-[#090e1a]/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
      onClick={closeModal}
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
    >
      <div
        className="relative w-full max-w-lg bg-[#f7f4ed] rounded-3xl border border-[#020e25] shadow-[6px_8px_0_#020e25] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Dark Navy Modal Header */}
        <div className="bg-[#090e1a] text-white px-6 py-4 flex items-center justify-between border-b border-[#020e25]">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#e4a83b] block">
              Quick Admission Enquiry
            </span>
            <h2 id="enquiry-modal-title" className="text-lg sm:text-xl font-bold tracking-tight">
              Start Your{" "}
              <span className="font-headline-lg italic font-normal text-[#e4a83b]">
                Pilot Journey
              </span>
            </h2>
          </div>
          <button
            type="button"
            onClick={closeModal}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#e4a83b] hover:text-[#020e25] text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close Enquiry Popup"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {/* Simplified 6-Field Form Body */}
        <div className="p-5 sm:p-6">
          <p className="text-xs text-[#62615d] mb-4">
            Share 6 quick details below — our India &amp; Philippines admissions team will call you back with fee details and batch dates.
          </p>

          <EnquiryForm compact />

          <div className="mt-4 pt-3 border-t border-[#d8d4ca] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#62615d]">
            <span>Hotline: <strong className="text-[#020e25]">+1 800-FLY-HIGH</strong></span>
            <span>India: <strong className="text-[#020e25]">+91 996 093 6007</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}
