// Single source of truth for business facts. Every page, the footer and all structured data read from here,
// which keeps name/address/phone consistent everywhere (a core local-SEO signal).


export const SITE = {
  url: "https://www.thecoffeecompound.com",
  name: "The Coffee Compound",
  tagline: "When One Cup Isn't Enough!",
  motto: "We Bring People Together Over A Cup o' Joe",
  phone: "(801) 317-4880",
  phoneHref: "tel:+18013174880",
  email: "coffee@thecoffeecompound.com",
  street: "2417 Grant Ave",
  streetLong: "2417 Grant Avenue",
  city: "Ogden",
  region: "UT",
  zip: "84401",
  // Pin location from the Google Business Profile.
  lat: 41.2223129,
  lng: -111.9736023,
  priceRange: "$",
  // Google rating as shown on the Business Profile, displayed as "4.6★ on Google". Update it by hand every month or two.
  google: { rating: "4.6", checked: "December 2026" },
  // Paste links here when they exist. Each button shows up on the site only once its link is filled in.
  giftCardUrl: "",
  instagram: "",
  // Hours as published on joe.coffee (Sept 2026). Google shows Monday 7:30–3, which matches.
  // Visit Ogden lists Mon–Sat 8–2, so confirm the full week with the owners.
  hours: [
    { label: "Monday – Friday", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], open: "07:30", close: "15:00", text: "7:30 AM – 3:00 PM" },
    { label: "Saturday", days: ["Saturday"], open: "08:00", close: "14:00", text: "8:00 AM – 2:00 PM" },
    { label: "Sunday", days: ["Sunday"], open: null, close: null, text: "Closed" },
  ],
  hoursShort: "Mon–Fri 7:30–3 • Sat 8–2 • Sun closed",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=The+Coffee+Compound%2C+2417+Grant+Ave%2C+Ogden%2C+UT+84401",
  // Google Business Profile listing (CID 1023342798298354265).
  googleProfile: "https://www.google.com/maps?cid=1023342798298354265",
  mapsUrl: "https://www.google.com/maps?cid=1023342798298354265",
  mapEmbed: "https://www.google.com/maps?q=The+Coffee+Compound,+2417+Grant+Ave,+Ogden,+UT+84401&output=embed",
  // The profile is claimed (December 2026). Paste the "Ask for reviews" short link (g.page/r/.../review) here:
  // it opens the review form directly. thecoffeecompound.com/review/ forwards here (worker/index.ts), so the printed
  // QR code in print/ never has to change.
  reviewUrl: "https://www.google.com/maps?cid=1023342798298354265",
  // Contact form posts to the Worker (worker/contact.ts).
  formEndpoint: "/api/contact",
  // Cloudflare Turnstile site key (public). Create a widget in the Cloudflare dashboard under Turnstile, paste its
  // site key here, and set its secret key on the Worker: npx wrangler secret put TURNSTILE_SECRET_KEY
  // Leave empty to run the form without Turnstile (the honeypot field still catches simple bots).
  turnstileSiteKey: "",
  social: {
    google: "https://www.google.com/maps?cid=1023342798298354265",
    facebook: "https://www.facebook.com/TheCoffeeCompound/",
    yelp: "https://www.yelp.com/biz/coffee-compound-ogden",
    tripadvisor: "https://www.tripadvisor.com/Restaurant_Review-g57090-d9756278-Reviews-The_Coffee_Compound-Ogden_Utah.html",
    visitOgden: "https://www.visitogden.com/directory/coffee-compound/",
  },
} as const;

// Holiday and special hours. Add an entry before each holiday, then rebuild the site.
// Dates are YYYY-MM-DD. Leave open/close as null for a closed day. Past dates are ignored.
export type SpecialHours = { date: string; label: string; open: string | null; close: string | null; text: string };
export const SPECIAL_HOURS: SpecialHours[] = [
  // { date: "2026-12-25", label: "Christmas Day", open: null, close: null, text: "Closed" },
  // { date: "2026-12-24", label: "Christmas Eve", open: "07:30", close: "12:00", text: "7:30 AM – 12:00 PM" },
];

export const IMG = {
  logo: "/assets/img/logo.png",
  // Shop photos (December 2026). The storefront, entrance, coffee bar and drive-thru shots are AI-enhanced versions of
  // real photos (see OWNER_TODO.md); the pastry counter is an original, small photo: keep it at card size.
  // Product shots for menu items live in public/assets/menu/.
  storefront: "/assets/img/storefront.webp", // 1000x1000
  /** Link preview card for texts and social posts. 1200x630 JPG: the size and format every messaging app reads. */
  share: "/assets/img/share.jpg",
  coffeeBar: "/assets/img/coffee-bar.webp", // 1200x600
  driveThruWindow: "/assets/img/drive-thru-window.webp", // 800x800
  driveThru: "/assets/img/drive-thru.webp", // 1000x750
  // Local guide header photos (one per post).
  blogBreakfast: "/assets/img/blog/breakfast-downtown-ogden.webp",
  blog25th: "/assets/img/blog/coffee-near-historic-25th-street.webp",
  blogMorning: "/assets/img/blog/things-to-do-downtown-ogden-morning.webp",
  blogGlutenFree: "/assets/img/blog/gluten-free-bagels-muffins-ogden.webp",
  blogKids: "/assets/img/blog/kid-friendly-drinks-ogden.webp",
  blogRemote: "/assets/img/blog/best-places-to-work-remotely-downtown-ogden.webp",
  pastryCounter: "/assets/img/pastry-counter.webp", // 518x390, face blurred
  map: "/assets/img/map.webp", // street-level OpenStreetMap render with a pin on 2417 Grant Ave
} as const;

/** Natural widths, so full-width layouts can avoid stretching small photos. */
export const IMG_WIDTH: Record<string, number> = {
  [IMG.storefront]: 1000,
  [IMG.coffeeBar]: 1200,
  [IMG.driveThruWindow]: 800,
  [IMG.driveThru]: 1000,
  [IMG.blogBreakfast]: 1200,
  [IMG.blog25th]: 1200,
  [IMG.blogMorning]: 1200,
  [IMG.blogGlutenFree]: 1200,
  [IMG.blogKids]: 1200,
  [IMG.blogRemote]: 1200,
  [IMG.pastryCounter]: 518,
};

export const NAV = [
  { path: "/", label: "Home" },
  { path: "/menu/", label: "Menu" },
  { path: "/drive-thru/", label: "Drive-Thru" },
  { path: "/about/", label: "About" },
  { path: "/visit/", label: "Visit & Parking" },
  { path: "/blog/", label: "Local Guides" },
  { path: "/contact/", label: "Contact" },
];
