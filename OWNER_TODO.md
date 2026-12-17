# Questions for Yvette & Tony

Everything the website is waiting on from the owners. Tick items off as they're answered, then update the file listed.

## Claims to confirm (together, before launch)

Both appear on the Frozen Hot Chocolate page, the page we most want to rank, so they must be true.

- [ ] **The chocolate is made in house.** The page says: "It starts with chocolate we make in house." (`app/menu/frozen-hot-chocolate/page.tsx`)
- [ ] **The whipped cream is whipped from scratch, never pre-made or from a can.** This appears on the menu, the Frozen Hot Chocolate page and in FAQs. Visit Ogden's listing says so, but confirm it's still true.

## Menu

- [ ] **Plain hot chocolate.** The home page promotes "homemade hot chocolate", but the menu has no Hot Chocolate item, only Chocolate Milk and Steamers. Is it sold? Under what name? Price for 16 / 20 / 24 oz? Once added (as "Hot Chocolate" in `content/menu.ts`), it gets the anchor `/menu/#hot-chocolate`, and the Frozen Hot Chocolate page links to it automatically.
- [ ] **Missing prices.** These show "Price: ask at the counter" until answered:
  - True Cappuccino (6 oz)
  - Breve, 16 oz and 20 oz (24 oz is $6.50)
  - Bagel Breakfast Sandwich
  - Danishes
- [ ] **Unnamed register item at $3.45 / $3.95 / $4.25** (16 / 20 / 24 oz). Which drink is it? It may mean one of the drinks priced at $3.75 / $4.25 / $4.50 is wrong.
- [ ] **The $1 milk charge.** The menu shows +$1.00 for oat, almond and soy only, with whole, skim and half & half free. Is that right?
- [ ] **Grand Slam.** What goes into it? The menu says "ask your barista".
- [ ] **Bagel Breakfast Sandwich filling.** The photo shows egg and cheese. Correct?
- [ ] **Breve and Cafe Mocha photos** show cold drinks in clear cups. If they're served hot, we need different photos.

## Hours and listings

- [ ] **Real weekly hours.** The site says Mon–Fri 7:30–3, Sat 8–2, Sun closed (from joe.coffee). Visit Ogden says Mon–Sat 8–2. Which is right? Update `lib/site.ts`, then make Google, Visit Ogden, Yelp, Apple Maps, Facebook and the Ogden-Weber Chamber match exactly.
- [ ] **Holiday closures.** Add them to `SPECIAL_HOURS` in `lib/site.ts` before each holiday.
- [ ] **Newer photos for the Visit Ogden listing.**

## Reviews

- [ ] **The "Ask for reviews" link** from the Google Business Profile (looks like `g.page/r/.../review`). Paste it into `reviewUrl` in `lib/site.ts`. The QR code in `print/` follows it automatically.
- [ ] **Print the QR code** for the counter, a card at the drive-thru window, and receipts. No discounts for reviews (against Google's rules).

- [ ] **Re-copy the 5 home-page reviews word for word** from the Google listing, with each reviewer's exact display name (`content/reviews.ts`). The current copies have small spelling fixes, three are shortened with "…", names are shortened to first name + initial, and one is credited as "Google reviewer". Only use Google reviews.

## Pages

- [ ] **Conference room details.** How many people fit, the cost (if any), what's in the room (TV, whiteboard), and how far ahead to book. (`app/conference-room/page.tsx`)
- [ ] **Events.** The Events page was removed because it only listed other organizers' events. If the shop runs anything recurring (a Farmers Market Saturday special, an Art Stroll night), tell us and it can come back.
- [ ] **Roaster name.** The site says "a 4th-generation Salt Lake City roaster". Can we name them?
- [ ] **Owners photo.** The generated "owners" image was removed; the About the Owners sections have no photo until Yvette and Tony send a real one.
- [ ] **The polygamy joke** about the name (home page and About page). It may not land with people new to the shop. Keep it or cut it? Your call.

## Photos needed

Every photo on the site today is generated or a screenshot, not a real photo of the shop, staff or food. Replace them with
real photos (same filename and roughly the same shape keeps the layout unchanged).

| File (in `public/`) | What it shows | Real or generated | Used on | Replace with |
| --- | --- | --- | --- | --- |
| `assets/img/logo.png` | The Coffee Compound logo | **Real** (shop logo) | Header, footer, favicon, About link preview | Keep |
| `assets/img/map.png` | Google Maps screenshot of Ogden | Screenshot (Google's map) | Map tile on most pages | Keep for now, or a map tile you're licensed to use |
| `assets/img/barista.jpg` | Barista pouring a latte, shop sign in background | **Generated** | Home mosaic, Non-Coffee menu tile, default link preview | Yvette or a barista at the bar |
| `assets/img/pastries.jpg` | Muffins and a danish, fake website screenshot behind | **Generated** | Home mosaic, blog | The real pastry case |
| `assets/img/latte.jpg` | Latte art with "Coffee Compound" stickers | **Generated** | Home mosaic, Coffee menu tile, blog | A real latte from the bar |
| `assets/img/patio.jpg` | Customers outside a storefront with the shop's sign | **Generated** | Home mosaic, blog | The real storefront / outside seating |
| `assets/img/nook.jpg` | Person reading in a cafe nook | **Generated** | Home mosaic, Frozen menu tile, blog, conference room preview | The real seating area or conference room |
| `assets/img/bagel.jpg` | Bagel sandwich, fake website screenshot behind | **Generated** | Home mosaic, Food menu tile, blog | The real bagel breakfast sandwich |
| `assets/img/beans.jpg` | Coffee sacks and roaster | **Generated** | Home and About "Sourced with Purpose" | Beans or bags from the real roaster |
| `assets/menu/*.webp` (51 files) | White-background product shots of every menu item in a branded cup | **Generated** | Menu cards, Frozen Hot Chocolate page, menu schema | Real photos of each item, starting with the signatures |

Also wanted:

- [ ] The drive-thru window (for the Drive-Thru page).
- [ ] A couple of real photos of the frozen hot chocolate: being made, the whipped cream, handed out the window.
- [ ] A real photo of Yvette and Tony.

---

# For whoever runs the site (not the owners)

- [ ] Point www.thecoffeecompound.com at the Worker, then set `REDIRECT_TO_CANONICAL = "true"` in `wrangler.toml` and redeploy.
- [ ] Contact form email: `npx wrangler secret put RESEND_API_KEY` and `CONTACT_TO_EMAIL`.
- [ ] Turnstile: create a widget, paste the site key into `turnstileSiteKey` in `lib/site.ts`, and `npx wrangler secret put TURNSTILE_SECRET_KEY`.
- [ ] After launch, run the menu and Frozen Hot Chocolate pages through Google's Rich Results Test, and submit `/sitemap.xml` in Search Console.
