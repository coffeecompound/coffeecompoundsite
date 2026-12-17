"use client";

import { useEffect } from "react";

/**
 * Links to /menu/#section or an item (/menu/#chai-chiller): scroll the page to it and, for an item inside a
 * side-scrolling row, slide the row so the card is in view. Runs on load and on in-page link clicks. Renders nothing.
 */
export default function MenuHash() {
  useEffect(() => {
    const go = () => {
      const id = decodeURIComponent(location.hash.replace(/^#/, ""));
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      const rail = target.closest(".cc-rail");
      if (rail instanceof HTMLElement) {
        // Slide the row horizontally without moving the page, then bring the row's section into view.
        rail.scrollTo({ left: target.offsetLeft - rail.offsetLeft - 16, behavior: "auto" });
        (target.closest("section") ?? target).scrollIntoView({ block: "start" });
      } else {
        target.scrollIntoView({ block: "start" });
      }
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, []);
  return null;
}
