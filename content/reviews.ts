import type { Review } from "@/components/ui";

const P = { accent: "border-primary", avatar: "bg-primary text-on-primary" };
const S = { accent: "border-secondary", avatar: "bg-secondary text-on-secondary" };

// Google reviews only, never invented. Copied from the public Business Profile on December 11, 2026.
// Known gaps (see OWNER_TODO.md): when copied they got light spelling fixes, three were shortened with "…", and names were
// shortened to first name + initial ("Google reviewer" stands in for one name). Re-copy each one word for word with the
// reviewer's exact display name. All of them are shown in the Reviews section of the home page (/#reviews).
export const REVIEWS: Review[] = [
  {
    name: "Karina R.",
    role: "5★ Google review • Traveling from Denver",
    text: "My partner got the iced dirty chai which was an absolute treat – “best iced dirty chai latte I’ve ever had. Yvette knows what she’s doing with coffee.” … If you stay awhile to hang, you get family style conversation and connection with Yvette, the owner.",
    ...P,
  },
  {
    name: "Taylor W.",
    role: "5★ Google review",
    text: "Got the opportunity to meet the owner, Yvette and let me tell you she is so sweet! She answered all my questions and made one of the best coffees i’ve had. New favorite coffee shop, they know what they’re doing!!",
    ...S,
  },
  {
    name: "Keepn it Fritzy",
    role: "5★ Google review • Regular",
    text: "This is the best coffee in town! I visit often and Yvette is always pleasant. … Breakfast sandwiches are simple and delicious not a microwave out of a package situation.",
    ...S,
  },
  {
    name: "Scott K.",
    role: "5★ Google review • Local Guide",
    text: "Cute coffee shop with great coffee and danishes. Went with the blueberry and caramel danish! So good. Coffee shop has great seating and cute interior!",
    ...P,
  },
  {
    name: "Google reviewer",
    role: "5★ Google review • Visiting Ogden",
    text: "Was visiting the city and walked past this great coffee shop! They have a drive thru and inside dining that feels like you're at home. The owner is a doll with terrific energy!",
    ...P,
  },
];
