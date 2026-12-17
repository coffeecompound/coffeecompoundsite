"use client";

import { useEffect } from "react";

/**
 * Menu drop-down behavior. Renders nothing.
 * - Opening a section (opening one closes the others) scrolls so the section's first item starts just under the
 *   header, instead of leaving the reader partway down after the closed section above shrinks.
 * - Links to /menu/#section or an item anchor (/menu/#chai-chiller) open the right section and scroll to the target,
 *   on page load and on in-page link clicks.
 */
export default function MenuAccordion() {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLDetailsElement>('details[name="menu-section"]'));
    let fromLink: HTMLDetailsElement | null = null;

    // The toggle event fires after the section has opened and the page has re-flowed, so scroll right away.
    const scrollTo = (el: Element) => el.scrollIntoView({ block: "start" });

    const onToggle = (e: Event) => {
      const details = e.currentTarget as HTMLDetailsElement;
      if (!details.open) return;
      if (fromLink === details) {
        fromLink = null;
        return;
      }
      // First item of the section; fall back to the row itself.
      scrollTo(details.querySelector("li[id]") ?? details);
    };
    sections.forEach((d) => d.addEventListener("toggle", onToggle));

    const openFromHash = () => {
      const id = decodeURIComponent(location.hash.replace(/^#/, ""));
      if (!id) return;
      const target = document.getElementById(id);
      const details = target?.closest("details");
      if (!target || !details) return;
      if (!details.open) {
        fromLink = details;
        details.open = true;
      }
      scrollTo(target === details ? (details.querySelector("li[id]") ?? details) : target);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);

    return () => {
      sections.forEach((d) => d.removeEventListener("toggle", onToggle));
      window.removeEventListener("hashchange", openFromHash);
    };
  }, []);
  return null;
}
