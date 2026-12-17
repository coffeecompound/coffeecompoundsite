# Questions for Yvette & Tony

Everything the website is waiting on from the owners. Tick items off as they're answered, then update the file listed.

## Claims to confirm (together, before launch)

Both appear on the Frozen Hot Chocolate page, the page we most want to rank, so they must be true.

- [ ] **The chocolate is made in house.** The page says: "It starts with chocolate we make in house." (`app/menu/frozen-hot-chocolate/page.tsx`)
- [ ] **The whipped cream is whipped from scratch, never pre-made or from a can.** This appears on the menu, the Frozen Hot Chocolate page and in FAQs. Visit Ogden's listing says so, but confirm it's still true.

## Removed until confirmed

These were taken off the site because nobody has confirmed them. Say yes and they go back.

- [ ] **Chalkboard specials / daily specials.** Does the shop run specials on a chalkboard or daily? (Was on the home page, the menu page label and the footer.)
- [ ] **Private gatherings.** Can people book the shop or the room for private events? (Was a contact form topic.)
- [ ] **House-baked pastries.** Are the muffins, danishes or bagels baked in the shop, or bought in? (Was "house-baked" / "fresh bakes" copy.)
- [ ] **Wheelchair access.** The Google profile lists a wheelchair-accessible entrance, parking, restroom and seating. Confirm all four are true. (Was a Visit page FAQ and in the business schema.)

## Drive-thru

- [ ] **How cars enter the drive-thru lane.** The window is on the side of the building facing the parking lot. Which street or lot entrance do cars use, and which direction do they drive? The Drive-Thru page step will say exactly that. (`app/drive-thru/page.tsx`, the second step)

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

- [x] **Home-page reviews re-copied word for word** from the Google listing with exact display names (December 17, 2026). To swap one, paste it exactly into `content/reviews.ts`, typos and all.

## Social and contact

- [ ] **Instagram.** Visit Ogden lists @coffeecompound (instagram.com/coffeecompound). Is it still active and run by the shop? Once confirmed, paste the URL into `instagram` in `lib/site.ts`; it then appears in the footer and the business schema (`sameAs`).
- [ ] **Test the contact form** after launch: send one message and confirm it arrives in the shop's inbox.

## Pages

- [ ] **Conference room details.** How many people fit, the cost (if any), what's in the room (TV, whiteboard), and how far ahead to book. (`app/conference-room/page.tsx`)
- [ ] **Events.** The Events page was removed because it only listed other organizers' events. If the shop runs anything recurring (a Farmers Market Saturday special, an Art Stroll night), tell us and it can come back.
- [x] **Roaster name:** Star Mountain Roasters (Salt Lake City). Named on the home, About and menu pages.
- [ ] **Owners photo.** The generated "owners" image was removed; the About the Owners sections have no photo until Yvette and Tony send a real one.
- [ ] **The polygamy joke** about the name (home page and About page). It may not land with people new to the shop. Keep it or cut it? Your call.

## Photos needed

- [ ] **Check the new shop photos against the real shop.** The storefront, entrance, coffee bar and drive-thru photos (December 17) look AI-enhanced. Some details differ from the building: the pole sign and walkway in the entrance shot, the pastries and furniture in the interior, and the garbled text on the small pink signs by the drive-thru window. Replace any that a first-time visitor would notice don't match.

- [ ] **Where did the shop photos come from?** Several look saved from Google Maps or Yelp. Photos the owners took
  (or uploaded as the owner) are fine; customer photos need the customer's permission. Replace any you're unsure of
  after a photo shoot.
- [ ] **Photo shoot.** The current photos are small (450–600px wide, except the storefront) and a little soft. Shoot
  the storefront, entrance, drive-thru window, coffee bar, pastry case, frozen hot chocolate and the owners. Faces of
  customers and staff are blurred in `coffee-bar.webp` and `pastry-counter.webp`; anyone shown unblurred must agree.

| File (in `public/`) | What it shows | Source | Used on |
| --- | --- | --- | --- |
| `assets/img/logo.png` | The Coffee Compound logo | Real (shop logo) | Header, footer, favicon, About link preview |
| `assets/img/storefront.webp` (1000px) | Arched entrance and pink cup pole sign | AI-enhanced from a real photo | Home hero (preloaded), Visit & Parking page, default link preview, business schema, blog |
| `assets/img/coffee-bar.webp` (1200px) | Coffee bar and seating, no people | AI-enhanced from a real photo | Home card, link previews, blog |
| `assets/img/drive-thru-window.webp` (800px) | Drive-thru window, square crop | AI-enhanced from a real photo | Home card |
| `assets/img/drive-thru.webp` (1000px) | Drive-thru window and both wall signs | AI-enhanced from a real photo | Drive-Thru page and preview, business schema |
| `assets/img/pastry-counter.webp` (518px) | Counter, pastry case, chalkboard, face blurred | Real; source to confirm | Menu Food & Pastries tile and preview, blog |
| `assets/img/blog/*.webp` (6 files, 1200px) | One header photo per local guide: shop photos (coffee in hand, laptop, bagel sandwich, muffins and bagels) and two downtown Ogden street scenes | From the site owner (December 17) | Local Guides page and each guide |
| `assets/img/map.webp` | Street-level map with a pin on 2417 Grant Ave | OpenStreetMap render (credit on the image) | Map tile on most pages |
| `assets/menu/*.webp` (51 files) | White-background product shots of each menu item | **Generated** | Menu cards and drink category tiles, Frozen Hot Chocolate page, menu schema |

Left out on purpose: the drive-thru banner photo (low resolution, photographer's shadow in frame) and the taller
copy of the coffee bar shot.

Also wanted:

- [x] The drive-thru window (now on the Drive-Thru page).
- [ ] A couple of real photos of the frozen hot chocolate: being made, the whipped cream, handed out the window.
- [ ] A real photo of Yvette and Tony.

---

# For whoever runs the site (not the owners)

- [ ] Point www.thecoffeecompound.com at the Worker, then set `REDIRECT_TO_CANONICAL = "true"` in `wrangler.toml` and redeploy.
- [ ] Contact form email: `npx wrangler secret put RESEND_API_KEY` and `CONTACT_TO_EMAIL`.
- [ ] Turnstile: create a widget, paste the site key into `turnstileSiteKey` in `lib/site.ts`, and `npx wrangler secret put TURNSTILE_SECRET_KEY`.
- [ ] After launch, run the menu and Frozen Hot Chocolate pages through Google's Rich Results Test, and submit `/sitemap.xml` in Search Console.
