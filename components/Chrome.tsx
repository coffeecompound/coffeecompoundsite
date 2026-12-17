import Link from "next/link";
import { IMG, SITE } from "@/lib/site";
import { upcomingSpecialHours } from "@/lib/seo";
import { EXT, Icon } from "./ui";
import OpenStatus from "./OpenStatus";

const shortDate = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" });

/** Purple top ticker from the design, shown on every page, with a gold holiday-hours strip when any are set. */
export function Ticker() {
  const special = upcomingSpecialHours().slice(0, 2);
  return (
    <>
      {special.length > 0 && (
        <div className="w-full bg-banner-gold text-espresso-dark py-2 px-margin text-center font-label-md text-label-md font-bold">
          <Icon name="schedule" className="text-base align-middle mr-1" />
          Holiday hours: {special.map((h) => `${h.label} (${shortDate(h.date)}): ${h.text}`).join(" • ")}
        </div>
      )}
    <div className="w-full bg-secondary text-surface-container-lowest py-2.5 px-margin overflow-hidden shadow-sm border-b border-secondary-dark">
      <div className="max-w-[1240px] mx-auto flex items-center justify-between gap-space-md font-label-md text-label-md">
        <div className="flex items-center gap-space-sm text-white">
          <Icon name="schedule" className="text-base text-banner-gold" />
          <span>
            <OpenStatus />
            {SITE.hoursShort}
            <Link className="hidden sm:inline hover:underline" href="/drive-thru/">
              {" "}
              • Drive-thru: same hours
            </Link>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-space-md font-label-sm text-label-sm uppercase tracking-widest text-[#F5E7DF]">
          <a className="hover:text-white" href={SITE.mapsUrl} {...EXT}>
            {SITE.street}, {SITE.city}, {SITE.region}
          </a>
          <span className="text-banner-gold">•</span>
          <span className="text-banner-gold font-bold">&quot;{SITE.tagline}&quot;</span>
        </div>
      </div>
    </div>
    </>
  );
}

const SOC =
  "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-lowest text-secondary hover:bg-primary hover:text-white transition-all shadow-sm";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="w-full bg-surface-container-high border-t border-outline-variant/60">
      <div className="max-w-[1240px] mx-auto px-margin lg:px-margin-lg py-space-xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter-lg pb-space-lg">
          <div className="flex flex-col gap-space-sm">
            <div className="flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="The Coffee Compound logo" width={183} height={124} loading="lazy" className="h-10 w-auto object-contain" src={IMG.logo} />
              <span className="font-headline-sm text-headline-sm text-espresso-dark font-bold">The Coffee Compound</span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              An independent, veteran- and woman-owned coffee shop with a drive-thru in downtown Ogden. Fair trade espresso, homemade hot
              chocolate, bagels and muffins, and friendly service.
            </p>
            <ul className="flex flex-wrap gap-x-space-md gap-y-1 font-label-md text-label-md">
              {[
                ["/menu/", "Menu"],
                ["/drive-thru/", "Drive-Thru"],
                ["/visit/", "Visit & Parking"],
                ["/conference-room/", "Conference Room"],
                ["/blog/", "Local Guides"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link className="text-secondary hover:text-primary" href={href}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-space-xs">
            <span className="font-headline-sm text-headline-sm text-secondary font-bold mb-space-xs">Location &amp; Contact</span>
            <address className="not-italic font-body-sm text-body-sm text-on-surface-variant">
              <a className="hover:text-primary" href={SITE.mapsUrl} {...EXT}>
                {SITE.street}
                <br />
                {SITE.city}, {SITE.region} {SITE.zip}
              </a>
            </address>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
              <a className="hover:text-primary" href={SITE.phoneHref}>
                {SITE.phone}
              </a>
              <br />
              <a className="hover:text-primary break-all" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
            </p>
          </div>
          <div className="flex flex-col gap-space-xs">
            <span className="font-headline-sm text-headline-sm text-secondary font-bold mb-space-xs">Cafe &amp; Drive-Thru Hours</span>
            {SITE.hours.map((h, i) => (
              <p key={h.label} className={`font-body-sm text-body-sm text-on-surface-variant${i ? " mt-space-xs" : ""}`}>
                {h.label}
                <br />
                <span className={`font-label-md text-label-md ${h.open ? "text-espresso-dark" : "text-primary"}`}>{h.text}</span>
              </p>
            ))}
          </div>
          <div className="flex flex-col gap-space-sm">
            <span className="font-headline-sm text-headline-sm text-secondary font-bold">Follow Us</span>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Find us on Facebook, Google and Yelp.</p>
            <ul className="flex flex-wrap gap-2 font-label-md text-label-md">
              {(
                [
                  ["Facebook", SITE.social.facebook, "share", true],
                  ["Google", SITE.googleProfile, "star", true],
                  ["Yelp", SITE.social.yelp, "rate_review", true],
                  // Appears once SITE.instagram is filled in (see OWNER_TODO.md).
                  ...(SITE.instagram ? ([["Instagram", SITE.instagram, "share", true]] as const) : []),
                  ["Email", `mailto:${SITE.email}`, "mail", false],
                  ["Call", SITE.phoneHref, "call", false],
                ] as const
              ).map(([label, href, icon, ext]) => (
                <li key={label}>
                  <a className={SOC} href={href} {...(ext ? EXT : {})}>
                    <Icon name={icon} className="text-body-md" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="pt-space-md border-t border-outline-variant/60 flex flex-col sm:flex-row items-center justify-between gap-space-sm">
          <span className="font-body-sm text-body-sm text-on-surface-variant">© {year} The Coffee Compound. All rights reserved. Ogden, Utah.</span>
          <div className="flex items-center gap-space-md">
            <Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="/privacy/">
              Privacy Policy
            </Link>
            <Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="/accessibility/">
              Accessibility
            </Link>
            <Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="/contact/">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

/** Call and Directions, always on screen on phones (under 768px). The body is padded so it never covers the footer. */
export function MobileActionBar() {
  const BTN = "cc-press flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-lg font-label-lg text-label-lg font-bold shadow-sm";
  return (
    <nav
      aria-label="Quick actions"
      className="cc-slide-up md:hidden fixed bottom-0 inset-x-0 z-50 flex gap-2 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] bg-[#FFF7F2]/95 backdrop-blur-md border-t border-outline-variant/60 shadow-[0_-2px_12px_rgba(92,45,145,0.08)]"
    >
      <a className={`${BTN} bg-primary text-on-primary`} href={SITE.phoneHref}>
        <Icon name="call" />
        Call
      </a>
      <a className={`${BTN} bg-secondary text-on-secondary`} href={SITE.directionsUrl} {...EXT}>
        <Icon name="explore" />
        Directions
      </a>
    </nav>
  );
}
