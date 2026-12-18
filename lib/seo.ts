import type { Metadata } from "next";
import { SITE, IMG, SPECIAL_HOURS } from "./site";

/** Holiday hours that haven't passed yet, as of the build. */
export function upcomingSpecialHours() {
  const today = new Date().toISOString().slice(0, 10);
  return SPECIAL_HOURS.filter((h) => h.date >= today).sort((a, b) => a.date.localeCompare(b.date));
}

export type Crumb = { path: string; label: string };
export type Faq = { q: string; a: string };

/** Per-page metadata: unique title + description, canonical URL, Open Graph and Twitter cards. */
export function pageMeta(opts: {
  path: string;
  title: string;
  description: string;
  image?: string;
  ogTitle?: string;
  type?: "website" | "article";
  publishedTime?: string;
}): Metadata {
  // Pages without their own wide photo use the 1200x630 share card, so texted links get a full-size preview.
  const image = opts.image ?? IMG.share;
  return {
    title: { absolute: opts.title },
    description: opts.description,
    alternates: { canonical: opts.path },
    openGraph: {
      type: opts.type ?? "website",
      siteName: SITE.name,
      locale: "en_US",
      url: opts.path,
      title: opts.ogTitle ?? opts.title,
      description: opts.description,
      images: [image === IMG.share ? { url: image, width: 1200, height: 630, type: "image/jpeg", alt: `${SITE.name}, 2417 Grant Ave, downtown Ogden` } : { url: image }],
      ...(opts.publishedTime ? { publishedTime: opts.publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: opts.ogTitle ?? opts.title, description: opts.description, images: [image] },
  };
}

const strip = (s: string) => s.replace(/<[^>]+>/g, "");

export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    "@id": `${SITE.url}/#business`,
    name: SITE.name,
    alternateName: "Coffee Compound",
    slogan: SITE.tagline,
    description:
      "Independent, veteran- and woman-owned coffee shop with a drive-thru in downtown Ogden, Utah. Fair trade Arabica espresso from Star Mountain Roasters, a 4th-generation Salt Lake City roaster, homemade hot chocolate and frozen hot chocolate with scratch whipped cream, bagel breakfast sandwiches, bagels and fresh muffins.",
    url: `${SITE.url}/`,
    telephone: "+1-801-317-4880",
    email: SITE.email,
    image: [IMG.storefront, IMG.coffeeBar, IMG.driveThru, IMG.pastryCounter].map((p) => `${SITE.url}${p}`),
    logo: `${SITE.url}${IMG.logo}`,
    priceRange: SITE.priceRange,
    servesCuisine: ["Coffee", "Espresso", "Hot Chocolate", "Breakfast", "Bakery"],
    acceptsReservations: false,
    hasMenu: `${SITE.url}/menu/`,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.street,
      addressLocality: SITE.city,
      addressRegion: SITE.region,
      postalCode: SITE.zip,
      addressCountry: "US",
    },
    geo: { "@type": "GeoCoordinates", latitude: SITE.lat, longitude: SITE.lng },
    hasMap: SITE.mapsUrl,
    areaServed: { "@type": "City", name: "Ogden, Utah" },
    openingHoursSpecification: SITE.hours
      .filter((h) => h.open)
      .map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.days, opens: h.open, closes: h.close })),
    // Holiday hours. A closed day is written as opens = closes = 00:00, which is how schema.org marks closures.
    specialOpeningHoursSpecification: upcomingSpecialHours().map((h) => ({
      "@type": "OpeningHoursSpecification",
      validFrom: h.date,
      validThrough: h.date,
      opens: h.open ?? "00:00",
      closes: h.close ?? "00:00",
    })),
    amenityFeature: [
      "Drive-through",
      "Free Wi-Fi",
      "Indoor seating",
      "Conference room",
    ].map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
    founder: [
      { "@type": "Person", name: "Yvette Torres" },
      { "@type": "Person", name: "Tony Torres" },
    ],
    sameAs: [...Object.values(SITE.social), ...(SITE.instagram ? [SITE.instagram] : [])],
  };
}

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: `${SITE.url}${c.path}`,
    })),
  };
}

export function faqSchema(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: strip(f.a) },
    })),
  };
}
