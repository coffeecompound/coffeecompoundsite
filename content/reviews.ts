import type { Review } from "@/components/ui";

const P = { accent: "border-primary", avatar: "bg-primary text-on-primary" };
const S = { accent: "border-secondary", avatar: "bg-secondary text-on-secondary" };

// Google reviews only, never invented or edited. Copied word for word from the public Business Profile
// (December 17, 2026), typos included, with each reviewer's display name exactly as Google shows it.
// `role` is the reviewer's Google badge (e.g. "Local Guide"); the card shows the Google logo itself.
// Paragraph breaks are kept with "\n\n". No star rows: each review's overall rating wasn't recorded, so the cards
// don't claim one. All of them are shown in the Reviews section of the home page (/#reviews).
export const REVIEWS: Review[] = [
  {
    name: "Karina Rivera",
    role: "",
    text: "Traveling from Denver to Oregon. This was the absolute perfect stop to start the next day of travel. My partner got the iced dirty chai which was an absolute treat - “best iced dirty chai latte I’ve ever had. Yvette knows what she’s doing with coffee”. I got the iced mocha latte and it was also delicious but that iced dirty chai was something else.\n\nWe were initially just swinging by for pick up before our next stop, but the signs around the shop and the conversation with folks in the shop kept us around a little longer. If you stay awhile to hang, you get family style conversation and connection with Yvette, the owner. Such a blessing on this trip!",
    ...P,
  },
  {
    name: "Scott Knox",
    role: "Local Guide",
    text: "Cute coffee shop with great coffee and danishes. Went with the blueberry and caramel danish! So good.\n\nCoffee shop has great seating and cute interior! Definitely stop in for a bit! Service was great!",
    ...S,
  },
  {
    name: "AlohaBeachCo",
    role: "",
    text: "Always clean and such a comfortable spot. Their frozen hot chocolate is amazing and the chai chillers are so good too. They definitely make the BEST AMERICANOS around and I truly mean that! The bagel sandwiches are great as well.",
    ...P,
  },
  {
    name: "Reviewer",
    role: "Local Guide",
    text: "Was visiting the city and walked past this great coffee shop! They have a drive thru and inside dinning that feels like your at home. The owner is a doll with terrific energy! Coffee treats and eats ❤️",
    ...S,
  },
  {
    name: "Adam Roberts",
    role: "Local Guide",
    text: "If you are looking for a cozy place to relax, drink coffee, and read a book or maybe get some things done on the laptop; then The Coffee Compound is the place to go. The staff are friendly and the coffee is awesome. A really nice thing that makes this place stand out from other coffee shops in the area, is it has a drive-thru if you're in a hurry and want a pick me up. It is my number one choice of places to go when I need a really good latte. I will continue to keep coming back time and time again because the service is wonderful! I will definitely be highly recommending this place to everyone and letting them know that they should stop by for a cup of coffee. Remember, coffee is like good friends, you can always use more!",
    ...P,
  },
];
