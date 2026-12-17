"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "./ui";

/**
 * Side-scrolling product row. Swipe or scroll it sideways; on larger screens, arrow buttons move it about one screen
 * of cards at a time. The cards (passed as <li> children) snap into place. Works without JavaScript too: the row
 * still scrolls, only the arrows need it.
 */
export default function MenuRailScroller({ label, center, children }: { label: string; center?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      setAtStart(el.scrollLeft <= 4);
      setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const move = (dir: 1 | -1) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  const BTN =
    "cc-press absolute top-[38%] -translate-y-1/2 z-10 hidden sm:flex w-11 h-11 rounded-full bg-surface-container-lowest/95 text-secondary shadow-md border border-outline-variant/60 items-center justify-center hover:bg-secondary hover:text-white disabled:opacity-0 disabled:pointer-events-none transition-opacity";

  return (
    <div className="relative mt-space-md">
      <button type="button" className={`${BTN} left-2`} onClick={() => move(-1)} disabled={atStart} aria-label={`Scroll ${label} back`}>
        <Icon name="arrow_forward" className="text-xl rotate-180" />
      </button>
      <ul
        ref={ref}
        aria-label={`${label} items`}
        className={`cc-rail flex gap-space-md overflow-x-auto ${center ? "sm:justify-center" : ""} snap-x snap-mandatory scroll-px-space-md sm:scroll-px-space-lg px-space-md sm:px-space-lg pb-space-sm`}
      >
        {children}
      </ul>
      <button type="button" className={`${BTN} right-2`} onClick={() => move(1)} disabled={atEnd} aria-label={`Scroll ${label} forward`}>
        <Icon name="arrow_forward" className="text-xl" />
      </button>
    </div>
  );
}
