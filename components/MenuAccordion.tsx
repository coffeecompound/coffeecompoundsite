"use client";

import { useEffect } from "react";

/**
 * Opens the menu section that holds a linked anchor (e.g. /menu/#chai-chiller or /menu/#food-pastries), on page load
 * and when an in-page link is followed. Renders nothing. Browsers that already auto-open <details> for fragment links
 * do the same thing; this covers the rest.
 */
export default function MenuAccordion() {
  useEffect(() => {
    const open = (hash: string) => {
      const id = decodeURIComponent(hash.replace(/^#/, ""));
      if (!id) return;
      const target = document.getElementById(id);
      const details = target?.closest("details");
      if (!target || !details) return;
      if (!details.open) details.open = true;
      requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
    };
    open(location.hash);
    const onHash = () => open(location.hash);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return null;
}
