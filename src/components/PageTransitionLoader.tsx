"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export default function PageTransitionLoader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevPathRef = useRef(pathname);

  useEffect(() => {
    const clearHideTimer = () => {
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }
    };

    const startTransition = () => {
      clearHideTimer();
      setVisible(true);
      hideTimerRef.current = setTimeout(() => {
        setVisible(false);
      }, 1500);
    };

    const handleClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || anchor.target === "_blank") return;

      try {
        const nextUrl = new URL(anchor.href, window.location.href);
        if (nextUrl.origin !== window.location.origin) return;
        if (nextUrl.pathname === window.location.pathname) return;
        startTransition();
      } catch {
        // Ignore malformed URLs
      }
    };

    const handlePopState = () => {
      startTransition();
    };

    document.addEventListener("click", handleClick, true);
    window.addEventListener("popstate", handlePopState);

    return () => {
      document.removeEventListener("click", handleClick, true);
      window.removeEventListener("popstate", handlePopState);
      clearHideTimer();
    };
  }, []);

  useEffect(() => {
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    const finishTimer = setTimeout(() => {
      setVisible(false);
    }, 420);

    return () => clearTimeout(finishTimer);
  }, [pathname]);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-[#090e1a]/90 backdrop-blur-md flex items-center justify-center px-6 animate-fadeIn pointer-events-auto"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="w-full max-w-xs flex flex-col items-center text-center">
        {/* Flight Track + Animated Airplane */}
        <div className="relative w-full h-14 flex items-center">
          {/* Dotted Sky Track */}
          <div className="w-full border-t-2 border-dashed border-white/25 relative">
            <div className="absolute -top-[2px] left-0 h-[3px] bg-[#e4a83b] rounded-full animate-runway-fill" />
          </div>

          {/* Flying Airplane */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 animate-plane-takeoff drop-shadow-[0_4px_12px_rgba(228,168,59,0.55)]">
            <svg
              width="38"
              height="38"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-[#e4a83b]"
            >
              <path
                d="M21 16V14L13 9V3.5C13 2.67 12.33 2 11.5 2C10.67 2 10 2.67 10 3.5V9L2 14V16L10 13.5V19L8 20.5V22L11.5 21L15 22V20.5L13 19V13.5L21 16Z"
                fill="currentColor"
                transform="rotate(90 12 12)"
              />
            </svg>
          </div>
        </div>

        <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#e4a83b] mt-2">
          IP Aviation
        </span>
        <span className="text-xs text-[#dcdad1] mt-1 font-medium">
          Cleared for takeoff...
        </span>
      </div>
    </div>
  );
}
